// Preview-only diagnostic. Never merge this file into main.
const origin = 'https://qa-quote-capi.elkhiat-site.pages.dev';
const dataset = '1207897334928279';
const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
export async function onRequest({ request, env }) {
  if (new URL(request.url).origin !== origin || request.method !== 'POST' ||
      request.headers.get('Origin') !== origin || !request.headers.get('Cf-Access-Authenticated-User-Email') ||
      env.META_CAPI_QA !== '1') return new Response(null, { status: 404, headers });
  if (!env.META_CAPI_TOKEN || !/^TEST[0-9]+$/.test(env.META_CAPI_TEST_CODE || '')) {
    return Response.json({ ok: false, configured: false }, { status: 503, headers });
  }
  const eventId = crypto.randomUUID();
  try {
    const response = await fetch(`https://graph.facebook.com/v25.0/${dataset}/events`, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${env.META_CAPI_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ test_event_code: env.META_CAPI_TEST_CODE, data: [{
        event_name: 'Lead', event_id: eventId, event_time: Math.floor(Date.now() / 1000),
        action_source: 'website', event_source_url: `${origin}/quote/`,
        user_data: { client_ip_address: '192.0.2.8', client_user_agent: 'Elkhiat synthetic integration test' }
      }] })
    });
    const result = await response.json();
    return Response.json({ ok: response.ok && result.events_received === 1,
      metaStatus: response.status, eventsReceived: result.events_received ?? 0,
      metaErrorCode: result.error?.code ?? null, eventId }, { headers });
  } catch {
    return Response.json({ ok: false, transportFailed: true }, { status: 502, headers });
  }
}
