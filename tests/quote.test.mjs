import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { onRequest } from '../functions/api/quote.js';
import { normalizePhone, isValidEmail, MAX_FILE_BYTES, validateFile, validateFiles, uploadTimeoutMs } from '../shared/quote.js';

test('Allow for mobile upload time on both 24 MiB batch shapes without delaying small upload timeouts', () => {
  const mib = 1024 ** 2;
  assert.equal(uploadTimeoutMs([{size:65536}]),90000);
  assert.equal(uploadTimeoutMs([{size:8*mib}]),126000);
  assert.equal(uploadTimeoutMs(Array(8).fill({size:3*mib})),300000);
  assert.equal(uploadTimeoutMs(Array(3).fill({size:8*mib})),300000);
});

const origin = 'https://office.example';
const url = origin + '/api/quote';
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
const sample = new File([png], 'private-name.PNG', { type: 'image/png' });
function form(changes = {}) {
  const payload = new FormData();
  const values = {
    name: 'اسم تجريبي', phone: '٠١٠ ١٢٣٤ ٥٦٧٨', email: 'demo@example.org', lang: 'ar',
    service: 'embassy', target: 'الألمانية', notes: 'Test details',
    consent: 'yes', website: '', document: sample, ...changes
  };
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined) payload.append(key, value);
  }
  return payload;
}

async function submit(body, options = {}) {
  const stored = [], jobs = [];
  const env = options.env ?? { QUOTES: { async put(...data) { stored.push(data); return { key: data[0] }; } } };
  const request = new Request(url, { method: 'POST', body, headers: { Origin: origin, ...options.headers } });
  const response = await onRequest({ request, env, waitUntil: promise => jobs.push(promise) });
  await Promise.all(jobs);
  const result = await response.json();
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  if (!result.ok) assert.equal(stored.length, 0);
  return { status: response.status, result, stored };
}

test('one private archive, no user-supplied filename, correct Arabic and original bytes', async t => {
  const { status, result, stored } = await submit(form());
  assert.equal(status, 201);
  assert.match(result.id, /^[0-9a-f-]{36}$/);
  assert.deepEqual(result, { ok: true, id: result.id });
  assert.equal(stored.length, 1);
  const [key, bytes, options] = stored[0];
  assert.match(key, /^quotes\/\d{4}-\d{2}-\d{2}\/[0-9a-f-]{36}\.tar$/);
  assert.ok(key.endsWith(result.id + '.tar'));
  assert.equal(options.httpMetadata.cacheControl, 'private, no-store');
  const contents = Buffer.from(await bytes.arrayBuffer());
  assert.equal(contents.includes('private-name'), false);
  assert.ok(contents.includes(png));
  assert.ok(contents.includes('اسم تجريبي'));
  assert.ok(contents.includes('demo@example.org'));
  assert.ok(contents.includes('01012345678'));
  assert.ok(contents.includes(result.id));
  // Check interoperability on systems with the standard tar command.
  const extract = spawnSync('tar', ['-xOf', '-', 'document.png'], { input: contents, windowsHide: true });
  if (extract.error?.code === 'ENOENT') t.diagnostic('tar not installed, skipped external extraction check');
  else {
    assert.equal(extract.status, 0, extract.stderr?.toString());
    assert.deepEqual(extract.stdout, png);
  }
});

test('supports common formats and checks the real file envelope', async () => {
  assert.equal(await validateFile(sample), null);
  assert.equal(await validateFile(new File(['%PDF-1.4\n%%EOF'], 'a.pdf')), null);
  assert.equal(await validateFile(new File([Uint8Array.of(255, 216, 255, 224, 255, 217)], 'a.JPEG')), null);
  const webp = Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA', 'base64');
  assert.equal(await validateFile(new File([webp], 'a.webp', { type: 'image/webp' })), null);
  for (const file of [
    new File([png], 'a.png.exe'), new File([png], 'a.pdf'),
    new File([png], 'a.png', { type: 'image/jpeg' }),
    new File(['%PDF-1.4'], 'a.pdf'), new File(['*'], 'a.jpg'),
    new File(['RIFF'], 'a.webp')
  ]) {
    assert.equal(await validateFile(file), 'file_type');
    assert.equal((await submit(form({ document: file }))).result.code, 'file_type');
  }
});

