import { MAX_TOTAL_BYTES, extension, normalizePhone, isValidEmail, validateFiles } from '../../shared/quote.js';

import { quoteAttempt, saveQuoteOnce, buildMetaLead, sendMetaLead } from '../../shared/quote-measurement.js';

const MAX_BODY = MAX_TOTAL_BYTES + 64 * 1024;
const fields = new Set(['name', 'phone', 'email', 'contact', 'service', 'target', 'notes', 'deadline', 'delivery', 'lang', 'consent', 'website', 'document', 'attempt', 'meta_measurement']);
const services = new Map([
  ['embassy', 'السفارات'], ['legal', 'القانونية'], ['academic', 'الأكاديمية'],
  ['medical', 'الطبية'], ['financial', 'المالية'], ['other', 'أخرى']
]);

function reply(status, data) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
      ...(status === 405 ? { Allow: 'POST' } : {})
    }
  });
}
const fail = (code, status = 400) => reply(status, { ok: false, code });

// Write one standard uncompressed POSIX tar to R2. No orphaned attachments or
// partial requests. All entry names are generated entirely by the server.
function entry(name, blob, time) {
  const header = new Uint8Array(512);
  const write = (offset, text) => header.set(new TextEncoder().encode(text), offset);
  const octal = (number, digits) => number.toString(8).padStart(digits, '0');
  write(0, name);
  write(100, '0000600\0' + '0000000\0' + '0000000\0');
  write(124, octal(blob.size, 11));
  write(136, octal(Math.floor(time.getTime() / 1000), 11));
  write(148, '        0');
  write(257, 'ustar\0' + '00');
  write(148, octal(header.reduce((sum, n) => sum + n, 0), 6) + '\0 ');
  return [header, blob, new Uint8Array((512 - blob.size % 512) % 512)];
}

function archive(id, date, data, files) {
  const details = [
    'مرجع طلب التسعير', id, date.toISOString(), '',
    'الاسم', data.name, 'رقم واتساب أو الهاتف', data.phone,
    'الخدمة', services.get(data.service), 'اللغة المطلوبة', data.target,
    'لغة النموذج', data.lang, 'الموافقة على استخدام البيانات للتسعير', 'نعم',
    ...(data.email ? ['البريد الإلكتروني', data.email] : []),
    'ملاحظات العميل', data.notes || '—'
  ].join('\r\n');
  // One attachment retains the original layout. A bounded index lets the
  // office open any member of a larger batch without loading the other files.
  const index = files.map(file => ({ext:extension(file), size:file.size}));
  const manifest = new Blob([JSON.stringify({version:1, files:index})]);
  return new Blob([
    ...entry('request.txt', new Blob(['\uFEFF', details]), date),
    ...(files.length > 1 ? entry('files.json', manifest, date) : []),
    ...files.flatMap((file, i) => entry('document' +
      (files.length > 1 ? '-' + (i + 1) : '') + '.' + index[i].ext, file, date)),
    new Uint8Array(1024)
  ]);
}

async function notify(env, key) {
  // The fragment selects a request after Access sign-in. No file link or client details.
  try {
    const adminLink=env.ADMIN_TEAM && env.ADMIN_AUD &&
      env.ADMIN_EMAIL?.trim().toLowerCase()===env.QUOTE_TO.trim().toLowerCase()
      ? 'افتح الطلب في لوحة المكتب بعد تسجيل الدخول.\nhttps://elkhiattranslation.com/admin/#request='+key.split('/').pop().slice(0,-4)+'\n\n'
      : '';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.QUOTE_FROM,
        to: [env.QUOTE_TO],
        subject: 'طلب تسعير ترجمة جديد',
        text: adminLink+'يوجد طلب جديد في مخزن الطلبات الخاص. افتح لوحة Cloudflare R2 وابحث عن الملف التالي.\n' + key
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) console.warn('Quote alert delivery failed', response.status);
  } catch {
    console.warn('Quote alert delivery unavailable');
  }
}

