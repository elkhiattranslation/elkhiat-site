import { MAX_FILE_BYTES, extension, normalizePhone, isValidEmail, validateFile } from '../../shared/quote.js';

import { quoteAttempt, saveQuoteOnce, buildMetaLead, sendMetaLead } from '../../shared/quote-measurement.js';

const MAX_BODY = MAX_FILE_BYTES + 64 * 1024;
const fields = new Set(['name', 'phone', 'email', 'contact', 'service', 'target', 'notes', 'lang', 'consent', 'website', 'document', 'attempt', 'meta_measurement']);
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
// partial requests. Both entry names are generated entirely by the server.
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

function archive(id, date, data, document) {
  const details = [
    'مرجع طلب التسعير', id, date.toISOString(), '',
    'الاسم', data.name, 'رقم واتساب أو الهاتف', data.phone,
    'الخدمة', services.get(data.service), 'اللغة المطلوبة', data.target,
    'لغة النموذج', data.lang, 'الموافقة على استخدام البيانات للتسعير', 'نعم',
    ...(data.email ? ['البريد الإلكتروني', data.email] : []),
    'ملاحظات العميل', data.notes || '—'
  ].join('\r\n');
  return new Blob([
    ...entry('request.txt', new Blob(['\uFEFF', details]), date),
    ...entry('document.' + extension(document), document, date),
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

async function receiveQuote({ request, env, waitUntil }) {
  if (request.method !== 'POST') return fail('method', 405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail('forbidden', 403);
  const mime = request.headers.get('Content-Type') || '';
  if (!/^multipart\/form-data\s*;/i.test(mime) || !request.body) return fail('fields', 415);
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return fail('file_size', 413);
  if (!env.QUOTES?.put) return fail('unavailable', 503);

  // Enforce the limit even if Content-Length is absent.
  let form, received = 0;
  try {
    const reader = request.body.getReader();
    const chunks = [];
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > MAX_BODY) {
        await reader.cancel();
        return fail('file_size', 413);
      }
      chunks.push(value);
    }
    form = await new Response(new Blob(chunks), { headers: { 'Content-Type': mime } }).formData();
  } catch {
    return received > MAX_BODY ? fail('file_size', 413) : fail('fields');
  }
  const data = Object.create(null);
  for (const [key, value] of form) {
    if (!fields.has(key) || key in data) return fail('fields');
    if (key !== 'document' && typeof value !== 'string') return fail('fields');
    data[key] = typeof value === 'string' ? value.trim().replace(/\r\n?/g, '\n') : value;
  }
  if (data.website) return fail('forbidden', 403);
  if (data.consent !== 'yes') return fail('consent');
  // A form left open before deployment used "contact" for both kinds of input.
  if ('contact' in data && 'phone' in data) return fail('fields');
  data.phone = normalizePhone(data.phone ?? data.contact);
  if (!data.phone) return fail('contact' in data ? 'contact' : 'phone');
  if (data.email && !isValidEmail(data.email)) return fail('email');
  if (!['ar', 'en'].includes(data.lang) || !services.has(data.service)
    || !data.name || data.name.length > 100 || !data.target || data.target.length > 80
    || data.notes?.length > 1000 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(data.name + data.target)
    || /[\u0000\u202a-\u202e\u2066-\u2069]/u.test(data.name + data.target + (data.notes || ''))) {
    return fail('fields');
  }
  const error = await validateFile(data.document);
  if (error) return fail(error, error === 'file_size' ? 413 : 400);

  const attempt = quoteAttempt(data.attempt);
  if (!attempt) return fail('attempt');
  const { id, date, onlyIf } = attempt;
  const key = 'quotes/' + date.toISOString().slice(0, 10) + '/' + id + '.tar';
  let saved;
  try {
    const bundle = archive(id, date, data, data.document);
    saved = await saveQuoteOnce(env.QUOTES, key, await bundle.arrayBuffer(), {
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
  const event = onlyIf && data.service !== 'medical' ? buildMetaLead({ request, env, consent: data.meta_measurement, eventId: saved.eventId }) : null;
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
  const ar = ok ? 'احتفظ برقم الطلب للمتابعة. سنتواصل معك بعد مراجعة المستند.' :
    code === 'unavailable' ? 'حاول لاحقًا أو اتصل بالمكتب.' :
    code === 'phone' || code === 'contact' ? 'أدخل رقم واتساب أو هاتف صحيحًا. البريد الإلكتروني اختياري.' :
    code === 'email' ? 'صحّح البريد الإلكتروني أو اترك الخانة فارغة.' :
    'تحقق من وسيلة التواصل وموافقة الخصوصية وأرفق ملفًا واحدًا صالحًا بحجم يصل إلى ٨ ميجابايت.';
  const en = ok ? 'Keep this reference for follow-up. We will contact you after reviewing the document.' :
    code === 'unavailable' ? 'Please try again later or contact our office.' :
    code === 'phone' || code === 'contact' ? 'Enter a valid WhatsApp or phone number. Email is optional.' :
    code === 'email' ? 'Correct your email address or leave it blank.' :
    'Check your contact details, privacy consent and attachment. Send one PDF, JPEG, PNG or WebP file up to 8 MB.';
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
