// Run with pnpm test. No production service, credentials, or customer data required.
import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPair,SignJWT,exportJWK} from 'jose';
import {onRequest} from '../functions/admin/[[path]].js';
import {onRequest as submit} from '../functions/api/quote.js';
import {readFileSync} from 'node:fs';

const origin='https://elkhiattranslation.com';
const config={ADMIN_TEAM:'test-team',ADMIN_EMAIL:'office@example.org',ADMIN_AUD:'test-audience'};
const iss='https://test-team.cloudflareaccess.com';
const pair=await generateKeyPair('RS256');
const key={...await exportJWK(pair.publicKey),alg:'RS256',use:'sig',kid:'office-test'};
const now=Math.floor(Date.now()/1000);
const sign=(claims={},pairKey=pair.privateKey)=>new SignJWT({
  sub:'test-staff', email:config.ADMIN_EMAIL, iat:now, exp:now+3600, iss,
  type:'app', aud:[config.ADMIN_AUD], ...claims
}).setProtectedHeader({alg:'RS256',kid:key.kid}).sign(pairKey);
const jwt=await sign();

function fakeBucket() {
  const data=new Map();
  return {
    data,
    async list({prefix}){return {objects:[...data.values()].filter(o=>o.key.startsWith(prefix)),truncated:false}},
    async head(key){return data.get(key)||null},
    async get(key,{range}={}){
      const o=data.get(key);
      if(!o)return null;
      const bytes=range?o.bytes.subarray(range.offset,range.offset+range.length):o.bytes;
      return {...o,body:bytes,arrayBuffer:async()=>bytes,json:async()=>JSON.parse(bytes.toString())};
    },
    async put(key,value,options={}){
      const rule=options.onlyIf;
      if(rule?.etagDoesNotMatch==='*'&&data.has(key))return null;
      if(rule?.etagMatches&&data.get(key)?.etag!==rule.etagMatches)return null;
      const bytes=Buffer.from(value);
      const obj={bytes,key,size:bytes.length,etag:crypto.randomUUID(),uploaded:new Date()};
      data.set(key,obj);return obj;
    },
    async delete(paths){for(const key of paths)data.delete(key)}
  };
}
async function fixture(notes,env={},contact={}){
  const bucket=fakeBucket();
  const png=readFileSync(new URL('../public/icon-192.png',import.meta.url));
  const body=new FormData();
  for(const [k,v] of Object.entries({name:'طلب تجريبي',phone:'٠١٠١٢٣٤٥٦٧٨',service:'academic',target:'الإيطالية',lang:'ar',consent:'yes',notes,...contact}))body.set(k,v);
  body.append('document',new File([png],'private.png',{type:'image/png'}));
  const jobs=[];
  const request=new Request(origin+'/api/quote',{method:'POST',headers:{Origin:origin},body});
  const response=await submit({request,env:{QUOTES:bucket,...env},waitUntil:promise=>jobs.push(promise)});
  await Promise.all(jobs);
  assert.equal(response.status,201);
  const key=[...bucket.data.keys()][0];
  const id=key.slice(7,-4);
  assert.equal((await response.json()).id,id.slice(11));
  return {bucket,key,id,png};
}
function admin(bucket,input,opts={}){
  const path=opts.path|| (input?'/admin/data':'/admin/');
  const request=new Request((opts.host||origin)+path,{
    method:input?'POST':'GET',body:input?JSON.stringify(input):undefined,
    headers:{'Cf-Access-Jwt-Assertion':opts.token??jwt,Origin:opts.origin||origin,'Content-Type':'application/json'}
  });
  return onRequest({request,env:{QUOTES:bucket,...config,...opts.env}});
}
test.before(t=>{
  t.mock.method(globalThis,'fetch',async url=>{
    assert.equal(String(url),iss+'/cdn-cgi/access/certs');
    return Response.json({keys:[key]});
  });
});

test('Admin routes require a verified application token and one exact staff identity', async()=>{
  const other=await generateKeyPair('RS256');
  const bad=['','missing',await sign({email:'other@example.org'}),await sign({aud:['another']}),
    await sign({iss:'https://another.cloudflareaccess.com'}),await sign({exp:now-5}),
    await sign({nbf:now+600}),await sign({type:'org'}),await sign({},other.privateKey)];
  for(const token of bad){
    const res=await admin(null,null,{token});
    assert.equal(res.status,403);
    assert.equal(res.headers.get('Cache-Control'),'private, no-store');
  }
  for(const path of ['/admin/file','/admin/data','/admin'])assert.equal((await admin(null,null,{path,token:''})).status,403);
  for(const name of Object.keys(config))assert.equal((await admin(null,null,{env:{[name]:''}})).status,403);
  assert.equal((await admin(null,null,{host:'https://project.pages.dev'})).status,403);
  const ok=await admin(null);
  assert.equal(ok.status,200);
  assert.match(await ok.text(),/طلبات الترجمة/);
  assert.match(ok.headers.get('content-security-policy'),/frame-ancestors 'none'/);
  assert.match(ok.headers.get('x-robots-tag'),/noindex/);
});

