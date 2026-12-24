import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { onRequest } from '../functions/api/quote.js';
import { isValidContact, MAX_FILE_BYTES, validateFile } from '../shared/quote.js';

const origin = 'https://office.example';
const url = origin + '/api/quote';
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
const sample = new File([png], 'private-name.PNG', { type: 'image/png' });
function form(changes = {}) {
  const payload = new FormData();
  const values = {
    name: 'اسم تجريبي', contact: 'demo@example.org', lang: 'ar',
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
  const contents = Buffer.from(bytes);
  assert.equal(contents.includes('private-name'), false);
  assert.ok(contents.includes(png));
  assert.ok(contents.includes('اسم تجريبي'));
  assert.ok(contents.includes('demo@example.org'));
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
  assert.equal((await submit(form(), { headers: { 'Content-Length': '10000000' } })).status, 413);
});

test('Arabic and international phone numbers, email, and all service options', async () => {
  for (const contact of ['+20 10 1005 8050', '٠١٠١٠٠٥٨٠٥٠', '۰۱۰۱۰۰۵۸۰۵۰', 'name@example.org']) {
    assert.equal(isValidContact(contact), true);
  }
  for (const contact of ['', '111', 'x@', 'a@b.', '0112aa21', 'x @a.com', '+1234567890123456']) {
    assert.equal(isValidContact(contact), false);
  }
  for (const service of ['embassy', 'academic', 'legal', 'medical', 'financial', 'other']) {
    const { status } = await submit(form({ service, lang: 'en', contact: '٠١٠١٠٠٥٨٠٥٠', notes: undefined }));
    assert.equal(status, 201);
  }
});

test('rejects bad input and missing consent without storing files', async () => {
  for (const [changes, expected] of [
    [{ website: 'spam' }, 'forbidden'], [{ consent: undefined }, 'consent'],
    [{ consent: 'no' }, 'consent'], [{ contact: 'abc' }, 'contact'],
    [{ name: '  ' }, 'fields'], [{ target: 'A\nB' }, 'fields'], [{ lang: 'fr' }, 'fields'],
    [{ service: 'unknown' }, 'fields'], [{ notes: 'x'.repeat(1001) }, 'fields'],
    [{ document: undefined }, 'file_required'], [{ document: new File([], 'abc.pdf') }, 'file_required'],
    [{ unknown: 'x' }, 'fields'], [{ target: sample }, 'fields']
  ]) {
    assert.deepEqual((await submit(form(changes))).result, { ok: false, code: expected });
  }
  const duplicate = form();
  duplicate.append('document', sample);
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
    assert.doesNotMatch(body, /اسم تجريبي|demo@example|private-name/);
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
  assert.doesNotMatch(body, /اسم تجريبي|demo@example|Test details|private-name|attachments|الألمانية/);
});
