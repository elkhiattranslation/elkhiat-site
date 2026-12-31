// Test the built script without contacting advertising or analytics services.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root='https://elkhiattranslation.com';
const source=route=>readFileSync(new URL('../dist'+route+'index.html',import.meta.url),'utf8');
const yes=JSON.stringify({yes:true,until:Date.now()+60000});
const gaKey='elkhiat.analytics.v1', adsKey='elkhiat.meta.v2';
const pixelEnabled=source('/').includes('id="analytics-meta"');
function visit(path='/quote/',{referrer='',storage=new Map(),preview=false}={}){
  const location=new URL(path,preview?'https://preview.pages.dev':root);
  const html=source(location.pathname);
  const script=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes(adsKey))[1];
  const el=()=>Object.assign(new EventTarget(),{dataset:{},setAttribute(){},focus(){},prepend(){}});
  const elements=new Map([...html.matchAll(/id="(analytics-[^"]+)"/g)].map(m=>[m[1],el()]));
  const elem=name=>elements.get('analytics-'+name);
  const window=el(),loaded=[],cookies=[];
  window.top=window;
  const document=Object.assign(el(),{referrer,querySelector:el,getElementById:id=>elements.get(id),
    createElement:el,head:{append:tag=>loaded.push(tag.src)}});
  Object.defineProperty(document,'cookie',{set:value=>cookies.push(value)});
  const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
  runInNewContext(script,{window,document,URL,URLSearchParams,location,localStorage});
  const click=name=>elem(name).dispatchEvent(new Event('click'));
  const lead=detail=>document.dispatchEvent(new CustomEvent('quote:success',{detail}));
  const events=()=>Array.from(window.fbq?.queue??[],item=>Array.from(item));
  return {window,loaded,events,elem,cookies,click,lead,storage,document};
}
test('The staff bookmark withdraws existing permissions before any tag loads',()=>{
  for(const path of ['/privacy/#team-off','/en/privacy/#team-off']){
    const storage=new Map([[gaKey,yes],[adsKey,yes]]);
    assert.deepEqual(visit(path,{storage}).loaded,[]);
    assert.equal(JSON.parse(storage.get(gaKey)).yes,false);
    assert.deepEqual(visit('/',{storage}).loaded,[]);
  }
});
test('Both languages link the public Facebook profile in the footer and schema',()=>{
  for(const route of ['/','/en/','/quote/','/en/quote/']){
    const html=source(route);
    assert.match(html,/href="https:\/\/www.facebook.com\/Translation.Eg\/"/);
    assert.match(html,/"sameAs":\["https:\/\/www.facebook.com\/Translation.Eg\/"/);
  }
});
test('Google consent alone never starts Meta. Decline and expired consent keep it off',()=>{
  const before=visit();
  assert.deepEqual(before.loaded,[]);
  before.click('decline');before.lead();
  assert.deepEqual(before.events(),[]);
  assert.deepEqual(before.loaded,[]);
  const v=visit('/quote/',{storage:new Map([[gaKey,yes],[adsKey,'{"yes":true,"until":1}']])});
  v.lead();
  assert.equal(v.loaded.length,1);
  assert.match(v.loaded[0],/googletagmanager/);
  assert.deepEqual(v.events(),[]);
  assert.equal(v.elem('choice').hidden,!pixelEnabled);
  assert.equal(v.window.dataLayer.at(-1)[1],'generate_lead');
});
test('Only permitted paths and public campaign parameters can load the SDK',()=>{
  for(const [path,options] of [['/quote/?service=medical'],['/quote/?email=demo'],['/quote/#private'],
    ['/quote/?utm_source=facebook&utm_source=instagram'],
    ['/en/quote/?utm_source=facebook&utm_source=facebook'],
    ['/services/medical/'],['/services/financial/'],['/services/legal/'],['/privacy/'],
    ['/quote/',{referrer:root+'/services/medical/'}],['/quote/',{preview:true}]]){
    const v=visit(path,options);v.click('allow');v.lead();
    assert.deepEqual(v.events(),[],path);
  }
});
test('Separate Meta permission, no fields, one view, confirmed quotes only, revocation',{skip:!pixelEnabled},()=>{
  for(const route of ['/','/quote/','/en/quote/']){
    const v=visit(route+'?utm_source=facebook&utm_medium=paid_social&utm_campaign=eg_translation&utm_content=passport_names&fbclid=abcdef1234567890');
    v.elem('meta').checked=true;
    v.click('save');
    v.click('options');v.click('save');
    assert.deepEqual(v.loaded,['https://connect.facebook.net/en_US/fbevents.js']);
    const id=v.events()[1][1];
    assert.deepEqual(v.events().slice(0,2),[['set','autoConfig',false,id],['init',id]]);
    const measured=()=>v.events().filter(e=>e[0]==='trackSingle');
    const expected=[['trackSingle',id,'PageView']];
    assert.deepEqual(measured(),expected);
    v.lead();
    if(route!=='/')expected.push(['trackSingle',id,'Lead']);
    assert.deepEqual(measured(),expected);
    v.storage.clear();
    v.window.dispatchEvent(Object.assign(new Event('storage'),{key:null}));
    v.lead();
    assert.deepEqual(measured(),expected);
    assert.deepEqual(v.events().at(-1),['consent','revoke']);
    assert.ok(v.cookies.some(c=>c.startsWith('_fbp=; Max-Age=0')));
  }
});

test('Quote events share the opaque server measurement ID and exclude medical', {skip:!pixelEnabled},()=>{
  const v=visit();
  const detail={metaAllowed:false};
  v.document.dispatchEvent(new CustomEvent('quote:measurement',{detail}));
  assert.equal(detail.metaAllowed,false);
  v.elem('meta').checked=true;v.click('save');
  v.document.dispatchEvent(new CustomEvent('quote:measurement',{detail}));
  assert.equal(detail.metaAllowed,true);
  const eventId='9ce7c930-884f-498e-8589-fd73552c7501';
  const measured=()=>v.events().filter(e=>e[0]==='trackSingle' && e[2]==='Lead');
  v.lead({eventId,suppressMeta:true});
  assert.equal(measured().length,0);
  v.lead({eventId});
  assert.equal(measured().length,1);
  assert.equal(measured()[0][4].eventID,eventId);
});


test('Customizing or going back never grants permission in either language',()=>{
  for(const route of ['/','/en/','/quote/','/en/quote/']){
    const v=visit(route);
    v.click('customize');
    v.elem('google').checked=true;
    if(pixelEnabled)v.elem('meta').checked=true;
    v.click('cancel');
    assert.equal(v.elem('choice').hidden,false);
    assert.equal(v.elem('details').hidden,true);
    assert.equal(v.elem('google').checked,false);
    if(pixelEnabled)assert.equal(v.elem('meta').checked,false);
    assert.equal(v.storage.size,0);
    assert.deepEqual(v.loaded,[]);
    v.click('customize');
    v.elem('google').checked=true;
    v.click('save');
    const saved=visit(route,{storage:v.storage});
    assert.equal(saved.elem('choice').hidden,true);
    assert.equal(saved.loaded.length,1);
    assert.match(saved.loaded[0],/googletagmanager/);
    saved.click('options');
    saved.elem('google').checked=false;
    saved.click('cancel');
    assert.equal(saved.elem('choice').hidden,true);
    assert.equal(saved.elem('google').checked,true);
    saved.click('options');
    saved.click('decline');
    assert.deepEqual(visit(route,{storage:v.storage}).loaded,[]);
  }
});

test('One compact prompt, then persistent choice; detailed settings remain available',()=>{
  const v=visit();
  assert.equal(v.elem('choice').hidden,false);
  assert.deepEqual(v.loaded,[]);
  v.click('customize');
  assert.equal(v.elem('details').hidden,false);
  v.click('decline');
  assert.equal(v.elem('details').hidden,true);
  assert.equal(v.elem('choice').hidden,true);
  assert.equal(visit('/quote/',{storage:v.storage}).elem('choice').hidden,true);
  v.click('options');
  assert.equal(v.elem('choice').hidden,false);
  assert.equal(v.elem('details').hidden,false);
  v.lead();
  assert.deepEqual(v.events(),[]);
});

test('A repeated success notification counts once per quote and consent is rechecked',()=>{
  for(const path of ['/quote/','/en/quote/']){
    const v=visit(path);
    v.click('allow');
    const eventId='9ce7c930-884f-498e-8589-fd73552c7501';
    v.lead({eventId});v.lead({eventId});
    const leads=()=>v.window.dataLayer.filter(x=>x[1]==='generate_lead').length;
    assert.equal(leads(),1);
    if(pixelEnabled)assert.equal(v.events().filter(x=>x[2]==='Lead').length,1);
    v.storage.clear();
    v.lead({eventId:'9ce7c930-884f-498e-8589-fd73552c7502'});
    assert.equal(leads(),1);
    if(pixelEnabled)assert.equal(v.events().filter(x=>x[2]==='Lead').length,1);
  }
});
for (const path of ['/quote/', '/en/quote/']) {
  test(path+' retry respects original consent and deduplicates browser events',()=>{
    const v=visit(path,{storage:new Map([[gaKey,yes],[adsKey,yes]])});
    const eventId=crypto.randomUUID();
    const google=()=>v.window.dataLayer.filter(x=>x[1]==='generate_lead').length;
    const meta=()=>v.events().filter(x=>x.includes('Lead')).length;
    v.lead({eventId,suppressGoogle:true,suppressMeta:true});
    assert.equal(google(),0);assert.equal(meta(),0);
    const id=crypto.randomUUID();
    v.lead({eventId:id});v.lead({eventId:id});
    assert.equal(google(),1);assert.equal(meta(),pixelEnabled?1:0);
  });
}
for (const route of ['/quote/','/en/quote/']) {
  test(route+' consent matrix, cross-tab revocation and unavailable storage',()=>{
    for(const google of [false,true]) for(const meta of [false,true]){
      const no=JSON.stringify({yes:false,until:Date.now()+60000});
      const storage=new Map([[gaKey,google?yes:no],[adsKey,meta?yes:no]]);
      const v=visit(route,{storage});
      const flags=()=>{
        const detail={};
        v.document.dispatchEvent(new CustomEvent('quote:measurement',{detail}));
        return [detail.googleAllowed,detail.metaAllowed];
      };
      assert.deepEqual(flags(),[google,meta&&pixelEnabled]);
      storage.clear();
      v.window.dispatchEvent(Object.assign(new Event('storage'),{key:null}));
      assert.deepEqual(flags(),[false,false]);
    }
    const unavailable=()=>{throw Error('storage unavailable')};
    const v=visit(route,{storage:{get:unavailable,set:unavailable}});
    v.click('allow');
    v.lead({eventId:crypto.randomUUID()});
    assert.deepEqual(v.loaded,[]);
    assert.deepEqual(v.events(),[]);
  });
}

test('Only consented directions clicks record a single canonical URL, never a review or after withdrawal',()=>{
  for(const path of ['/','/en/']){
    const v=visit(path+'?private=ignored');
    const hits=()=>Array.from(v.window.dataLayer??[],event=>Array.from(event)).filter(e=>e[0]==='event');
    const track=method=>{
      v.document.closest=selector=>selector==='a[data-track]' && method ? {dataset:{track:method}} : null;
      v.document.dispatchEvent(new Event('click'));
    };
    track('directions');v.click('decline');track('directions');
    assert.equal(hits().length,0);
    v.click('options');v.elem('google').checked=true;v.click('save');
    track(null);assert.equal(hits().length,0);
    track('directions');
    assert.equal(hits().length,1);
    assert.equal(hits()[0][1],'maps_directions_click');
    assert.deepEqual({...hits()[0][2]},{page_location:root+path});
    v.click('options');v.click('decline');track('directions');
    assert.equal(hits().length,1);
    assert.equal(v.events().length,0);
  }
});

test('Service, form and video events are single, contain no input, and respect consent',()=>{
  const names=v=>Array.from(v.window.dataLayer||[]).filter(a=>a[0]==='event').map(a=>a[1]);
  const service=visit('/services/academic/?ignored=test');
  assert.deepEqual(names(service),[]);
  service.click('allow');service.click('allow');
  assert.deepEqual(names(service),['service_view']);
  const medical=visit('/services/medical/');
  medical.click('allow');
  assert.deepEqual(medical.loaded,[]);
  const q=visit('/quote/');
  const emit=type=>q.document.dispatchEvent(new CustomEvent(type,{detail:{name:'EXAMPLE_ONLY'}}));
  emit('quote:start');assert.deepEqual(names(q),[]);
  q.click('allow');
  emit('quote:start');emit('quote:start');
  assert.deepEqual(names(q),['quote_start']);
  emit('quote:again');emit('quote:start');
  assert.deepEqual(names(q),['quote_start','quote_start']);
  q.click('decline');emit('enquiry:whatsapp');
  assert.equal(names(q).length,2);
  assert.ok(!JSON.stringify(q.window.dataLayer).includes('EXAMPLE_ONLY'));
  const v=visit('/en/video/');
  v.document.tagName='VIDEO';
  v.click('allow');
  for(let i=0;i<2;i++)v.document.dispatchEvent(new Event('playing'));
  assert.deepEqual(names(v),['video_play']);
  v.document.dispatchEvent(new Event('enquiry:whatsapp'));
  assert.deepEqual(names(v),['video_play','whatsapp_click']);
});
