'use strict';
(()=>{
const $=s=>document.querySelector(s);
const labels={all:'كل الطلبات',new:'جديدة',working:'قيد التنفيذ',done:'مكتملة'};
const date=new Intl.DateTimeFormat('ar-EG-u-nu-latn',{day:'numeric',month:'short',year:'numeric',timeZone:'Africa/Cairo'});
const fmt=new Intl.NumberFormat('ar-EG-u-nu-latn');
const dialog=$('#detail');
let items=[],filter='all',index=0,current,busy=false;
const limit=10;
const paths={
 all:'M4 3h12l4 4v14H4z M14 3v6h6M8 13h8M8 17h6',
 new:'M3 16V4h18v16H3z M3 13h5l2 3h4l2-3h5M9 8h6M12 5v6',
 working:'M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9M12 7v5l4 2',
 done:'M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9M8 12l3 3 6-6',
 arrow:'M20 12H4M10 6l-6 6 6 6'
};
function icon(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const path=document.createElementNS(svg.namespaceURI,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',paths[key]);svg.append(path);return svg;
}
function notify(elem,message,warn=false){
  elem.textContent=message;
  elem.classList.toggle('warn',warn);
}
const clean=s=>s.toLowerCase().replace(/[٠-٩۰-۹]/g,ch=>String(ch.charCodeAt(0)%16))
  .replace(/[\s()\u064b-\u065f-]/g,'').replace(/[أإآ]/g,'ا');
const when=stamp=>new Date(stamp).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit',timeZone:'Africa/Cairo'});
function node(tag,text='',cls=''){
  const n=document.createElement(tag); n.textContent=text; n.className=cls; return n;
}
function link(text,href){
  const a=node('a',text);a.href=href;a.rel='noopener noreferrer';return a;
}
async function request(input){
  const r=await fetch('/admin/data',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(input),redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(30000)});
  if(r.status===409)throw Error('تغيّر الطلب في جلسة أخرى. أغلق التفاصيل وحدّث القائمة قبل التعديل.');
  if(r.status===404)throw Error('الطلب غير موجود. حدّث القائمة.');
  if(r.status===400)throw Error('راجع السعر وتاريخ التسليم وبيانات الطلب.');
  if(r.status===403||!r.status||r.status===401)throw Error('أعد تحميل الصفحة لتسجيل الدخول.');
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error('تعذّر الوصول إلى الطلبات. حدّث الصفحة وتحقق من الربط.');
  return r.json();
}
function render(){
  const stats=$('#stats');stats.replaceChildren();
  for(const [key,label] of Object.entries(labels)){
    const total=key==='all'?items.length:items.filter(i=>i.status===key).length;
    const b=node('button',label,key);const symbol=node('span','','symbol');symbol.append(icon(key));
    b.append(symbol,node('strong',total));b.setAttribute('aria-pressed',String(filter===key));
    b.onclick=()=>{filter=key;index=0;render();$('#stats .'+key).focus({preventScroll:true})};
    stats.append(b);
  }
  const query=clean($('#search').value).replace(/^#/,'');
  const list=items.filter(i=>(filter==='all'||i.status===filter)&&[i.id,i.name,i.contact,i.email||'',i.service,i.target].some(v=>clean(v).includes(query)));
  list.sort((a,b)=>($('#order').value==='due'?(a.due||'9999').localeCompare(b.due||'9999'):0)||b.received.localeCompare(a.received));
  const body=$('tbody');body.replaceChildren();
  index=Math.max(0,Math.min(index,Math.ceil(list.length/limit)-1));
  for (const i of list.slice(index*limit,(index+1)*limit)){
    const row=node('tr');
    const cell=(label,content)=>{
      const td=node('td');td.dataset.label=label;
      const div=node('div');div.append(...content);td.append(div);row.append(td);
    };
    const name=node('b',i.name);name.dir='auto';
    const avatar=node('span',Array.from(i.name)[0],'avatar '+i.status);avatar.setAttribute('aria-hidden','true');
    cell('العميل',[avatar,name,node('small','#'+i.id.slice(-6),'id')]);
    const target=node('small',i.target);target.dir='auto';
    cell('الخدمة',[node('span',i.service),target,node('small','المرفقات '+fmt.format(i.files?.length || 1))]);
    cell('تاريخ الطلب',[node('bdi',date.format(new Date(i.received))),node('small',when(i.received))]);
    cell('التسليم',[i.due?date.format(new Date(i.due+'T12:00Z')):'—']);
    cell('السعر بالجنيه',[i.price!==''?fmt.format(Number(i.price)):'—']);
    cell('الحالة',[node('span',({new:'جديد',working:'قيد التنفيذ',done:'مكتمل'})[i.status],'badge '+i.status)]);
    const open=node('button','عرض الطلب','open');
    open.append(icon('arrow'));
    open.setAttribute('aria-label','عرض الطلب '+i.id.slice(-6));open.onclick=()=>show(i);
    cell('',[open]);body.append(row);
  }
  $('#count').textContent=list.length?(index*limit+1)+' – '+Math.min(list.length,(index+1)*limit)+' من '+list.length:'لا توجد طلبات مطابقة';
  $('#prev').disabled=index===0;$('#next').disabled=(index+1)*limit>=list.length;
}
async function load(){
  $('#reload').disabled=true;notify($('#message'),'جارٍ قراءة الطلبات…');
  items=[]; index=0;render();
  try{
    let cursor=null;const entries=new Map(),unreadable=[];
    do{
      const data=await request({action:'list',cursor});cursor=data.cursor;
      for(const row of data.entries)entries.set(row.id,row.received);
    }while(cursor);
    const ids=[...entries.keys()].sort((a,b)=>entries.get(b).localeCompare(entries.get(a)));
    for(let n=0;n<ids.length;n+=12){
      const loaded=await request({action:'rows',ids:ids.slice(n,n+12)});
      for(const row of loaded){
        if(row.unreadable) unreadable.push(row.id.slice(-6));
        else items.push(row);
      }
      $('#message').textContent='جارٍ التحميل… '+items.length+' / '+ids.length;
    }
    render();notify($('#message'),items.length?'':'لم يصل أي طلب بعد.');
    if(unreadable.length)notify($('#message'),'تعذّرت قراءة بعض الطلبات. راجع هذه المراجع في R2 • '+unreadable.join('، '),true);
    $('#subtitle').textContent='آخر تحديث '+when(Date.now())+' بتوقيت القاهرة';
    if(location.hash.startsWith('#request=')){
      const selected=items.find(i=>i.id.slice(11)===location.hash.slice(9));
      history.replaceState(null,'',location.pathname);
      if(selected)show(selected);
      else notify($('#message'),'لم نجد هذا الطلب ضمن الطلبات المحفوظة حاليًا.',true);
    }
  }catch(e){items=[];render();notify($('#message'),e.message||'تعذّر تحميل الطلبات.',true)}
  finally{$('#reload').disabled=false}
}
function displayContact(raw,address){
  const c=$('#contact');c.replaceChildren();
  // Email-only requests from before the phone field was introduced.
  const legacy=raw.includes('@');
  if(!legacy)displayPhone(c,raw);
  const mail=legacy?raw:address;
  if(!mail)return;
  const email=link(mail,'mailto:'+encodeURIComponent(mail).replace('%40','@'));email.dir='ltr';c.append(email);
}
function displayPhone(c,raw){
  const n=raw.replace(/[٠-٩۰-۹]/g,ch=>String(ch.charCodeAt(0)%16)).replace(/[ ()-]/g,'');
  const dial=/^201[0125]\d{8}$/.test(n)?'+'+n:n;
  const tel=link(raw,'tel:'+dial);tel.dir='ltr';tel.setAttribute('aria-label','اتصال بالعميل '+raw);c.append(tel);
  let num=n.replace(/^\+|^00/,'');
  if(/^01[0125]\d{8}$/.test(n))num='20'+n.slice(1);
  else if(!/^(\+|00)/.test(n)&&!/^201[0125]\d{8}$/.test(n))return;
  if(/^[1-9]\d{7,14}$/.test(num)){
    const wa=link('واتساب','https://wa.me/'+num+'?text='+encodeURIComponent('مرحبًا، نتواصل معك من مكتب الخياط بخصوص طلب تسعير الترجمة.'));
    wa.target='_blank';c.append(wa);
  }
}
function hidePreview(){$('#viewer').replaceChildren();$('#view').textContent='معاينة';$('#view').setAttribute('aria-expanded','false')}
function show(i){
  current=i;$('#name').textContent=i.name;$('#ref').textContent=i.id.slice(11);
  $('#suffix').textContent=i.id.slice(-6);
  $('#received').textContent=date.format(new Date(i.received))+' · '+when(i.received);
  $('#service').textContent=i.service+' · '+i.target;$('#notes').textContent=i.notes;
  displayContact(i.contact,i.email);
  const files=i.files || [i];
  const select=$('#attachments');
  select.replaceChildren(...files.map((file,n)=>new Option('مرفق '+fmt.format(n+1)+' من '+fmt.format(files.length)+' · '+file.ext.toUpperCase(),String(n))));
  select.hidden=files.length===1;
  let src, attachment;
  const selectFile=()=>{
    hidePreview();
    attachment=files[select.selectedIndex];
    $('#fileinfo').textContent=attachment.ext.toUpperCase()+' · '+fmt.format(Math.ceil(attachment.size/1024))+' ك.ب';
    src='/admin/file?id='+encodeURIComponent(i.id)+'&file='+select.selectedIndex;
    $('#download').href=src+'&download=1';
  };
  select.onchange=selectFile;
  selectFile();
  $('#view').onclick=()=>{
    if($('#viewer').childElementCount)return hidePreview();
    const media=node(attachment.ext==='pdf'?'iframe':'img');
    media.title='معاينة المستند';media.alt='المستند المرفق';
    media.onerror=()=>{media.replaceWith(node('p','تعذّرت المعاينة. جرّب التحميل أو أعد تسجيل الدخول.'))};
    media.src=src;$('#viewer').append(media);$('#view').textContent='إغلاق المعاينة';
    $('#view').setAttribute('aria-expanded','true');
    $('#viewer').append(link('فتح المستند في نافذة مستقلة',src));
    $('#viewer a').target='_blank';
  };
  for(const k of ['status','price','due'])$('#'+k).value=i[k];
  $('#danger').open=false;$('#confirm').value='';$('#remove').disabled=true;$('#result').textContent='';
  dialog.showModal();dialog.scrollTop=0;
}
async function change(action){
  if(busy)return;busy=true;
  const input={action,id:current.id,version:current.version,confirm:$('#confirm').value};
  for(const k of ['status','price','due'])input[k]=$('#'+k).value;
  notify($('#result'),'جارٍ التنفيذ…');
  const controls=dialog.querySelectorAll('input,button,select');
  controls.forEach(n=>n.disabled=true);
  try{
    await request(input);
    if(action==='delete')items=items.filter(i=>i.id!==input.id);
    else {
      const [updated]=await request({action:'rows',ids:[input.id]});
      if(!updated||updated.unreadable)throw Error('تعذّر تأكيد حالة الطلب. حدّث القائمة.');
      items=items.filter(i=>i.id!==input.id);
      if(updated)items.push(updated);
    }
    dialog.close();render();notify($('#message'),action==='delete'?'حُذف الطلب والمستند.':'تم حفظ التعديلات.');
    $('#message').scrollIntoView({block:'nearest'});
  }catch(e){
    const status=dialog.open?$('#result'):$('#message');notify(status,e.message,true);
    if(!dialog.open)render();
  }finally{busy=false;controls.forEach(n=>n.disabled=false);$('#remove').disabled=$('#confirm').value!==current.id.slice(-6)}
}
dialog.oncancel=e=>{if(busy)e.preventDefault()};
dialog.onclose=hidePreview;
$('#close').onclick=()=>dialog.close();
$('#edit').onsubmit=e=>{e.preventDefault();change('save')};
$('#confirm').oninput=e=>{$('#remove').disabled=e.target.value!==current.id.slice(-6)};
$('#remove').onclick=()=>{if($('#confirm').value===current.id.slice(-6))change('delete')};
$('#prev').onclick=()=>{index--;render()};$('#next').onclick=()=>{index++;render()};
$('#reload').onclick=load;
$('#search').oninput=$('#order').onchange=()=>{index=0;render()};
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.addEventListener('hashchange',()=>{
  if(location.hash.startsWith('#request=')&&!busy&&!dialog.open&&!$('#reload').disabled)load();
});
load();
})();

