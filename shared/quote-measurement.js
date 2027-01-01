const SITE = 'https://elkhiattranslation.com';
const DATASET = '1879355569769661';
export const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
const limits = {
  utm_source: /^(facebook|instagram)$/, utm_medium: /^paid_social$/,
  utm_campaign: /^eg_translation$/, utm_content: /^(passport_names|documents|price|delivery)$/,
  fbclid: /^[A-Za-z0-9_-]{12,600}$/
};

export function quoteAttempt(value, now = new Date()) {
  if (value === undefined) return { id: crypto.randomUUID(), date: now, onlyIf: undefined };
  const [stamp, id, extra] = value.split('.');
  if (extra !== undefined || !/^\d{13}$/.test(stamp) || !uuid.test(id || '')) return null;
  const date = new Date(Number(stamp));
  const age = now.getTime() - date.getTime();
  if (age < -5 * 60000 || age > 24 * 3600000) return null;
  return { id, date, onlyIf: new Headers({ 'If-None-Match': '*' }) };
}

export async function saveQuoteOnce(bucket, key, bytes, httpMetadata, onlyIf) {
  const eventId = crypto.randomUUID();
  const stored = await bucket.put(key, bytes, {
    httpMetadata, ...(onlyIf ? { onlyIf } : {}), customMetadata: { measurement_id: eventId }
  });
  if (stored) return { fresh: true, eventId };
  if (!onlyIf || !bucket.head) return null;
  const existing = await bucket.head(key);
  if (!existing) return null;
  const previous = existing.customMetadata?.measurement_id;
  return { fresh: false, ...(uuid.test(previous || '') ? { eventId: previous } : {}) };
}

function eligibleSource(request) {
  if (new URL(request.url).origin !== SITE) return null;
  try {
    const ref = new URL(request.headers.get('Referer'));
    if (ref.origin !== SITE || !/^\/(?:en\/)?quote\/$/.test(ref.pathname) || ref.hash) return null;
    const seen = new Set();
    for (const [key, value] of ref.searchParams) {
      if (!Object.hasOwn(limits, key) || !limits[key].test(value) || seen.has(key)) return null;
      seen.add(key);
    }
    return SITE + ref.pathname;
  } catch { return null; }
}

export function buildMetaLead({ request, env, consent, eventId, now = new Date() }) {
  if (consent !== 'yes' || env.META_CAPI_ENABLED !== '1' || !env.META_CAPI_TOKEN ||
      !/^v\d{2}\.0$/.test(env.META_GRAPH_VERSION || '') || !uuid.test(eventId || '')) return null;
  const source = eligibleSource(request);
  const agent = request.headers.get('User-Agent');
  const ip = request.headers.get('CF-Connecting-IP');
  if (!source || !agent || agent.length > 512 || !ip || !/^[0-9a-fA-F:.]{3,45}$/.test(ip)) return null;
  return {
    event_name: 'Lead', event_id: eventId, event_time: Math.floor(now.getTime() / 1000),
    action_source: 'website', event_source_url: source,
    user_data: { client_ip_address: ip, client_user_agent: agent }
  };
}

export async function sendMetaLead(env, event, transport = fetch) {
  if (!event) return false;
  try {
    const response = await transport(`https://graph.facebook.com/${env.META_GRAPH_VERSION}/${DATASET}/events`, {
      method: 'POST', redirect: 'manual',
      headers: { Authorization: `Bearer ${env.META_CAPI_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event], ...(env.META_CAPI_TEST_CODE ? { test_event_code: env.META_CAPI_TEST_CODE } : {}) }),
      signal: AbortSignal.timeout(3000)
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.events_received === 1;
  } catch { return false; }
}
