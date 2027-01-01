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
function visit(path='/quote/',{referrer='',storage=new Map(),session=new Map(),preview=false}={}){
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
  const sessionStorage={getItem:k=>session.get(k)??null,setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)};
  runInNewContext(script,{window,document,URL,URLSearchParams,location,localStorage,sessionStorage});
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

test('Public town links use consent and fixed event names without URL or form inputs',()=>{
  for(const path of ['/damietta-delivery/','/en/damietta-delivery/']){
    for(const [method,suffix] of [['quote_start','quote'],['whatsapp','wa']]){
      const v=visit(path);
      const trigger=town=>{
        v.document.closest=selector=>selector==='a[data-track]' ? {dataset:{track:method,town}} : null;
        v.document.dispatchEvent(new Event('click'));
      };
      const recorded=()=>Array.from(v.window.dataLayer??[]).filter(e=>e[0]==='event'&&e[1].startsWith('town_'));
      trigger('el-zarqa');
      assert.equal(recorded().length,0);
      v.click('allow');
      trigger('unapproved');
      assert.equal(recorded().length,0);
      trigger('el-zarqa');
      assert.deepEqual(recorded().map(e=>e[1]),['town_el_zarqa_'+suffix]);
      assert.equal(recorded()[0][2].page_location,root+path);
    }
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

const tag='?utm_source=google&utm_medium=organic&utm_campaign=gbp_jan27&utm_content=';
const success={eventId:'9ce7c930-884f-498e-8589-fd73552c7501'};
const names=v=>Array.from(v.window.dataLayer||[],e=>e[1]).filter(x=>typeof x==='string' && x.startsWith('gbp_'));
test('Public Google links count only approved pages, after consent, without raw parameters',()=>{
  for(const [code,page] of Object.entries({price:'/quote/',pickup:'/damietta-delivery/',degree:'/services/academic/',export:'/new-damietta/',maps:'/'})){
    const session=new Map();
    const url=page+(code==='maps'?'?utm_source=google_maps&utm_medium=organic':tag+code);
    const v=visit(url+'&extra=not-for-analytics',{session});
    assert.equal(session.size,0);
    assert.deepEqual(names(v),[]);
    v.click('allow');
    assert.deepEqual(names(v),['gbp_'+code+'_view']);
    assert(!JSON.stringify(v.window.dataLayer).includes('not-for-analytics'));
    const config=v.window.dataLayer.find(e=>e[0]==='config')[2];
    assert.equal(config.page_location,root+page);
    if(code!=='maps'){
      assert.equal(config.campaign_name,'gbp_jan27');
      assert.equal(config.campaign_content,code);
    }
    const q=visit('/quote/',{session,storage:v.storage,referrer:root+page});
    q.lead(success);q.lead(success);
    assert.deepEqual(names(q),['gbp_'+code+'_lead']);
    q.click('decline');
    assert.equal(session.size,0);
  }
});
test('Reject forged post codes, duplicates, unapproved pages and previews',()=>{
  for(const path of ['/quote/'+tag+'degree','/quote/'+tag+'price&utm_content=price','/quote/'+tag+'private','/quote/'+tag+'price&utm_source=google','/quote/'+tag+'__proto__','/quote/'+tag+'maps']){
    const v=visit(path);v.click('allow');v.lead(success);assert.deepEqual(names(v),[]);
  }
  const v=visit('/quote/'+tag+'price',{preview:true});v.click('allow');v.lead(success);assert.deepEqual(names(v),[]);
});
test('Fresh entries, other campaigns and expired visits cannot inherit a post',()=>{
  for(const [referrer,suffix,code,until] of [['','','price',5000],['https://example.org/','','price',5000],[root+'/','?utm_source=other','price',5000],[root+'/','','price',-5],[root+'/','','private',5000]]){
    const session=new Map([['elkhiat.post.v1',JSON.stringify({code,until:Date.now()+until})]]);
    const v=visit('/quote/'+suffix,{referrer,session,storage:new Map([[gaKey,yes]])});
    v.lead(success);assert.deepEqual(names(v),[]);assert.equal(session.size,0);
  }
});

function trackedClick(v,method){
  const ev=new Event('click');
  v.document.closest=()=>({dataset:{track:method}});
  v.document.dispatchEvent(ev);
}
test('Public Egypt channels preserve attribution through internal navigation and never send raw URL values',()=>{
  for(const [code,medium] of Object.entries({google:'cpc',bing:'cpc',instagram:'paid_social',facebook:'paid_social',apple_maps:'organic',bing_places:'organic'})){
    const session=new Map();
    const url='/?utm_source='+code+'&utm_medium='+medium+(medium==='organic'?'':'&utm_campaign=eg_translation&utm_content=documents');
    const v=visit(url+'&unknown=never-send',{session});
    assert.equal(session.size,0);
    v.click('allow');
    const q=visit('/quote/',{session,storage:v.storage,referrer:root+'/'});
    trackedClick(q,'whatsapp');q.lead(success);q.lead(success);
    const all=[...v.window.dataLayer,...q.window.dataLayer];
    assert.deepEqual(all.map(a=>a[1]).filter(x=>String(x).startsWith('src_')),['view','contact','lead'].map(k=>'src_'+code+'_'+k));
    assert(!JSON.stringify(all).includes('never-send'));
    assert.equal(all.filter(x=>x[1]==='generate_lead').length,1);
    q.click('decline');trackedClick(q,'call');assert.equal(session.size,0);
  }
});
test('Meta contact and direction intent are independent of analytics and never include link text',{skip:!pixelEnabled},()=>{
  for(const path of ['/','/new-damietta/','/en/damietta-delivery/','/quote/?utm_source=facebook&utm_medium=paid_social&utm_campaign=eg_translation&utm_content=documents']){
    const v=visit(path);trackedClick(v,'whatsapp');assert.equal(v.events().length,0);
    v.elem('meta').checked=true;v.click('save');
    trackedClick(v,'call');trackedClick(v,'whatsapp');trackedClick(v,'directions');trackedClick(v,'review');
    const measured=()=>v.events().filter(x=>x[0]==='trackSingle');
    assert.deepEqual(measured().map(x=>x[2]),['PageView','Contact','Contact','FindLocation']);
    assert.ok(measured().every(e=>e.length===3));assert.equal(v.window.dataLayer,undefined);
    v.click('decline');trackedClick(v,'email');assert.equal(measured().length,4);
  }
});
test('Google-only consent counts generic issues and never enables Meta',()=>{
  const v=visit('/quote/');v.elem('google').checked=true;v.click('save');
  trackedClick(v,'email');v.document.dispatchEvent(new Event('quote:problem'));
  assert.deepEqual(Array.from(v.window.dataLayer).filter(e=>e[0]==='event').map(e=>e[1]),['email_click','quote_problem']);
  assert.deepEqual(v.events(),[]);
});
test('Untrusted ad values and private referrers cannot enable the advertising SDK',()=>{
  for(const path of ['/quote/?utm_content=email_address','/quote/?utm_content=price&utm_content=delivery','/services/medical/','/services/financial/','/quote/?service=financial']){
    const v=visit(path);v.click('allow');trackedClick(v,'whatsapp');assert.deepEqual(v.events(),[]);
  }
});
