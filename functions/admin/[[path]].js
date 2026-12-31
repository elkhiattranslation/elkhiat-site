import {MAX_FILES} from '../../shared/quote.js';
import {allowed} from '../../shared/admin-access.js';
import {valid,batch,rows,documentResponse,change} from '../../shared/admin-store.js';
import {page} from '../../shared/admin-page.js';

const headers={
  'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',
  'X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer',
  'Cross-Origin-Resource-Policy':'same-origin','X-Frame-Options':'SAMEORIGIN',
  'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; img-src 'self'; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
};
const error=status=>new Response(status===403?'الدخول لموظفي المكتب عبر Cloudflare Access فقط. تحقّق من تسجيل الدخول وإعدادات الحماية.':'تعذّر تنفيذ الطلب.',{status,headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
const json=value=>Response.json(value,{headers});
export async function onRequest({request,env}) {
  const url=new URL(request.url);
  if(url.origin!=='https://elkhiattranslation.com'||!await allowed(request,env))return error(403);
  const route=url.pathname.replace(/\/$/,'');
  if(route==='/admin'&&request.method==='GET'){
    return new Response(page,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
  }
  if(!env.QUOTES)return error(503);
  try{
    if(route==='/admin/file'&&request.method==='GET'){
      const id=url.searchParams.get('id');
      const index=url.searchParams.get('file')??'0';
      if(!valid(id)||url.searchParams.getAll('file').length>1||!/^\d+$/.test(index)||Number(index)>=MAX_FILES)return error(400);
      return await documentResponse(env.QUOTES,id,url.searchParams.get('download')==='1',headers,Number(index))||error(404);
    }
    if(route!=='/admin/data'||request.method!=='POST')return error(404);
    if(request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')!=='application/json')return error(403);
    if(Number(request.headers.get('Content-Length'))>8192)return error(413);
    const input=await request.json().catch(()=>null);
    if(!input||typeof input!=='object')return error(400);
    if(input.action==='list')return json(await batch(env.QUOTES,input.cursor));
    if(input.action==='rows'){
      if(!Array.isArray(input.ids)||input.ids.length>12||!input.ids.every(valid))return error(400);
      return json(await rows(env.QUOTES,input.ids));
    }
    const status=await change(env.QUOTES,input);
    return status===200?json({ok:true}):error(status);
  }catch{return error(503)}
}