// Workers share an isolate across requests. Bound concurrent multipart data
// as well as each body. Never queue another customer's stream in memory.
let inFlight = 0;
const UPLOAD_BUDGET = MAX_BODY + 4 * 1024 * 1024;
async function receiveQuote(context) {
  const meter = { bytes:0 };
  try { return await handleQuote(context, meter); }
  finally { inFlight -= meter.bytes; }
}
async function handleQuote({ request, env, waitUntil }, meter) {
  if (request.method !== 'POST') return fail('method', 405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail('forbidden', 403);
  const mime = request.headers.get('Content-Type') || '';
  if (!/^multipart\/form-data\s*;/i.test(mime) || !request.body) return fail('fields', 415);
  const declared = Number(request.headers.get('Content-Length'));
  if (declared > MAX_BODY) return fail('file_total', 413);
  if (!env.QUOTES?.put) return fail('unavailable', 503);
  // Reserve known bodies early so two large uploads don't starve each other.
  if (Number.isSafeInteger(declared) && declared > 0) {
    if (inFlight + declared > UPLOAD_BUDGET) return fail('busy', 503);
    meter.bytes = declared;
    inFlight += declared;
  }

  // Count actual bytes including multipart overhead even without Content-Length.
  // Stream to the native parser once. Do not retain a second copy of the body.
  const reader = request.body.getReader();
  let form, limit, received = 0;
  try {
    const stream = new ReadableStream({
      async pull(controller) {
        const { value, done } = await reader.read();
        if (done) return controller.close();
        received += value.byteLength;
        const length = Math.max(0, received - meter.bytes);
        if (received > MAX_BODY) limit = 'file_total';
        else if (inFlight + length > UPLOAD_BUDGET) limit = 'busy';
        if (limit) {
          controller.error(new Error(limit));
          await reader.cancel();
          return;
        }
        inFlight += length;
        meter.bytes += length;
        controller.enqueue(value);
      },
      cancel(reason) { return reader.cancel(reason); }
    });
    form = await new Response(stream, { headers: { 'Content-Type': mime } }).formData();
  } catch {
    if (limit === 'busy') return fail('busy', 503);
    return limit ? fail(limit, 413) : fail('fields');
  }
  const data = Object.create(null);
  const documents = [];
  for (const [key, value] of form) {
    if (key === 'document') {
      if (typeof value === 'string') return fail('file_required');
      documents.push(value);
      continue;
    }
    if (!fields.has(key) || key in data || typeof value !== 'string') return fail('fields');
    data[key] = value.trim().replace(/\r\n?/g, '\n');
  }
  data.name ||= '—';
  if (data.website) return fail('forbidden', 403);
  if (data.consent !== 'yes') return fail('consent');
  // A form left open before deployment used "contact" for both kinds of input.
  if ('contact' in data && 'phone' in data) return fail('fields');
  data.phone = normalizePhone(data.phone ?? data.contact);
  if (!data.phone) return fail('contact' in data ? 'contact' : 'phone');
  if (data.email && !isValidEmail(data.email)) return fail('email');
  // Native submissions carry preferences separately. Enhanced forms already merge them.
  if (data.deadline || data.delivery) {
    if (data.deadline?.length > 60 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(data.deadline || '')) return fail('fields');
    if (data.delivery && !['مكتب كفر سعد','التوصيل داخل مصر','PDF قابل للطباعة','Kafr Saad office','Delivery in Egypt','Printable PDF'].includes(data.delivery)) return fail('fields');
    const ar = data.lang === 'ar';
    data.notes = [
      data.deadline && (ar ? 'آخر موعد للاستلام: ' : 'Receive by: ') + data.deadline,
      data.delivery && (ar ? 'طريقة الاستلام: ' : 'Delivery: ') + data.delivery,
      data.notes
    ].filter(Boolean).join('\n');
  }
  if (!['ar', 'en'].includes(data.lang) || !services.has(data.service)
    || data.name.length > 100 || !data.target || data.target.length > 80
    || data.notes?.length > 1000 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(data.name + data.target)
    || /[\u0000\u202a-\u202e\u2066-\u2069]/u.test(data.name + data.target + (data.notes || ''))) {
    return fail('fields');
  }
  const error = await validateFiles(documents);
  if (error) return fail(error, ['file_size', 'file_total'].includes(error) ? 413 : 400);

  const attempt = quoteAttempt(data.attempt);
  if (!attempt) return fail('attempt');
  const { id, date, onlyIf } = attempt;
  const key = 'quotes/' + date.toISOString().slice(0, 10) + '/' + id + '.tar';
  let saved;
  try {
    const bundle = archive(id, date, data, documents);
    saved = await saveQuoteOnce(env.QUOTES, key, bundle, {
      contentType: 'application/x-tar',
      contentDisposition: 'attachment; filename="' + id + '.tar"',
      cacheControl: 'private, no-store'
    }, onlyIf);
    if (!saved) return fail('unavailable', 503);
  } catch {
    return fail('unavailable', 503);
  }
  // Replays return the first receipt without repeating email or server delivery.
  if (!saved.fresh) return reply(201, { ok: true, id, replay: true, eventId: saved.eventId });
  const event = onlyIf && !['medical','financial'].includes(data.service) ? buildMetaLead({ request, env, consent: data.meta_measurement, eventId: saved.eventId }) : null;
  if (event) waitUntil(sendMetaLead(env, event).then(ok => {
    if (!ok) console.warn('Meta lead delivery unavailable');
  }));
  if (env.RESEND_API_KEY && env.QUOTE_FROM && env.QUOTE_TO) {
    waitUntil(notify(env, key));
  }
  return reply(201, { ok: true, id, ...(onlyIf ? { eventId: saved.eventId } : {}) });
}

// A regular browser form submission (including when JavaScript is disabled)
// needs a readable response. Only the server-generated reference is displayed.
export async function onRequest(context) {
  const response = await receiveQuote(context);
  const {request} = context;
  if (request.method !== 'POST' || !request.headers.get('Accept')?.includes('text/html')) return response;
  const {ok, id, code} = await response.json();
  const title = ok ? 'استلمنا طلب التسعير' : 'تعذّر تأكيد استلام الطلب';
  const heading = ok ? 'We received your request' : 'We could not confirm your request';
  const ar = ok ? 'احتفظ برقم الطلب للمتابعة. سنتواصل معك بعد مراجعة المرفقات.' :
    ['unavailable','busy'].includes(code) ? 'حاول لاحقًا أو اتصل بالمكتب.' :
    code === 'phone' || code === 'contact' ? 'أدخل رقم واتساب أو هاتف صحيحًا. البريد الإلكتروني اختياري.' :
    code === 'email' ? 'صحّح البريد الإلكتروني أو اترك الخانة فارغة.' :
    'تحقق من وسيلة التواصل وموافقة الخصوصية وأرفق من ملف إلى ٨ ملفات، حتى ٨ ميجابايت لكل ملف و٢٤ ميجابايت إجمالًا.';
  const en = ok ? 'Keep this reference for follow-up. We will contact you after reviewing your files.' :
    ['unavailable','busy'].includes(code) ? 'Please try again later or contact our office.' :
    code === 'phone' || code === 'contact' ? 'Enter a valid WhatsApp or phone number. Email is optional.' :
    code === 'email' ? 'Correct your email address or leave it blank.' :
    'Check your contact details, privacy consent and attachments. Send 1–8 PDF, JPEG, PNG or WebP files up to 8 MB each and 24 MB total.';
  return new Response(`<!doctype html><html lang="ar" dir="rtl">
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title} | الخياط للترجمة المعتمدة</title>
    <style>body{font:1rem/1.7 system-ui;color:#0b2943;max-width:40rem;margin:5vh auto;padding:1rem}bdi{display:block;overflow-wrap:anywhere;user-select:all;background:#edf5f5;padding:1rem;text-align:center}a{color:#145c67}</style>
    <main><h1>${title}</h1><p>${ar}</p>
    <a href="${ok ? '/' : '/quote/'}">${ok ? 'الصفحة الرئيسية' : 'العودة إلى النموذج'}</a>
    ${ok ? '<bdi dir="ltr">' + id + '</bdi>' : ''}
    <section lang="en" dir="ltr"><h2>${heading}</h2><p>${en}</p>
    <a href="${ok ? '/en/' : '/en/quote/'}">${ok ? 'Home' : 'Back to the quote form'}</a>
    </section></main></html>`, {
    status: response.status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'"
    }
  });
}