test('Dashboard cannot enumerate data from another site or request arbitrary keys',async()=>{
  const bucket=fakeBucket();
  assert.equal((await admin(bucket,{action:'list'},{origin:'https://other.example'})).status,403);
  assert.equal((await admin(null,{action:'list'})).status,503);
  assert.equal((await admin(bucket,{action:'rows',ids:['other']})).status,400);
  assert.equal((await admin(bucket,null,{path:'/admin/file?id=invalid'})).status,400);
  assert.equal((await admin(bucket,{action:'rows',ids:Array(13).fill('invalid')})).status,400);
  await bucket.put('quotes/other.tar','wrong');
  assert.deepEqual((await (await admin(bucket,{action:'list'})).json()).entries,[]);
});

test('phone-only archives and earlier email-only requests stay readable',async()=>{
  const {bucket,id,key}=await fixture('ملاحظات');
  const read=async()=> (await (await admin(bucket,{action:'rows',ids:[id]})).json())[0];
  const row=await read();
  assert.equal(row.contact,'01012345678');
  assert.equal(row.email,'');
  const stored=bucket.data.get(key).bytes;
  const original=Buffer.from('رقم واتساب أو الهاتف\r\n01012345678');
  const offset=stored.indexOf(original);
  assert.ok(offset>=512);
  const olderLabel='وسيلة التواصل\r\n';
  const suffix='@example.org';
  const oldEmail='a'.repeat(original.length-Buffer.byteLength(olderLabel+suffix))+suffix;
  stored.write(olderLabel+oldEmail,offset);
  const old=await read();
  assert.equal(old.contact,oldEmail);
  assert.equal(old.email,'');
  assert.equal(old.notes,'ملاحظات');
});

test('Requests with both phone and email can be opened, downloaded and updated without resetting retention',async()=>{
  const notes='سطر أول\nسطر آخر\n'+'ع'.repeat(780);
  const {bucket,id,png,key}=await fixture(notes,{}, {email:'demo@example.org'});
  const archive=bucket.data.get(key);
  const get=async()=> (await (await admin(bucket,{action:'rows',ids:[id]})).json())[0];
  const [entry]=(await (await admin(bucket,{action:'list'})).json()).entries;
  assert.equal(entry.id,id);
  const row=await get();
  assert.equal(row.name,'طلب تجريبي');assert.equal(row.notes,notes);
  assert.equal(row.service,'الأكاديمية');assert.equal(row.contact,'01012345678');
  assert.equal(row.email,'demo@example.org');
  assert.equal(row.status,'new');assert.equal(row.price,'');
  for(const dl of [0,1]){
    const file=await admin(bucket,null,{path:'/admin/file?id='+encodeURIComponent(id)+'&download='+dl});
    assert.equal(file.status,200);
    assert.equal(file.headers.get('content-type'),'image/png');
    assert.ok(file.headers.get('content-disposition').startsWith(dl?'attachment':'inline'));
    assert.equal(file.headers.get('cache-control'),'private, no-store');
    assert.deepEqual(Buffer.from(await file.arrayBuffer()),png);
  }
  const save={action:'save',id,version:'',price:'240.50',due:'2027-01-19',status:'working'};
  for (const bad of [{price:'-1'},{due:'2027-02-31'},{price:'NaN'},{status:'invalid'}]){
    assert.equal((await admin(bucket,{...save,...bad})).status,400);
  }
  assert.equal((await admin(bucket,save)).status,200);
  assert.equal((await admin(bucket,save)).status,409);
  const updated=await get();
  assert.equal(updated.price,'240.50');assert.equal(updated.due,save.due);assert.equal(updated.status,'working');
  assert.equal((await admin(bucket,{...save,status:'done',version:updated.version})).status,200);
  const done=await get();
  assert.equal(done.status,'done');
  assert.equal(bucket.data.get(key),archive);
  assert.equal(bucket.data.size,2);
  assert.equal((await (await admin(bucket,{action:'list'})).json()).entries.length,1);
  const del={action:'delete',id,version:done.version};
  assert.equal((await admin(bucket,del)).status,400);
  assert.equal((await admin(bucket,{...del,confirm:id.slice(-6),version:updated.version})).status,409);
  assert.equal(bucket.data.size,2);
  assert.equal((await admin(bucket,{...del,confirm:id.slice(-6)})).status,200);
  assert.equal(bucket.data.size,0);
  assert.equal((await admin(bucket,save)).status,404);
  assert.equal((await admin(bucket,null,{path:'/admin/file?id='+encodeURIComponent(id)})).status,404);
});

test('Office alert contains a protected dashboard reference and no customer data',async t=>{
  let body;
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    if(String(url)==='https://api.resend.com/emails')body=JSON.parse(options.body);
    return Response.json({ok:true});
  });
  const {id}=await fixture('سري',{...config,RESEND_API_KEY:'fake',QUOTE_FROM:'noreply@example.org',QUOTE_TO:config.ADMIN_EMAIL});
  assert.ok(body.text.includes(origin+'/admin/#request='+id.slice(11)));
  assert.doesNotMatch(body.text,/سري|تجريبي|01012345678|١٢٣٤|private.png|admin\/file/);
});