test('file limits apply at 8 MiB and to streamed requests without a content length', async () => {
  const padded = size => new File(['%PDF-1.4\n', new Uint8Array(size - 14), '%%EOF'], 'quote.pdf');
  assert.equal((await submit(form({ document: padded(MAX_FILE_BYTES) }))).status, 201);
  for (const extra of [1, 128 * 1024]) {
    const { status, result } = await submit(form({ document: padded(MAX_FILE_BYTES + extra) }));
    assert.equal(status, 413);
    assert.deepEqual(result, { ok: false, code: 'file_size' });
  }
  assert.equal((await submit(form(), { headers: { 'Content-Length': '30000000' } })).status, 413);
});

test('phone is mandatory even with email, with support for local and international numbers', async () => {
  for (const [raw,expected] of [
    ['+20 10 1234 5678', '+201012345678'], ['٠١٠١٢٣٤٥٦٧٨', '01012345678'],
    ['۰۱۰۱۲۳۴۵۶۷۸', '01012345678'], ['(057) 123-4567', '0571234567'],
    ['\u200e+٩٦٦ ٥٠ ١٢٣ ٤٥٦٧', '+966501234567'], ['0044 7700 900123', '+447700900123']
  ]) assert.equal(normalizePhone(raw), expected);
  for (const phone of [undefined, '', '111', '00000000', '0101234567', 'name@example.org', '0112aa21', '+012345678', '+1234567890123456']) {
    assert.equal(normalizePhone(phone), '');
    assert.equal((await submit(form({ phone }))).result.code,'phone');
  }
  assert.equal(isValidEmail('name@example.org'),true);
  for (const email of ['x@', 'a@b.', 'x @a.com', 'a@b.com\nabc', '01012345678']) {
    assert.equal((await submit(form({email}))).result.code,'email');
  }
  assert.equal((await submit(form({email:''}))).status,201);
  assert.equal((await submit(form({phone:undefined,contact:'name@example.org'}))).result.code,'contact');
  assert.equal((await submit(form({phone:undefined,contact:'01012345678'}))).status,201);
  assert.equal((await submit(form({contact:'01012345678'}))).result.code,'fields');
  const dup = form();
  dup.append('phone','01012345678');
  assert.equal((await submit(dup)).result.code,'fields');
});

test('all services accept phone without an email address', async () => {
  for (const service of ['embassy', 'academic', 'legal', 'medical', 'financial', 'other']) {
    const { status } = await submit(form({ service, lang: 'en', email: undefined, notes: undefined }));
    assert.equal(status, 201);
  }
});

test('rejects bad input and missing consent without storing files', async () => {
  for (const [changes, expected] of [
    [{ website: 'spam' }, 'forbidden'], [{ consent: undefined }, 'consent'],
    [{ consent: 'no' }, 'consent'], [{ phone: 'abc' }, 'phone'],
    [{ name: 'x'.repeat(101) }, 'fields'], [{ target: 'A\nB' }, 'fields'], [{ lang: 'fr' }, 'fields'],
    [{ service: 'unknown' }, 'fields'], [{ notes: 'x'.repeat(1001) }, 'fields'],
    [{ document: undefined }, 'file_required'], [{ document: new File([], 'abc.pdf') }, 'file_required'],
    [{ unknown: 'x' }, 'fields'], [{ target: sample }, 'fields']
  ]) {
    assert.deepEqual((await submit(form(changes))).result, { ok: false, code: expected });
  }
  const duplicate = form();
  duplicate.append('target', 'English');
  assert.equal((await submit(duplicate)).result.code, 'fields');
});

test('POST only, same-origin only, valid multipart only', async () => {
  const get = await onRequest({ request: new Request(url) });
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  for (const Origin of ['https://another.example', 'null', '']) {
    assert.equal((await submit(form(), { headers: { Origin } })).status, 403);
  }
  assert.equal((await submit('data')).status, 415);
  assert.equal((await submit('data', { headers: { 'Content-Type': 'multipart/form-data; boundary=x' } })).status, 400);
});

test('reports unavailable storage honestly', async () => {
  for (const env of [{}, { QUOTES: { put: () => null } }, { QUOTES: { put: () => { throw Error(); } } }]) {
    const { status, result } = await submit(form(), { env });
    assert.equal(status, 503);
    assert.deepEqual(result, { ok: false, code: 'unavailable' });
  }
});

