import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {rates} from '../src/marketing.mjs';
import {onRequest} from '../functions/api/quote.js';

const html=route=>readFileSync(new URL('../dist/'+route+'index.html',import.meta.url),'utf8');
for(const locale of ['','en/']){
  test('Price shown before first action in '+(locale||'ar/'),()=>{
    const headline=html(locale).match(/<div class="headline">(.+?)<\/div>/s)[1];
    const paragraph=headline.match(/<p>(.+?)<\/p>/s)[1];
    for(const value of [rates.priceMin,rates.priceMax])assert.ok(paragraph.includes(String(value)));
    assert.match(paragraph,locale?/per document/i:/للمستند/);
    assert.match(paragraph,/2009/);
  });
  test('Article relationships and visible review dates for '+(locale||'ar/'),()=>{
    for(const route of ['guide/','document-checklist/']){
      const source=html(locale+route);
      const graph=JSON.parse(source.match(/<script[^>]*application\/ld\+json[^>]*>(.+?)<\/script>/s)[1])['@graph'];
      const [article]=graph.filter(x=>x['@type']==='Article');
      const page=graph.find(x=>x['@type']==='WebPage');
      assert.equal(article.url,'https://elkhiattranslation.com/'+locale+route);
      assert.equal(article.inLanguage,locale?'en':'ar');
      assert.equal(page.mainEntity['@id'],article['@id']);
      assert.equal(article.mainEntityOfPage['@id'],page['@id']);
      assert.equal(article.author['@id'],'https://elkhiattranslation.com/#office');
      assert.equal(article.publisher['@id'],article.author['@id']);
      assert.ok(source.includes('datetime="'+article.dateModified+'"'));
    }
  });
}
for(const emailStatus of [200,503]){
  test('Three overlapping saves plus lost response retry, mail stub '+emailStatus,async t=>{
    const attempt=Date.now()+'.'+crypto.randomUUID(),origin='https://example.invalid';
    let puts=0,writes=0,mail=0;
    const archives=new Map(), jobs=[],bodies=[];
    const store={
      async put(key,bytes,opts){
        puts++;
        assert.equal(opts.onlyIf?.get('If-None-Match'),'*');
        assert.match(opts.httpMetadata.cacheControl,/private, no-store/);
        await new Promise(r=>setTimeout(r,10));
        if(archives.has(key))return null;
        writes++;
        const saved={key,customMetadata:opts.customMetadata};
        archives.set(key,saved);return saved;
      },
      async head(key){return archives.get(key)??null;}
    };
    t.mock.method(globalThis,'fetch',async (url,opts)=>{
      assert.equal(url,'https://api.resend.com/emails');
      mail++;bodies.push(opts.body);
      return new Response(null,{status:emailStatus});
    });
    const env={QUOTES:store,RESEND_API_KEY:'mock-only',QUOTE_FROM:'from@example.invalid',QUOTE_TO:'office@example.invalid'};
    const send=async()=>{
      const data=new FormData();
      for(const [k,v] of Object.entries({name:'TEST-ONLY',phone:'01012345678',target:'French',service:'financial',lang:'ar',consent:'yes',attempt}))data.set(k,v);
      data.set('document',new File(['%PDF-1.4\n%%EOF'],'test-only.pdf',{type:'application/pdf'}));
      const response=await onRequest({request:new Request(origin+'/api/quote',{method:'POST',headers:{Origin:origin},body:data}),env,waitUntil:p=>jobs.push(p)});
      assert.equal(response.status,201);assert.match(response.headers.get('cache-control'),/no-store/);
      return response.json();
    };
    const receipts=await Promise.all([send(),send(),send()]);
    receipts.push(await send());
    await Promise.all(jobs);
    assert.deepEqual({puts,writes,mail,archives:archives.size,jobs:jobs.length},{puts:4,writes:1,mail:1,archives:1,jobs:1});
    assert.equal(receipts.filter(r=>r.replay).length,3);
    assert.ok(receipts.every(r=>r.id===attempt.split('.')[1]&&r.ok===true&&r.eventId===receipts[0].eventId&&r.eventId!==r.id));
    assert.doesNotMatch(bodies[0],/TEST-ONLY|01012345678|French|attachments/i);
  });
}
