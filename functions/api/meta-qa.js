// Preview only. Do not merge into main.
const origin = 'https://qa-meta-synthetic-check.elkhiat-site.pages.dev';
const endpoint = 'https://graph.facebook.com/v25.0/1207897334928279/events';
const headers = {
  'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex',
  'Content-Security-Policy': "default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"
};
const number = n => Number.isSafeInteger(n) ? n : null;

export async function onRequest({request, env}) {
  const url = new URL(request.url);
  const deny = () => new Response(null, {status:404, headers});
  if (url.origin !== origin || url.pathname !== '/api/meta-qa' || url.search ||
      !request.headers.get('Cf-Access-Authenticated-User-Email') ||
      env.META_CAPI_QA !== '1') return deny();
  if (request.method !== 'GET' && (request.method !== 'POST' ||
      request.headers.get('Origin') !== origin ||
      request.headers.get('Content-Type') !== 'application/x-www-form-urlencoded' ||
      await request.text() !== 'action=send-one')) return deny();

  const reply = (data, status = 200) => Response.json(data, {status, headers});
  if (!env.META_CAPI_TOKEN || !/^[!-~]+$/.test(env.META_CAPI_TOKEN) ||
      !/^TEST[0-9]+$/.test(env.META_CAPI_TEST_CODE || '')) {
    return reply({ok:false, stage:'configuration'}, 503);
  }
  if (request.method === 'GET') {
    let legacyRedirect = 'supported';
    try { new Request(endpoint, {redirect:'error'}); }
    catch { legacyRedirect = 'unsupported'; }
    return new Response(`<!doctype html><meta charset="utf-8"><title>Meta QA</title>
      <h1>Preview only · 8279</h1><p>Settings present. No event sent.</p>
      <p>Legacy redirect option: ${legacyRedirect}</p>
      <form method="post"><button name="action" value="send-one">Send one synthetic Lead</button></form>`,
      {headers:{...headers, 'Content-Type':'text/html; charset=utf-8'}});
  }

  const eventId = crypto.randomUUID();
  const info = {eventId};
  let stage = 'prepare';
  let signal;
  try {
    signal = AbortSignal.timeout(8000);
    const outbound = new Request(endpoint, {
      method:'POST', redirect:'manual', signal,
      headers:{Authorization:`Bearer ${env.META_CAPI_TOKEN}`, 'Content-Type':'application/json'},
      body:JSON.stringify({test_event_code:env.META_CAPI_TEST_CODE, data:[{
        event_name:'Lead', event_id:eventId, event_time:Math.floor(Date.now()/1000),
        action_source:'website', event_source_url:`${origin}/quote/`,
        user_data:{client_ip_address:'192.0.2.8', client_user_agent:'Elkhiat synthetic integration test'}
      }]})
    });
    stage = 'fetch';
    const response = await fetch(outbound);
    info.metaStatus = response.status;
    const type = response.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
    info.contentType = ['application/json','text/html','text/plain','text/javascript'].includes(type) ? type : 'other';
    if (response.status >= 300 && response.status < 400) {
      return reply({...info, ok:false, stage:'redirect'}, 502);
    }
    stage = 'read';
    const text = await response.text();
    stage = 'parse';
    const result = JSON.parse(text);
    if (!result || typeof result !== 'object' || Array.isArray(result)) {
      return reply({...info, ok:false, stage:'schema'}, 502);
    }
    const ok = response.ok && result.events_received === 1 && !result.error;
    return reply({...info, ok, stage:ok ? 'accepted' : 'meta',
      eventsReceived:number(result.events_received), metaErrorCode:number(result.error?.code),
      metaErrorSubcode:number(result.error?.error_subcode)});
  } catch {
    return reply({...info, ok:false, stage:signal?.aborted ? 'timeout' : stage}, signal?.aborted ? 504 : 502);
  }
}
