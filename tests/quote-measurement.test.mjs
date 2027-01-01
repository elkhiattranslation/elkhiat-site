import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/quote.js';
import { buildMetaLead, sendMetaLead, quoteAttempt } from '../shared/quote-measurement.js';
const origin = 'https://elkhiattranslation.com';
const endpoint = origin + '/api/quote';
const fresh = () => `${Date.now()}.${crypto.randomUUID()}`;
const envOn = {META_CAPI_ENABLED:'1',META_GRAPH_VERSION:'v25.0',META_CAPI_TOKEN:'fake-token',META_CAPI_TEST_CODE:'TEST-FAKE'};
const pixelHeaders = {Referer:origin+'/quote/?utm_source=facebook','User-Agent':'Offline QA browser','CF-Connecting-IP':'192.0.2.10'};
function bucket(){
  const rows = new Map();
  return {rows, async head(key){return rows.get(key) || null}, async put(key, bytes, opts){
    if(opts.onlyIf?.get('If-None-Match')==='*' && rows.has(key)) return null;
    const row={key,bytes,customMetadata:opts.customMetadata};rows.set(key,row);return row;
  }};
}
async function submit(QUOTES, attempt, opts={}){
  const values={name:'DEMO NAME',phone:'01012345678',email:'demo@example.org',service:'embassy',target:'French',lang:'en',consent:'yes',notes:'DEMO NOTES',attempt,document:new File(['%PDF-1.4\n%%EOF'],'demo-secret.pdf',{type:'application/pdf'}),...opts.fields};
  const data=new FormData();for(const [k,v] of Object.entries(values))data.set(k,v);
  const context={request:new Request(endpoint,{method:'POST',body:data,headers:{Origin:origin,...pixelHeaders,...opts.headers}}),env:{QUOTES,...opts.env},waitUntil(p){opts.jobs?.push(p)}};
  const response=await onRequest(context);return {status:response.status,body:await response.json()};
}
test('overlapping retries create one archive and return the same receipt',async()=>{
  const store=bucket(),attempt=fresh();
  const results=await Promise.all([submit(store,attempt),submit(store,attempt),submit(store,attempt)]);
  assert.equal(store.rows.size,1);
  const first=results.filter(x=>!x.body.replay);assert.equal(first.length,1);
  assert.equal(first[0].status,201);assert.ok(first[0].body.eventId);assert.notEqual(first[0].body.eventId,first[0].body.id);
  assert.ok(results.every(x=>x.status===201 && x.body.id===first[0].body.id));
  const newQuote=await submit(store,fresh());assert.notEqual(newQuote.body.id,first[0].body.id);
});
test('invalid/expired attempt and failed save do not confirm a quote',async()=>{
  const store=bucket();
  assert.equal((await submit(store,'bad')).body.code,'attempt');
  assert.equal(quoteAttempt(`${Date.now()-25*3600000}.${crypto.randomUUID()}`),null);
  assert.equal(store.rows.size,0);
  const jobs=[];
  assert.equal((await submit({put(){throw Error('offline')}},fresh(),{env:envOn,jobs,fields:{meta_measurement:'yes'}})).status,503);
  assert.equal(jobs.length,0);
});
test('CAPI payload is consent-gated, canonical and minimal',()=>{
  const request=new Request(endpoint,{headers:pixelHeaders});
  const info={request,env:envOn,consent:'yes',eventId:crypto.randomUUID()};
  const event=buildMetaLead(info);assert.equal(event.event_name,'Lead');assert.equal(event.event_id,info.eventId);
  assert.equal(event.event_source_url,origin+'/quote/');
  assert.deepEqual(Object.keys(event.user_data).sort(),['client_ip_address','client_user_agent']);
  assert.equal(buildMetaLead({...info,consent:undefined}),null);
  assert.equal(buildMetaLead({...info,env:{...envOn,META_CAPI_ENABLED:'0'}}),null);
  for(const Referer of [origin+'/quote/?service=medical',origin+'/quote/?utm_source=facebook&utm_source=instagram',origin+'/en/privacy/','https://preview.pages.dev/quote/']){
    assert.equal(buildMetaLead({...info,request:new Request(endpoint,{headers:{...pixelHeaders,Referer}})}),null);
  }
});
test('server sends at most one Lead; API failure does not affect receipt',async()=>{
  const orig=globalThis.fetch, attempted=[], jobs=[], store=bucket(), attempt=fresh();
  globalThis.fetch=async(url,opts)=>{attempted.push([url,JSON.parse(opts.body)]);return new Response(null,{status:503});};
  try{
    const options={env:envOn,jobs,fields:{meta_measurement:'yes'}};
    const [first,replay]=(await Promise.all([submit(store,attempt,options),submit(store,attempt,options)])).sort((a,b)=>Number(!!a.body.replay)-Number(!!b.body.replay));
    await Promise.all(jobs);
    assert.equal(first.status,201);assert.equal(replay.body.replay,true);assert.equal(attempted.length,1);
    assert.equal(attempted[0][1].data[0].event_id,first.body.eventId);
    assert.equal(attempted[0][1].test_event_code,'TEST-FAKE');
    assert.doesNotMatch(JSON.stringify(attempted),/DEMO NAME|01012345678|demo@example.org|demo-secret|DEMO NOTES/);
    assert.equal((await submit(store,fresh(),{env:envOn,jobs})).status,201);
    assert.equal((await submit(store,fresh(),optionsWithMedical(options))).status,201);
    assert.equal((await submit(store,fresh(),{...options,fields:{...options.fields,service:"financial"}})).status,201);
    assert.equal(attempted.length,1);
  }finally{globalThis.fetch=orig;}
});
function optionsWithMedical(options){return {...options,fields:{...options.fields,service:'medical'}};}
test('platform acceptance is checked without contacting Meta',async()=>{
  const request=new Request(endpoint,{headers:pixelHeaders});
  const event=buildMetaLead({request,env:envOn,consent:'yes',eventId:crypto.randomUUID()});
  assert.equal(await sendMetaLead(envOn,event,async()=>Response.json({events_received:1})),true);
  assert.equal(await sendMetaLead(envOn,event,async()=>Response.json({events_received:0})),false);
  const calls=[];
  const redirected=await sendMetaLead(envOn,event,async(url,options)=>{
    calls.push(options.redirect);
    return Response.redirect('https://example.invalid/',307);
  });
  assert.equal(redirected,false);
  assert.deepEqual(calls,['manual']);
});

test('lost first response: same receipt, one archive, stable independent browser event ID on retry', async () => {
  const store = bucket(), attempt = fresh();
  const original = await submit(store, attempt);
  const retry = await submit(store, attempt);
  assert.equal(original.status, 201);
  assert.ok(original.body.eventId);
  assert.equal(retry.status, 201);
  assert.equal(retry.body.id, original.body.id);
  assert.equal(retry.body.replay, true);
  assert.equal(retry.body.eventId, original.body.eventId);
  assert.equal(store.rows.size, 1);
});