test('Native form submissions give a private bilingual receipt or a readable error', async () => {
  for (const ok of [true, false]) {
    const request = new Request(url, {
      method: 'POST', body: form(), headers: { Origin: origin, Accept: 'text/html,application/xhtml+xml' }
    });
    const env = ok ? {QUOTES:{put:async () => ({})}} : {};
    const response = await onRequest({request, env});
    assert.equal(response.status, ok ? 201 : 503);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
    assert.match(response.headers.get('content-type'), /^text\/html/);
    const body = await response.text();
    assert.match(body, /lang="ar" dir="rtl"/);
    assert.match(body, /lang="en" dir="ltr"/);
    assert.doesNotMatch(body, /اسم تجريبي|demo@example|private-name|01012345678|١٢٣٤/);
    if (ok) assert.match(body, /<bdi dir="ltr">[0-9a-f-]{36}<\/bdi>/);
    else assert.doesNotMatch(body, /<bdi|استلمنا/);
  }
});

test('optional alerts contain no client data and a failed alert cannot lose a quote', async t => {
  const recorder = t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 500 }));
  t.mock.method(console, 'warn', () => {});
  const env = {
    QUOTES: { put: async () => ({}) }, QUOTE_FROM: 'alerts@example.org',
    QUOTE_TO: 'office@example.org', RESEND_API_KEY: 'dummy'
  };
  const { status, result } = await submit(form(), { env });
  assert.equal(status, 201);
  assert.equal(recorder.mock.callCount(), 1);
  const { body } = recorder.mock.calls[0].arguments[1];
  assert.ok(body.includes(result.id));
  assert.doesNotMatch(body, /اسم تجريبي|demo@example|Test details|private-name|attachments|الألمانية|01012345678|١٢٣٤/);
});

test('Eight documents share one private archive, with no supplied file names', async () => {
  const group=form();
  for(let n=1;n<8;n++)group.append('document',sample);
  const {status,stored}=await submit(group);
  assert.equal(status,201);
  assert.equal(stored.length,1);
  const raw=Buffer.from(await stored[0][1].arrayBuffer());
  assert.equal(raw.includes('private-name'),false);
  for(let n=1;n<=8;n++) assert.equal(raw.includes('document-'+n+'.png'),true);
  group.append('document',sample);
  assert.equal((await submit(group)).result.code,'file_count');
  const mixed=form();
  mixed.append('document',new File(['invalid'],'bad.pdf'));
  assert.equal((await submit(mixed)).result.code,'file_type');
  mixed.set('document','oops');
  assert.equal((await submit(mixed)).result.code,'file_required');
});
test('24 MiB inclusive, aggregate rejection and streamed request ceiling',async()=>{
  const pdf=new File(['%PDF-1.4\n',new Uint8Array(MAX_FILE_BYTES-14),'%%EOF'],'test.pdf');
  const group=form({document:pdf});
  for(let n=0;n<2;n++) group.append('document',pdf);
  assert.equal((await submit(group)).status,201);
  group.append('document',sample);
  assert.equal((await submit(group)).result.code,'file_total');
  group.append('document',pdf);
  assert.equal((await submit(group)).status,413);
});

test('A later invalid file takes priority over an aggregate error before JPEG compression', async()=>{
  const pdf=new File(['%PDF-1.4\n',new Uint8Array(MAX_FILE_BYTES-14),'%%EOF'],'test.pdf');
  const over=[pdf,pdf,pdf,sample];
  assert.equal(await validateFiles(over),'file_total');
  assert.equal(await validateFiles([...over,new File(['x'],'bad.txt')]),'file_type');
  assert.equal(await validateFiles([...over,new File([pdf,'x'],'too-large.pdf')]),'file_size');
});

test('A name is optional but phone and consent are required',async()=>{
  for(const name of ['',undefined]) assert.equal((await submit(form({name}))).status,201);
  assert.equal((await submit(form({name:'',consent:''}))).status,400);
});

test('Native form preserves delivery details in private notes and rejects invalid values',async()=>{
  for (const [lang,delivery] of [['ar','مكتب كفر سعد'],['en','Delivery in Egypt']]) {
    const {stored,status}=await submit(form({lang,delivery,deadline:'Monday'}));
    assert.equal(status,201);
    const archive=Buffer.from(await stored[0][1].arrayBuffer()).toString();
    for(const text of ['Monday',delivery,'Test details']) assert.ok(archive.includes(text));
  }
  for(const changes of [{delivery:'invalid'},{deadline:'x'.repeat(61)},{deadline:'a\nb'},{deadline:'Monday',notes:'x'.repeat(1000)}])
    assert.equal((await submit(form(changes))).result.code,'fields');
});
