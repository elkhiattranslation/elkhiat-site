// Archive compatibility limits are independent of the current submission policy.
const MAX_READ_FILES = 16;
const MAX_READ_FILE_BYTES = 8 * 1024 * 1024;
const MAX_READ_TOTAL_BYTES = 32 * 1024 * 1024;
// Read only the bounded request and manifest until an attachment is opened.
const pattern=/^\d{4}-\d{2}-\d{2}\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const path=id=>'quotes/'+id+'.tar';
const side=id=>'quotes/state/'+id+'.json';
const types={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'};
class InvalidArchive extends Error {}
const text=bytes=>new TextDecoder().decode(bytes);
export const valid=id=>typeof id==='string' && pattern.test(id);
export async function batch(bucket,cursor) {
  const page=await bucket.list({prefix:'quotes/',limit:500,cursor:cursor||undefined});
  const entries=page.objects.filter(o=>o.key.endsWith('.tar')).map(o=>({
    id:o.key.slice(7,-4),received:o.uploaded
  })).filter(item=>valid(item.id));
  return {entries,cursor:page.truncated?page.cursor:null};
}
function readHeader(bytes, start=0) {
  if (bytes.length < start + 512) throw new InvalidArchive();
  const name=text(bytes.slice(start,start+100)).split('\0')[0];
  const raw=text(bytes.slice(start+124,start+135));
  if(!/^[0-7]{11}$/.test(raw))throw new InvalidArchive();
  return {name,size:parseInt(raw,8)};
}
async function details(bucket,id) {
  const obj=await bucket.get(path(id),{range:{offset:0,length:12288}});
  if(!obj)return null;
  const bytes=new Uint8Array(await obj.arrayBuffer());
  const header = start => readHeader(bytes, start);
  const first=header(0);
  if(first.name!=='request.txt'||first.size>10000)throw new InvalidArchive();
  const lines=text(bytes.slice(512,512+first.size)).split('\r\n');
  // Original archives have one contact and go directly to the notes.
  const hasEmail=lines[16]==='البريد الإلكتروني';
  const notesIndex=hasEmail?18:16;
  if(lines[1]!==id.slice(11)||lines[notesIndex]!=='ملاحظات العميل'||!Number.isFinite(Date.parse(lines[2])))throw new InvalidArchive();
  const start=512+Math.ceil(first.size/512)*512;
  const second=header(start);
  const multi=second.name==='files.json';
  let entries, position=start;
  if (multi) {
    if (second.size<1 || second.size>512) throw new InvalidArchive();
    const manifest=JSON.parse(text(bytes.slice(start+512,start+512+second.size)));
    if (manifest?.version!==1 || !Array.isArray(manifest.files) ||
        manifest.files.length<2 || manifest.files.length>MAX_READ_FILES) throw new InvalidArchive();
    entries=manifest.files;
    position+=1024;
  } else {
    if (!/^document\.(pdf|jpg|jpeg|png|webp)$/.test(second.name)) throw new InvalidArchive();
    entries=[{ext:second.name.split('.')[1],size:second.size}];
  }
  let total=0;
  const files=entries.map((item,index)=>{
    const {ext,size}=item||{};
    if(typeof ext!=='string'||!Object.hasOwn(types,ext)||!Number.isInteger(size)||
        size<1||size>MAX_READ_FILE_BYTES||(total+=size)>MAX_READ_TOTAL_BYTES) throw new InvalidArchive();
    const offset=position+512;
    position=offset+Math.ceil(size/512)*512;
    return {ext,size,offset,index};
  });
  if(position+1024!==obj.size)throw new InvalidArchive();
  return {id,name:lines[5],contact:lines[7],email:hasEmail?lines[17]:'',service:lines[9],target:lines[11],notes:lines.slice(notesIndex+1).join('\n'),
    received:lines[2],ext:files[0].ext,size:files[0].size,files};
}
export async function rows(bucket,ids) {
  const result=[];
  // Keep the number of simultaneous R2 operations bounded.
  for(let i=0;i<ids.length;i+=3) {
    result.push(...await Promise.all(ids.slice(i,i+3).map(async id=>{
      try{
        const data=await details(bucket,id);
        if(!data)return null;
        const obj=await bucket.get(side(id));
        const {status,price,due}=obj?await obj.json():{status:'new',price:'',due:''};
        if(!validState(status,price,due))throw new InvalidArchive();
        const {files,...row}=data;
        row.files=files.map(({ext,size})=>({ext,size}));
        return {...row,status,price,due,version:obj?.etag||''};
      }catch(e){
        if(e instanceof InvalidArchive||e instanceof SyntaxError)return {id,unreadable:true};
        throw e;
      }
    })));
  }
  return result.filter(Boolean);
}
export async function documentResponse(bucket,id,download,headers,index=0) {
  const data=await details(bucket,id);
  if(!data)return null;
  const file=data.files[index];
  if(!file)return null;
  const {offset,size,ext}=file;
  const suffix=data.files.length>1?'-'+(index+1):'';
  const block=await bucket.get(path(id),{range:{offset:offset-512,length:512}});
  if(!block)return null;
  const header=readHeader(new Uint8Array(await block.arrayBuffer()));
  if(header.name!=='document'+suffix+'.'+ext || header.size!==size)return null;
  const object=await bucket.get(path(id),{range:{offset,length:size}});
  if(!object)return null;
  const name='quote-'+id.slice(11)+suffix+'.'+ext;
  return new Response(object.body,{headers:{...headers,'Content-Type':types[ext],
    'Content-Length':String(size),'Content-Disposition':(download?'attachment':'inline')+'; filename="'+name+'"',
    'Content-Security-Policy':"default-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'"}});
}
function validState(status,price,due) {
  return ['new','working','done'].includes(status) &&
    typeof price==='string' && (price===''||/^\d{1,8}(\.\d{1,2})?$/.test(price)) &&
    typeof due==='string' && (due===''||(/^\d{4}-\d{2}-\d{2}$/.test(due)&&Number.isFinite(Date.parse(due))&&
      new Date(due).toISOString().slice(0,10)===due));
}
export async function change(bucket,input) {
  const {id,status,price,due,version,action}=input;
  if(!valid(id)||typeof version!=='string'||version.length>100)return 400;
  if(action==='delete'){
    if(input.confirm!==id.slice(-6))return 400;
    const state=await bucket.head(side(id));
    if((state?.etag||'')!==version)return 409;
    await bucket.delete([path(id),side(id)]);
    return 200;
  }
  if(action!=='save'||!validState(status,price,due))return 400;
  if(!await bucket.head(path(id)))return 404;
  // Never rewrite the archive: editing the status must not extend file retention.
  const stored=await bucket.put(side(id),JSON.stringify({status,price,due}),{
    onlyIf:version?{etagMatches:version}:{etagDoesNotMatch:'*'},
    httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}
  });
  return stored?200:409;
}

