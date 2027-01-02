// Run after astro build. All assertions use the files destined for the web server.
import test from 'node:test';
import { towns } from '../src/towns.mjs';
import { info, marketing } from '../src/marketing.mjs';
import { createHash } from 'node:crypto';
import { SITE, assertUniqueReviews } from '../src/config.ts';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path.replace(/^\//, ''), dist), 'utf8');
const site = 'https://elkhiattranslation.com';
const officeLines = ['01010058050', '01200014211', '01211101499', '01203999044', '01093367089', '01101167089'];
const internationalLines = officeLines.map(n => '+20' + n.slice(1));
const phone = '+201010058050';
const chat = '+201010058050';
const email = 'info@elkhiattranslation.com';
const services = ['embassy', 'legal', 'academic', 'medical', 'financial'];
const routes = ['', 'about/', 'new-damietta/', 'damietta-delivery/', 'guide/', 'languages/', 'privacy/', 'quote/', 'video/', ...services.map(s => 'services/' + s + '/')];
const languages = { ar: '/', en: '/en/' };
const pages = Object.entries(languages).flatMap(([lang, home]) =>
  routes.map(route => ({ lang, home, route, path: home + route })));
const load = path => read(path + 'index.html');

// Extract only the tags used by these templates, ignoring attribute order.
function decode(s) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return s.replace(/&(amp|lt|gt|quot|apos|nbsp|#\d+|#x[\da-f]+);/gi, (_, key) =>
    entities[key] ?? String.fromCodePoint(key[1] === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1))));
}
const visible = s => decode(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
function attributes(tag) {
  return Object.fromEntries(Array.from(tag.matchAll(/\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g),
    ([, name, double, single, bare]) => [name, decode(double ?? single ?? bare ?? '')]));
}
function tags(html, name) {
  return Array.from(html.matchAll(new RegExp('<' + name + '(?=[\\s/>])[^>]*>', 'gi')), m => attributes(m[0]));
}
function one(items, label) {
  assert.equal(items.length, 1, 'Expected one ' + label);
  return items[0];
}
function checkAlternates(links, route) {
  const alts = links.filter(l => l.rel === 'alternate' && l.hreflang);
  assert.equal(alts.length, 3);
  assert.deepEqual(Object.fromEntries(alts.map(l => [l.hreflang, l.href])), {
    'ar-EG': site + '/' + route, en: site + '/en/' + route, 'x-default': site + '/' + route
  });
}
const titleOf = html => visible(one([...html.matchAll(/<title\b[^>]*>(.*?)<\/title>/gs)], 'page title')[1]);
const meta = (html, key) => one(tags(html, 'meta').filter(m => (m.name ?? m.property) === key), key).content;

test('The build contains 28 indexable pages with unique titles and descriptions', () => {
  const files = readdirSync(dist, { recursive: true }).filter(s => s.endsWith('.html') && s !== '404.html').map(s => '/' + s.replaceAll('\\', '/'));
  assert.deepEqual(files.sort(), pages.map(p => p.path + 'index.html').sort());
  for (const getter of [titleOf, html => meta(html, 'description')]) {
    assert.equal(new Set(pages.map(p => getter(load(p.path)))).size, pages.length);
  }
});

test('One Kafr Saad office serves Damietta with nationwide delivery across all pages, service nodes and contact hours', () => {
  const local = /كفر\s*سعد|دمياط|kafr[\s-]*sa['’]?a?d|damietta/i;
  for (const {path,lang} of pages) {
    const html=load(path);
    const footer=one([...html.matchAll(/<footer\b[^>]*>(.*?)<\/footer>/gs)],path)[1];
    const address=one([...footer.matchAll(/<address\b[^>]*>(.*?)<\/address>/gs)],path)[0];
    const names=lang==='ar'?['مدينة كفر سعد','دمياط']:['Kafr Saad','Damietta'];
    for (const name of names) assert.ok(visible(address).includes(name),path);
    const office=one(schemaNodes(html,'LocalBusiness'),path);
    assert.equal(office.address.addressLocality,names[0]);
    assert.equal(office.address.addressRegion,names[1]);
    const area={'@type':'AdministrativeArea',name:lang==='ar'?'محافظة دمياط':'Damietta Governorate'};
    assert.deepEqual(office.areaServed,area);
    for(const node of schemaNodes(html,'Service')){
      const city={'@type':'City',name:lang==='ar'?'دمياط الجديدة':'New Damietta',containedInPlace:area};
      assert.deepEqual(node.areaServed,path.endsWith('/new-damietta/')?city:area);
    }
    assert.deepEqual(office.contactPoint.hoursAvailable,office.openingHoursSpecification);
    assert.ok(visible(footer).includes(lang==='ar'?'نرد على واتساب في مواعيد العمل نفسها':'We reply on WhatsApp during office hours'));
    assert.doesNotMatch(html,/01016916270|24\/7|واتساب طوال اليوم/i);
    if(path==='/'||path==='/en/'||path.includes('/services/')){
      assert.match(titleOf(html),local);
      assert.match(meta(html,'description'),local);
      assert.match(visible(html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]),local);
      assert.match(visible(html),/محافظة في مصر|delivery (?:anywhere in|across) Egypt/);
    }
  }
  assert.equal(titleOf(load('/')),'مكتب ترجمة معتمد في دمياط للسفارات والشركات | الخياط');
  assert.equal(titleOf(load('/en/')),'Certified Translation in Damietta, Egypt | Elkhiat');
  for(const [lang,phrase] of [['ar','بنخدم عملاءنا في كل محافظات مصر.'],['en','have served clients across Egypt.']]){
    assert.ok(read('assets/'+lang+'.vtt').replace(/\r/g,'').includes('00:00:11.751 --> 00:00:14.384\n'+phrase));
    assert.ok(visible(load(languages[lang]+'video/')).includes(phrase));
  }
});

test('Only the exact owner-approved film and its transcript can contain the historic numeric claims', () => {
  const normalise = text => decode(text).normalize('NFKC').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16))
    .replace(/[\p{M}\p{Cf}ـ]/gu,'').replace(/[\s+–—-]+/g,' ');
  const forbidden = [
    /(?:iso|أيزو|آيزو|ايزو)\s*:?\s*17\s*100/i,
    /(?<!\d)22\s*(?:دول|سفار|countr|embass)/i,
    /(?<!\d)25\s*(?:لغ[ةا]|language)/i,
    /(?:لغة للترجمة|languages)\s*25(?!\d)/i,
    /(?:معتمد لدى السفارات|تعتمد ترجمتنا|accredited by (?:the )?embassies|embassies that accredit us)/i
  ];
  const check = (text,file) => {
    let copy=text;
    for(const lang of ['ar','en']){
      for(const line of info.video[lang].transcript)copy=copy.replaceAll(line,'');
      if(file.endsWith(lang+'.vtt'))copy=copy.replaceAll('وبأكتر من ٢٥ لغة،','').replaceAll('مكتبنا معتمد لدى سفارات ٢٢ دولة،','').replaceAll('In more than 25 languages,','').replaceAll('Embassies of 22 countries recognise our office.','');
    }
    for (const pattern of forbidden) assert.doesNotMatch(normalise(copy),pattern,file);
  };
  for (const file of readdirSync(dist,{recursive:true}).filter(f=>/\.(html|xml|vtt|json|js)$/i.test(f))) {
    const html=read(file.replaceAll('\\','/'));
    check(html,file);
    if(!file.endsWith('.vtt'))check(visible(html),file);
  }
  check(readFileSync(new URL('../src/marketing.mjs',import.meta.url),'utf8'),'marketing');
});

test('Both caption tracks describe the same original 90-second film and match the full transcripts', () => {
  const video=readFileSync(new URL('assets/promo-video.mp4',dist));
  assert.equal(createHash('sha256').update(video).digest('hex'),'85f6b168988eb8e2ed3c9b7533e64446e7b525416c5d7e751cd1b437adfdf926');
  let times;
  for (const lang of ['ar','en']) {
    const cues=read('assets/'+lang+'.vtt').trim().replace(/\r/g,'').split('\n\n').slice(1);
    const ranges=cues.map(c=>c.split('\n')[0]);
    assert.equal(cues.length,37);
    if(times) assert.deepEqual(ranges,times);
    times=ranges;
    assert.equal(ranges[15],'00:00:39.479 --> 00:00:41.436');
    assert.equal(ranges[17],'00:00:43.665 --> 00:00:44.950');
    let last=0;
    for(const range of ranges) {
      const [start,end]=range.split(' --> ').map(s=>Number(s.slice(3,5))*60+Number(s.slice(6,12)));
      assert.ok(last<=start && start<end && end<=90,range);
      last=end;
    }
    const spoken=cues.map(c=>c.split('\n').slice(1).join(' ')).join(' ');
    assert.equal(spoken,info.video[lang].transcript.join(' '));
    assert.ok(visible(load(languages[lang]+'video/')).includes(spoken));
    assert.match(load(languages[lang]),/datetime="PT90S"[^>]*>1:30</);
  }
});

test('Embassy requirements, recipient groups and the film are consistent in both languages', () => {
  for(const {path} of pages) assert.doesNotMatch(decode(load(path)),/15[,٬]?000\+?|100\+? (?:لغة|languages)|معظم السفارات|most embassies/i,path);
  for(const home of ['/','/en/']){
    const html=load(home);
    const recipients=visible(html.match(/<section[^>]*id="why"[^>]*>(.*?)<\/section>/s)[1]);
    for(const name of home==='/'?['السفارات','المحاكم','الجامعات','هيئات الهجرة']:['Embassies','Courts','Universities','Immigration authorities']) assert.ok(recipients.includes(name));
    const player=one(tags(html,'video'),'homepage film');
    assert.equal(player.preload,'none');
    assert.ok(!('hidden' in player) && !('autoplay' in player) && !('src' in player) && 'playsinline' in player && 'controls' in player);
    const mobileHero=one(tags(html.match(/<picture\b[^>]*>.*?<\/picture>/s)[0],'source'),'phone hero');
    assert.equal(mobileHero.media,'(max-width: 480px)');
    assert.equal(mobileHero.srcset,'/images/hero-visual-720.webp');
    const videoSource=one(tags(html.match(/<video\b[^>]*>.*?<\/video>/s)[0],'source'),'homepage video source');
    assert.equal(videoSource.src,'/assets/promo-video.mp4');
    assert.equal(videoSource.type,'video/mp4');
    assert.deepEqual(tags(html,'track').map(i=>i.srclang),['ar','en']);
    assert.ok(statSync(new URL('assets/promo-video.mp4',dist)).size<13*1024*1024);
    for(const track of ['ar','en'])assert.equal(read('assets/'+track+'.vtt').match(/ --> /g).length,37);
    assert.ok(html.includes('href="/assets/promo-video.mp4"'));
    assert.ok(html.includes('href="' + home + 'video/"'));
    assert.ok(html.includes('class="wa-request"'));
    for(const pic of tags(html,'img').filter(i=>i.src.startsWith('/images/'))){
      assert.ok(pic.width && pic.height && pic.srcset && pic.sizes);
      for(const size of pic.srcset.split(','))assert.ok(statSync(new URL(size.trim().split(' ')[0].slice(1),dist)).size<180*1024);
    }
  }
});

test('No obsolete sample, repeated paragraphs or duplicate service links on any page', () => {
  for (const {path,route,home} of pages) {
    const body=one([...load(path).matchAll(/<main\b[^>]*>(.*?)<\/main>/gs)],path)[1];
    assert.doesNotMatch(body,/id="(?:certification|sample)"|class="(?:paper|sample)"|كيف تبدو الترجمة المعتمدة|What does certification look like|مثال لطلب ترجمة|Example request/i,path);
    const paragraphs=Array.from(body.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs),m=>visible(m[1])).filter(Boolean);
    assert.equal(new Set(paragraphs).size,paragraphs.length,'Repeated paragraph on '+path);
    const links=tags(body,'a');
    if (!route || route==='about/') {
      assert.match(visible(body),/ما الذي نراجعه قبل التقديم للسفارة|What we check before an embassy submission/);
      assert.match(visible(body),/تهجئة الاسم في الجواز|Name as shown on passport/);
      for (const slug of services) {
        one(links.filter(a=>a.href===home+'services/'+slug+'/'),path+' '+slug);
        one(links.filter(a=>a['data-track']==='whatsapp' && a['data-loc']===slug),path+' WhatsApp '+slug);
      }
      one(links.filter(a=>a.href===home+'languages/'),path+' language directory');
      assert.doesNotMatch(body,/class="(?:steps|language-band)"/);
    }
    if (['guide/','languages/','quote/'].includes(route)) {
      const targets=links.map(a=>a.href);
      assert.equal(new Set(targets).size,targets.length,'Duplicate link on '+path);
    }
  }
});

test('Every share card uses the same square Elkhiat thumbnail', () => {
  const url=new URL(meta(load('/'),'og:image'));
  assert.match(url.pathname,/elkhiat-share[^/]*\.png$/);
  const image=readFileSync(new URL(url.pathname.slice(1),dist));
  assert.equal(image.readUInt32BE(16),900);
  assert.equal(image.readUInt32BE(20),900);
  const size=statSync(new URL(url.pathname.slice(1),dist)).size;
  assert.ok(size>0 && size<300*1024);
  for (const {path} of pages) {
    const html=load(path);
    assert.equal(meta(html,'og:image'),url.href);
    assert.equal(meta(html,'twitter:image'),url.href);
    assert.equal(meta(html,'og:image:type'),'image/png');
    assert.equal(meta(html,'og:image:height'),'900');
    assert.equal(meta(html,'og:image:width'),'900');
    assert.equal(meta(html,'twitter:card'),'summary');
  }
});

test('Unmatched URLs have a bilingual noindex error page with working routes', () => {
  const errorPage = read('404.html');
  assert.match(meta(errorPage, 'robots'), /noindex/);
  assert.deepEqual(tags(errorPage, 'a').map(a=>a.href), ['/', '/quote/', '/en/', '/en/quote/']);
  assert.match(errorPage, /الصفحة غير موجودة/);
  assert.match(errorPage, /Page not found/);
});

for (const { lang, home, route, path } of pages) {
  test(path + ' metadata, headings, schema, contact paths and internal links', () => {
    const html = load(path);
    const canonical = site + path;
    const other = lang === 'ar' ? 'en' : 'ar';
    const root = one(tags(html, 'html'), 'document root');
    assert.equal(root.lang, lang);
    assert.equal(root.dir, lang === 'ar' ? 'rtl' : 'ltr');
    const links = tags(html, 'link');
    assert.equal(one(links.filter(l => l.rel === 'canonical'), 'canonical URL').href, canonical);
    checkAlternates(links, route);
    const mobileSources = tags(html,'source').filter(a=>a.srcset?.endsWith('-540.webp'));
    assert.ok(mobileSources.length && mobileSources.every(a=>a.media==='(max-width: 480px)'));
    assert.equal(links.filter(a=>a.rel==='stylesheet' && a.href?.startsWith('/_astro/')).length,0);
    const title = titleOf(html);
    const description = meta(html, 'description');
    assert.ok(title.trim() && description.trim());
    assert.ok(title.length<=60 && description.length<=155, path+' metadata budget');
    assert.equal(meta(html, 'og:url'), canonical);
    for (const prefix of ['og:', 'twitter:']) {
      assert.equal(meta(html, prefix + 'title'), title);
      assert.equal(meta(html, prefix + 'description'), description);
      assert.equal(new URL(meta(html, prefix + 'image')).origin, site);
    }

    const headings = Array.from(html.matchAll(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/gs), m => ({ level: +m[1], text: visible(m[2]) }));
    assert.equal(headings[0]?.level, 1);
    assert.equal(headings.filter(h => h.level === 1).length, 1);
    assert.equal(new Set(headings.map(h => h.text)).size, headings.length, 'Duplicate heading');
    headings.forEach(({ level, text }, i) => {
      assert.ok(text, 'Empty heading');
      if (i) assert.ok(level <= headings[i - 1].level + 1, 'Skipped heading level at ' + text);
    });

    const anchors = tags(html, 'a');
    assert.ok(!anchors.some(a=>a.href?.includes('/blog/')));
    if (!route || route==='quote/' || route.startsWith('services/')) {
      const actions=tags(html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1],'a').filter(a=>a['data-track']).slice(0,route==='quote/'?1:2);
      assert.deepEqual(actions.map(a=>a['data-track']),route==='quote/'?['whatsapp']:['whatsapp','quote_start']);
    }
    const nav=tags(html.match(/<nav[^>]*id="menu"[^>]*>(.*?)<\/nav>/s)[1],'a');
    assert.deepEqual(nav.slice(0,2).map(a=>a.href),[home,route ? home+'about/' : '#about']);
    if (!route || route==='about/') {
      const content=info.about[lang];
      const body=html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
      const ids=tags(body,'[a-z][a-z0-9-]*').map(t=>t.id).filter(Boolean);
      assert.equal(ids.length,new Set(ids).size,'Duplicate id');
      const intro=one([...body.matchAll(/<div class="narrative"[^>]*>(.*?)<\/div>/gs)],'About introduction')[1];
      const paragraphs=[...intro.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)].map(m=>visible(m[1]));
      assert.equal(paragraphs.length,5);
      assert.deepEqual(paragraphs,[content.intro,...content.introduction]);
      assert.doesNotMatch(visible(body),/منذ عام 2009، نساعد الأفراد والشركات|Since 2009, we have helped people and businesses across Egypt/);
      if (!route) {
        assert.ok(ids.includes('about'));
        assert.ok(tags(body,'a').some(a=>a.href===home+'about/'));
        const standalone=load(home+'about/');
        for (const id of ['office','expertise','embassies','documents']) {
          const section=source=>visible(one([...source.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>(.*?)<\/section>/gs)].filter(m=>m[1]===id),id)[2]);
          assert.equal(section(body),section(standalone));
        }
        assert.equal(tags(body,'details').filter(item=>'open' in item).length,4);
      }
    }
    if(route==='about/'){
      const body=html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
      assert.equal(tags(body,'section').length,4);
      assert.equal(tags(body,'details').length,4);
      assert.equal(tags(body,'img').length,3);
      assert.match(body,/2009/);
      assert.match(body,/بعدة لغات|multiple languages/);
      assert.doesNotMatch(body,/100%/);
    }
    const toggle = one(anchors.filter(a => a.hreflang === other), 'language switch');
    assert.equal(toggle.href, languages[other] + route);
    assert.equal(toggle.lang, other);
    const calls = anchors.filter(a => a.href?.startsWith('tel:') || a['data-track'] === 'call');
    const mail = anchors.filter(a => a.href?.startsWith('mailto:') || a['data-track'] === 'email');
    const chats = anchors.filter(a => a.href?.includes('wa.me/') || a['data-track'] === 'whatsapp');
    assert.ok(calls.length >= 2 && mail.length && chats.length, 'Missing office contact');
    const footer = one([...html.matchAll(/<footer\b[^>]*>(.*?)<\/footer>/gs)], 'contact footer')[1];
    const numbers = [...footer.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)].map(m=>({...attributes(m[1]),text:visible(m[2])}));
    const phoneLinks = numbers.filter(a=>a.href.startsWith('tel:'));
    assert.deepEqual(phoneLinks.map(a=>a.href), internationalLines.map(n=>'tel:'+n));
    assert.deepEqual(phoneLinks.map(a=>a.text),lang==='ar'?officeLines:internationalLines);
    assert.ok(phoneLinks.every(a=>a.dir==='ltr' && a['data-track']==='call' && a['data-loc']==='footer'));
    const waFooter = one(numbers.filter(a=>a['data-track']==='whatsapp'),'footer WhatsApp');
    assert.ok(waFooter.text.includes(lang==='ar'?officeLines[0]:chat));
    assert.deepEqual(calls.map(a=>a.href),internationalLines.map(n=>'tel:'+n));
    assert.ok(calls.every(a=>a['data-loc']==='footer'));
    assert.ok(chats.some(a=>a['data-loc']==='header'));
    assert.doesNotMatch(html,/wa\.me\/201200014211/);
    for (const a of mail) assert.equal(a.href, 'mailto:' + email);
    const messages = chats.map(a => {
      const wa = new URL(a.href);
      assert.equal(wa.origin + wa.pathname, 'https://wa.me/' + chat.slice(1));
      const message = wa.searchParams.get('text');
      assert.ok(message?.trim(), 'Missing WhatsApp message');
      return message;
    });
    for (const { href } of anchors) {
      assert.ok(href && href !== '#', 'Empty link');
      const dest = new URL(href, canonical);
      if (dest.origin !== site) continue;
      if (dest.pathname === '/assets/promo-video.mp4') { assert.ok(statSync(new URL('assets/promo-video.mp4',dist)).size>0); continue; }
      assert.ok(pages.some(p => p.path === dest.pathname), 'Unknown destination ' + href);
      if (dest.hash) {
        const ids = tags(load(dest.pathname), '[a-z][a-z0-9-]*').map(t => t.id);
        assert.ok(ids.includes(decodeURIComponent(dest.hash.slice(1))), 'Broken fragment ' + href);
      }
    }

    const scripts = Array.from(html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs))
      .filter(m => attributes(m[1]).type === 'application/ld+json').map(m => JSON.parse(m[2]));
    assert.doesNotMatch(JSON.stringify(scripts), /"aggregateRating"/i);
    const graph = scripts.flatMap(s => s['@graph'] ?? [s]);
    const nodes = type => graph.filter(n => n['@type'] === type);
    const org = one(nodes('LocalBusiness'), 'office');
    assert.equal(org.name, 'الخياط للترجمة المعتمدة');
    assert.equal(org.alternateName, 'Elkhiat Certified Translation');
    for (const node of [org, org.contactPoint]) {
      assert.equal(node.telephone, phone);
      assert.equal(node.email, email);
    }
    assert.equal(org.address.addressCountry, 'EG');
    assert.equal(org.address.postalCode, '34621');
    assert.equal('priceRange' in org,false);
    assert.equal('priceRange' in org.address, false);
    const address = visible(one([...html.matchAll(/<address\b[^>]*>(.*?)<\/address>/gs)], 'office address')[1]);
    for (const part of ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode']) {
      assert.ok(org.address[part] && address.includes(org.address[part]));
    }
    assert.doesNotMatch(html, /@outlook\./i);
    const page = one(nodes('WebPage'), 'page schema');
    assert.equal(page.url, canonical);
    assert.equal(page.inLanguage, lang);
    assert.equal(page.name, title);
    assert.equal(page.description, description);
    if (route) {
      const trail = one(nodes('BreadcrumbList'), 'breadcrumb list');
      assert.equal(page.breadcrumb['@id'], trail['@id']);
      assert.equal(trail.itemListElement.at(-1).item, canonical);
      assert.equal(trail.itemListElement[0].item, site + home);
      trail.itemListElement.forEach((part, i) => {
        assert.equal(part.position, i + 1);
        assert.ok(visible(html).includes(part.name));
      });
    } else {
      const pricingSection=one([...html.matchAll(/<section\b[^>]*id="pricing"[^>]*>(.*?)<\/section>/gs)],'pricing section')[1];
      const pricingText=visible(pricingSection);
      if (lang === 'ar') {
        assert.ok(pricingText.includes('اعرف السعر الاسترشادي بالجنيه'));
        assert.ok(pricingText.includes('يُحدّد السعر النهائي بعد مراجعة المستند وفقًا للغة المطلوبة وعدد الصفحات وطبيعة المحتوى ومتطلبات التصديق.'));
        assert.doesNotMatch(pricingText, /للصفحة/);
      } else {
        assert.match(pricingText,/indicative price in Egyptian pounds/);
        assert.ok(pricingText.includes('The final price is confirmed after reviewing the document, depending on the required language, number of pages, content and certification requirements.'));
        assert.doesNotMatch(pricingText, /per page/i);
      }
      const priceList=one([...html.matchAll(/<table\b[^>]*>(.*?)<\/table>/gs)],'price table')[1];
      for (const slug of services) assert.ok(tags(priceList,'a').some(a=>a.href===home+'quote/?service='+slug));
      const video=one(nodes('VideoObject'),'homepage video schema');
      assert.equal(video.contentUrl,site+'/assets/promo-video.mp4');
      assert.equal(video.thumbnailUrl,site+'/assets/video-poster.webp');
      assert.equal(video.uploadDate,'2026-12-27T20:53:50+02:00');
      assert.equal(video.duration,'PT1M30S');
      assert.ok(video.name && video.description);
    }
    assert.equal(one(nodes('WebSite'), 'website').name, lang === 'ar' ? org.name : org.alternateName);
    const slugs = services.filter(s => !route || route === 'services/' + s + '/');
    assert.equal(nodes('Service').length, slugs.length+(route==='new-damietta/'?1:0));
    if(route==='new-damietta/'){
      const cityService=one(nodes('Service'),'local translation service');
      assert.equal(cityService.url,canonical);
      assert.equal(cityService.provider['@id'],org['@id']);
      assert.deepEqual(cityService.areaServed,page.spatialCoverage);
      assert.equal(page.mainEntity['@id'],cityService['@id']);
      assert.ok(!cityService.address && !cityService.geo);
      const localChat=one(anchors.filter(a=>a['data-loc']==='city-delivery'),'delivery inquiry');
      assert.match(new URL(localChat.href).searchParams.get('text'),lang==='ar'?/دمياط الجديدة/:/New Damietta/);
      const routeLink=one(anchors.filter(a=>a['data-loc']==='city-office'),'Kafr Saad map');
      assert.equal(routeLink.href,SITE.directions);
      assert.equal(routeLink['data-track'],'directions');
    }
    for (const slug of slugs) {
      const target = home + 'services/' + slug + '/';
      const service = one(nodes('Service').filter(n => n.url === site + target), slug);
      assert.equal(service.provider['@id'], org['@id']);
      assert.equal(service.name, visible(load(target).match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]));
      assert.ok(messages.some(text => text.includes(service.name)), 'Missing tailored message for ' + slug);
      if (!route) assert.ok(anchors.some(a => a.href === target));
      else assert.ok(anchors.some(a => a.href === home + 'quote/?service=' + slug));
    }

    if (route === 'video/') {
      const video = one(nodes('VideoObject'), 'watch page video schema');
      assert.equal(video.contentUrl, site + '/assets/promo-video.mp4');
      assert.equal(video.thumbnailUrl, site + '/assets/video-poster.webp');
      assert.equal(video.uploadDate, '2026-12-27T20:53:50+02:00');
      assert.equal(video.duration, 'PT1M30S');
      assert.equal(video.inLanguage, 'ar');
      assert.equal(page.mainEntity?.['@id'], canonical + '#film');
      const player = one(tags(html, 'video'), 'watch page video element');
      assert.equal(player.preload, 'none');
      assert.ok(!('hidden' in player) && !('autoplay' in player) && 'controls' in player && 'playsinline' in player);
      const src = one(tags(html.match(/<video\b[^>]*>.*?<\/video>/s)[0], 'source'), 'watch page video source');
      assert.equal(src.src, '/assets/promo-video.mp4');
      assert.equal(src.type, 'video/mp4');
      assert.deepEqual(tags(html, 'track').map(i => i.srclang), ['ar', 'en']);
      assert.ok(anchors.some(a => a.href === home));
      assert.ok(anchors.some(a => a.href === home + 'quote/'));
    }

    // The homepage also contains expandable document lists outside the FAQ.
    const faqBlocks = [...html.matchAll(/<section\b[^>]*id="faq"[^>]*>(.*?)<\/section>/gs)];
    assert.equal(faqBlocks.length,Number(!['about/', 'quote/', 'privacy/', 'video/'].includes(route)));
    const visibleFaq = Array.from((faqBlocks[0]?.[1] ?? '').matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>(.*?)<\/summary>\s*<p\b[^>]*>(.*?)<\/p>\s*<\/details>/gs),
      m => [visible(m[1]), visible(m[2])]);
    const hasFaq = !['about/', 'quote/', 'privacy/', 'video/'].includes(route);
    assert.equal(visibleFaq.length > 0, hasFaq);
    assert.equal(nodes('FAQPage').length, Number(hasFaq));
    if (hasFaq) {
      const faq = nodes('FAQPage')[0];
      assert.equal(faq.inLanguage, lang);
      assert.deepEqual(faq.mainEntity.map(q => {
        assert.equal(q['@type'], 'Question');
        assert.equal(q.acceptedAnswer['@type'], 'Answer');
        return [q.name, q.acceptedAnswer.text];
      }), visibleFaq);
    }
    if (route === 'quote/') {
      const form = one(tags(html, 'form'), 'quote form');
      assert.equal(form.action, '/api/quote');
      assert.equal(form.method.toLowerCase(), 'post');
      assert.equal(form.enctype, 'multipart/form-data');
      const inputs = tags(html, 'input');
      assert.ok(!('required' in one(inputs.filter(i => i.name === 'name'), 'optional name')));
      for (const name of ['phone', 'target', 'document', 'consent']) {
        assert.ok('required' in one(inputs.filter(i => i.name === name), name));
      }
      const tel = one(inputs.filter(i => i.name === 'phone'), 'phone');
      assert.equal(tel.type, 'tel');
      assert.equal(tel.autocomplete, 'tel');
      assert.equal(tel.dir, 'ltr');
      const email = one(inputs.filter(i => i.name === 'email'), 'email');
      assert.equal(email.type, 'email');
      assert.ok(!('required' in email));
      assert.ok(!inputs.some(i => i.name === 'contact'));
      const file = one(inputs.filter(i => i.type === 'file'), 'document');
      assert.ok('multiple' in file);
      for (const type of ['application/pdf', 'image/png', 'image/jpeg', 'image/webp']) assert.ok(file.accept.split(',').includes(type));
      assert.ok(anchors.some(a => a.href === home + 'privacy/'));
      const mainAside=one(tags(html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1],'aside'),'quote business aside');
      assert.equal(mainAside['aria-labelledby'],'quote-business-title');
      assert.match(html,/id="quote-business-title"/);
    }
  });
}

test('Both homepage descriptions distinguish 24-hour preparation on working days from delivery', () => {
  for (const [lang, home] of Object.entries(languages)) {
    const html = load(home);
    const qualifier = lang === 'ar' ? 'في أيام العمل الرسمية' : 'on working days';
    const duration = lang === 'ar' ? '24 ساعة' : '24 hours';
    const description = meta(html, 'description').toLowerCase();
    assert.ok(description.includes(duration + ' ' + qualifier), home);
    assert.equal(description.split(duration).length, 2, home);
    assert.ok(visible(html).toLowerCase().includes(qualifier), home);
  }
});

test('Reviews point directly to Maps without a direction event or unauthorised excerpts', () => {
  assert.deepEqual(SITE.reviews, []);
  for (const home of Object.values(languages)) {
    const html = load(home);
    const section = one([...html.matchAll(/<section\b[^>]*id="reviews"[^>]*>(.*?)<\/section>/gs)], home)[1];
    const link = one(tags(section,'a'), 'Maps reviews');
    assert.equal(link.href, SITE.maps);
    assert.ok(!('data-track' in link));
    assert.doesNotMatch(html,/<blockquote\b|data-review-id|★|aggregateRating|reviewRating/i);
    assert.equal(tags(section,'article').length,3);
  }
});

test('Reject duplicate review identifiers, Arabic or translated text and equivalent source links', () => {
  const prior = {id:'test-one',body:{ar:'نصّ تجريبيّ',en:'Example text'},url:'https://example.org/reviews/1'};
  const extra = {id:'study-example', body:'Independent example', url:'https://example.org/reviews/2'};
  const check = overrides => assertUniqueReviews([prior, {...extra, ...overrides}]);
  assert.doesNotThrow(() => check({}));
  assert.throws(() => check({id:' TEST-ONE '}), /Duplicate review id/);
  assert.throws(() => check({body:'نص تجريبي.'}), /Duplicate review text/);
  assert.throws(() => check({body:prior.body.en.toUpperCase()}), /Duplicate review text/);
  assert.throws(() => check({url:prior.url + '/?utm_source=share#reviews'}), /Duplicate review URL/);
  assert.throws(() => assertUniqueReviews([prior, extra, {...extra, id:'trade-example'}]), /Duplicate review URL/);
});

test('Footer formatting follows the schedule, including minute changes and noon', () => {
  const hours = {...SITE.hours, opens:'08:30', closes:'12:00'};
  assert.match(marketing.Footer.hours('ar', hours), /8:30 صباحًا إلى 12 مساءً/);
  assert.match(marketing.Footer.hours('en', hours), /8:30 am to 12 pm/);
});

test('All footers use the official office pin, the page locale and the matching directions link', () => {
  for (const { path, lang } of pages) {
    const footer = one([...load(path).matchAll(/<footer\b[^>]*>(.*?)<\/footer>/gs)], path)[1];
    assert.match(footer, /<template id="office-map"[^>]*>\s*<iframe/);
    const frame = one(tags(footer, 'iframe'), path + ' map');
    const map = new URL(frame.src);
    assert.equal(map.origin + map.pathname, 'https://www.google.com/maps/embed', path);
    const pb = map.searchParams.get('pb') ?? '';
    assert.ok(pb.includes('!1s0x14f9e1a6521c9017:0x2f3245222a01171d!'), path);
    assert.ok(pb.includes('!2d31.6868686!3d31.3551628!'), path);
    assert.deepEqual([...pb.matchAll(/!1s([a-z]+)!2seg/g)].map(m => m[1]), [lang,lang], path);
    assert.equal(frame.loading, 'lazy', path);
    assert.equal(frame.title, lang === 'ar' ? 'موقع مكتب الخياط على الخريطة' : 'Map of the Elkhiat office', path);
    const button=one(tags(footer,'a').filter(a=>a['data-track']==='directions'),path+' directions');
    assert.equal(button.href,SITE.directions);
    const directions=new URL(button.href);
    assert.equal(directions.pathname,'/maps/dir/');
    assert.equal(directions.searchParams.get('destination'),'31.3551628,31.6868686');
    assert.equal(directions.searchParams.get('destination_place_id'),'ChIJF5AcUqbh-RQRHRcBKiJFMi8');
    const directionsLinks=tags(load(path),'a').filter(a=>a['data-track']==='directions');
    assert.equal(directionsLinks.length,(path.endsWith('/damietta-delivery/')||path.endsWith('/new-damietta/'))?2:1);
    assert.ok(directionsLinks.every(link=>link.href===SITE.directions));
  }
});

test('Visible office hours match the six working days, 09:00–20:00, and Friday closure', () => {
  for (const { path, lang } of pages) {
    const html = load(path);
    const footer = one([...html.matchAll(/<footer\b[^>]*>(.*?)<\/footer>/gs)], path)[1];
    const hours = lang === 'ar'
      ? 'السبت إلى الخميس، من 9 صباحًا إلى 8 مساءً (الإجازة يوم الجمعة)'
      : 'Saturday to Thursday, 9 am to 8 pm (Closed Friday)';
    assert.ok(visible(footer).includes(hours), path);
    const office = one(schemaNodes(html, 'LocalBusiness'), path + ' office');
    assert.equal(office.hasMap, 'https://maps.app.goo.gl/drFTwguk5m9Fayob9', path);
    assert.deepEqual(office.geo, {'@type':'GeoCoordinates', latitude:31.3551628, longitude:31.6868686}, path);
    const schedule = one(office.openingHoursSpecification, path + ' hours');
    assert.equal(schedule['@type'], 'OpeningHoursSpecification');
    assert.deepEqual([...schedule.dayOfWeek].sort(), ['Monday','Saturday','Sunday','Thursday','Tuesday','Wednesday'], path);
    assert.equal(schedule.opens, '09:00', path);
    assert.equal(schedule.closes, '20:00', path);
  }
});

function schemaNodes(html, type) {
  return [...html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs)]
    .filter(m => attributes(m[1]).type === 'application/ld+json')
    .flatMap(m => { const data = JSON.parse(m[2]); return data['@graph'] ?? [data]; })
    .filter(n => n['@type'] === type);
}

test('Service copy presents direct options without referral or recipient-acceptance caveats', () => {
  const excluded = [
    /(?:قبلت(?:ها?)?|وافقت|اشترطت|اعتمدت|سمحت|موافقة)\s+(?:الجهة|السفارة|الجامعة)|قرار قبول|مقبول[اةً]*|الجهة (?:المستلمة )?تقبل|هل تقبل السفارة|مترجمًا من قائمة|توافر التخصص|توفر الخدمة|إمكانية التوصيل/u,
    /(?:^|\s)(?:قارن|لمقارنة|مقارنة عرض|مكتب (?:ترجمة )?آخر|مترجم آخر|عروضًا لنفس اللغة)/u,
    /\b(?:if accepted|where accepted|if approved|if permitted|(?:recipient|embassy|authority|university) (?:does not )?accepts?|whether to accept|compare|comparing|comparison|confirm availability|delivery availability|another translation office|another translator|other translation agencies)\b/i
  ];
  for (const {path} of pages) {
    const html = load(path);
    const copy = [visible(html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1].replace(/<(?:script|style)\b[^>]*>.*?<\/(?:script|style)>/gs,'')),
      titleOf(html), meta(html,'description'), ...schemaNodes(html,'FAQPage').flatMap(f=>f.mainEntity.flatMap(q=>[q.name,q.acceptedAnswer.text]))];
    for (const part of copy) for (const pattern of excluded) assert.doesNotMatch(part,pattern,path);
  }
  for (const [lang,home] of Object.entries(languages)) {
    for (const slug of ['new-damietta/', 'damietta-delivery/', 'quote/', ...services.map(s=>'services/'+s+'/')])
      assert.match(visible(load(home+slug)),lang==='ar'?/PDF جاهزة للطباعة/:/printable PDF/i);
    assert.match(visible(load(home+'guide/')),lang==='ar'?/كيف تطلب عرض سعر من الخياط/:/request a quote from Elkhiat/i);
  }
});

test('Price guidance and quote preferences work with a single published price range', () => {
  for (const [lang,home] of Object.entries(languages)) {
    const quote=load(home+'quote/');
    assert.match(titleOf(quote),lang==='ar'?/^أسعار الترجمة بدمياط/:/^Translation Prices in Damietta/);
    assert.ok(quote.includes(lang==='ar'?'id="price-range"':'href="/quote/#price-range"'));
    if(lang==='ar') assert.ok(quote.indexOf('id="price-range"')<quote.indexOf('id="quote-form"'));
    assert.match(quote,/href="#quote-form"/);
    assert.match(quote,/id="quote-form"/);
    assert.match(quote,/name="deadline" data-deadline/);
    assert.match(quote,/name="delivery" data-method/);
    assert.match(visible(quote),lang==='ar'?/أسماء المسافرين/:/traveller names/);
    assert.match(visible(load(home)),lang==='ar'?/مستندين وثلاث صفحات/:/two documents and three pages/);
    assert.ok(tags(load(home),'a').some(a=>a.href===home+'quote/?service=academic#quote-form'));
  }
});

test('Local pickup uses the office door photo, one pin and three collection methods', () => {
  for (const home of Object.values(languages)) {
    const page=load(home+'damietta-delivery/');
    const img=one(tags(page,'img').filter(i=>i.src.includes('kafr-saad-entrance')),'office entrance');
    assert.ok(img.alt && img.width && img.height && img.srcset);
    assert.equal(img.loading,'lazy');
    assert.ok(statSync(new URL(img.src.slice(1),dist)).size<100*1024);
    assert.equal(one(schemaNodes(page,'LocalBusiness'),'office').image,site+img.src);
    assert.equal(tags(page.match(/<tbody\b[^>]*>(.*?)<\/tbody>/s)[1],'tr').length,3);
    assert.ok(tags(load(home+'new-damietta/'),'a').some(a=>a.href===home+'damietta-delivery/#pickup'));
    assert.ok(tags(load(home+'new-damietta/'),'a').some(a=>a.href===home+'quote/?area=new-damietta#quote-form' && a['data-loc']==='new-damietta'));
  }
});

test('Translation examples and official guide checks are available to both audiences', () => {
  for (const [lang,home] of Object.entries(languages)) {
    for (const [service,ar,en] of [['financial','كتالوج الأثاث','furniture catalogue'],['embassy','برنت التأمينات','social insurance'],['academic','درست بالخارج','studied abroad']]) {
      const html=load(home+'services/'+service+'/');
      assert.ok(visible(html).includes(lang==='ar'?ar:en));
    }
    const guide=load(home+'guide/');
    assert.match(guide,/href="https:\/\/www.gov.uk\/government\/publications\/visitor-visa-guide/);
    assert.match(guide,/datetime="2027-01-01"/);
    assert.equal(tags(guide.match(/<section\b[^>]*class="review-list"[^>]*>(.*?)<\/section>/s)[1],'li').length,3);
  }
});

test('Mobile hero and Arabic display type are lightweight and the homepage defers the film poster', () => {
  assert.ok(statSync(new URL('images/hero-visual-720.webp',dist)).size<30*1024);
  assert.ok(statSync(new URL('assets/amiri-display-ar.woff2',dist)).size<40*1024);
  for (const home of Object.values(languages)) {
    const html=load(home);
    assert.equal(one(tags(html,'video'),'deferred player').poster,undefined);
    assert.equal(one(tags(html,'img').filter(i=>i.src==='/assets/video-poster.webp'),'overlay').loading,'lazy');
    assert.ok(!tags(html,'link').some(l=>l.rel==='stylesheet' && l.href==='/assets/style.css'));
  }
});

test('Each watch page is linked from its homepage and office overview in the same language', () => {
  for (const home of Object.values(languages)) {
    for (const path of [home, home + 'about/']) {
      const main = one([...load(path).matchAll(/<main\b[^>]*>(.*?)<\/main>/gs)], path)[1];
      const watch = one([...main.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)].filter(m =>
        attributes(m[1]).href === home + 'video/'), path + ' watch page link');
      assert.match(visible(watch[2]), home === '/' ? /فيديو/ : /watch/i);
    }
  }
});

test('Only watch pages expose sitemap video entries matching the localized player and schema', () => {
  const xml = read('sitemap-0.xml');
  for (const home of Object.values(languages)) {
    for(const p of ['quote/','guide/','video/','new-damietta/','damietta-delivery/']){
      const entry=one(xml.split('<url>').filter(s=>s.startsWith('<loc>'+site+home+p+'</loc>')),home+p);
      assert.match(entry.split('</url>')[0],/<lastmod>\d{4}-\d{2}-\d{2}/);
    }
    const guide=load(home+'guide/');
    assert.ok(guide.includes('href="#attestation"')&&guide.includes('id="attestation"'));
  }
  assert.ok(xml.includes('xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"'));
  const found = [];
  for (const [,entry] of xml.matchAll(/<url\b[^>]*>(.*?)<\/url>/gs)) {
    const loc = one([...entry.matchAll(/<loc>(.*?)<\/loc>/g)], 'loc')[1];
    const {pathname} = new URL(loc);
    const videos = [...entry.matchAll(/<video:video>(.*?)<\/video:video>/gs)];
    if (!videos.length) continue;
    found.push(pathname);
    const fields = one(videos, pathname + ' video')[1];
    const values = [...fields.matchAll(/<video:(\w+)>(.*?)<\/video:\1>/gs)];
    const field = key => decode(one(values.filter(m => m[1] === key), key)[2]);
    const html = load(pathname);
    const video = one(schemaNodes(html, 'VideoObject'), pathname);
    assert.equal(field('title'), video.name);
    assert.equal(field('description'), video.description);
    assert.equal(field('content_loc'), video.contentUrl);
    assert.equal(field('thumbnail_loc'), video.thumbnailUrl);
    assert.equal(field('publication_date'), video.uploadDate);
    assert.equal(field('duration'), '90');
    assert.equal(site + one(tags(html, 'video'), 'player').poster, video.thumbnailUrl);
    for (const url of [video.thumbnailUrl, video.contentUrl]) {
      assert.ok(statSync(new URL(new URL(url).pathname.slice(1), dist)).size > 0);
    }
  }
  assert.deepEqual(found.sort(), ['/en/video/', '/video/']);
});

test('Medical turnaround is qualified and the new questions remain visible in both languages', () => {
  for (const [lang,home] of Object.entries(languages)) {
    const medical = load(home + 'services/medical/');
    assert.match(meta(medical, 'description'), lang === 'ar' ? /24 ساعة في أيام العمل الرسمية/ : /24 hours on working days/);
    assert.ok(visible(medical).includes(lang === 'ar' ? 'كم تستغرق ترجمة نتائج التحاليل الطبية؟' : 'How long does it take to translate medical lab results?'));
    assert.ok(visible(load(home + 'guide/')).includes(lang === 'ar' ? 'هل يقوم مكتب الترجمة بتوثيق الأوراق في وزارة الخارجية؟' : 'Does the translation office handle Ministry of Foreign Affairs attestation?'));
  }
});

test('robots and sitemap index expose all and only the bilingual page URLs', () => {
  const robots = read('robots.txt');
  assert.match(robots, /^User-agent:\s*\*\s*$/im);
  assert.match(robots, /^Allow:\s*\/\s*$/im);
  assert.match(robots, /^Disallow:\s*\/api\/\s*$/im);
  assert.equal(robots.match(/^Sitemap:\s*(\S+)/im)?.[1], site + '/sitemap-index.xml');
  const index = read('sitemap-index.xml');
  const found = [];
  for (const [, url] of index.matchAll(/<loc>\s*(\S+?)\s*<\/loc>/g)) {
    const sitemap = new URL(url);
    assert.equal(sitemap.origin, site);
    const xml = read(sitemap.pathname);
    for (const [, entry] of xml.matchAll(/<url\b[^>]*>(.*?)<\/url>/gs)) {
      const loc = entry.match(/<loc>\s*(\S+?)\s*<\/loc>/)?.[1];
      const page = pages.find(p => site + p.path === loc);
      assert.ok(page, 'Unexpected sitemap page ' + loc);
      checkAlternates(tags(entry, 'xhtml:link'), page.route);
      found.push(loc);
    }
  }
  assert.deepEqual(found.sort(), pages.map(p => site + p.path).sort());
});

test('Only the Arabic quote page shows one indicative price, with office email and postal code across all 28 pages', () => {
  for (const { lang, path } of pages) {
    const html = load(path);
    const scripts = Array.from(html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gs))
      .filter(m => attributes(m[1]).type === 'application/ld+json').map(m => JSON.parse(m[2]));
    const graph = scripts.flatMap(s => s['@graph'] ?? [s]);
    const office = one(graph.filter(n => n['@type'] === 'LocalBusiness'), path + ' LocalBusiness');
    assert.equal('priceRange' in office,false);
    assert.equal((html.match(/150.{1,14}350/g)||[]).length,Number(path==='/quote/'));
    assert.equal(office.address.postalCode, '34621');
    assert.equal(office.email, email);
    assert.equal(office.contactPoint.email, email);
    assert.ok(html.includes('mailto:' + email), path + ' mailto');
    const footer = one([...html.matchAll(/<footer\b[^>]*>(.*?)<\/footer>/gs)], path + ' footer')[1];
    assert.ok(visible(footer).includes('34621'), path + ' footer postal code');
    if (path === '/' || path === '/en/') {
      const pricing = visible(one([...html.matchAll(/<section\b[^>]*id="pricing"[^>]*>(.*?)<\/section>/gs)], path + ' pricing')[1]);
      assert.ok(pricing.includes(lang === 'ar' ? 'اعرف السعر الاسترشادي بالجنيه' : 'indicative price in Egyptian pounds'));
    }
  }
});

test('Regional pages have reciprocal navigation, geographic context and one real office',()=>{
 for(const [lang,home] of Object.entries(languages)){
   for(const route of ['new-damietta/','damietta-delivery/']){
     const html=load(home+route);
     assert.ok(tags(load(home),'a').some(a=>a.href===home+route));
     assert.ok(tags(html,'a').some(a=>a.href===home+(route==='new-damietta/'?'damietta-delivery/':'new-damietta/')));
     assert.ok(one(schemaNodes(html,'WebPage'),route).spatialCoverage.name);
     assert.match(visible(html),lang==='ar'?/مقرنا الوحيد في كفر سعد/:/only office is in Kafr Saad/i);
     assert.doesNotMatch(visible(html),/فرعنا في|our branch in/i);
     assert.equal(schemaNodes(html,'LocalBusiness').length,1);
   }
 }
});

test('Every town has a unique, linked bilingual delivery guide, public chat and quote option',()=>{
  assert.equal(towns.length,11);
  assert.equal(new Set(towns.map(t=>t.id)).size,11);
  for(const [lang,home] of Object.entries(languages)){
    const guide=load(home+'damietta-delivery/');
    const links=tags(guide,'a');
    const quotes=tags(load(home+'quote/'),'option');
    assert.equal(new Set(towns.map(t=>t[lang].tip)).size,11);
    for(const town of towns){
      assert.match(town.id,/^[a-z-]+$/);
      assert.ok(tags(load(home),'a').some(a=>a.href===home+'damietta-delivery/#'+town.id));
      assert.ok(tags(guide,'details').some(el=>el.id===town.id));
        const actions=links.filter(a=>a['data-town']===town.id && a['data-loc']==='town');
      assert.equal(actions.length,2);
      const chat=new URL(actions.find(a=>a['data-track']==='whatsapp').href);
      assert.equal(chat.origin+chat.pathname,'https://wa.me/201010058050');
      assert.ok(chat.searchParams.get('text').includes(town[lang].name));
      assert.ok(actions.some(a=>a.href===home+'quote/?area='+town.id+'#quote-form'));
      assert.ok(quotes.some(o=>o.value===town.id));
    }
  }
});

test('Delivery districts link to genuine towns and relevant services link back to the right section',()=>{
  for(const home of Object.values(languages)){
    const delivery=load(home+'damietta-delivery/');
    const examples=tags(delivery,'a').filter(a=>a['data-loc']==='town-example');
    assert.equal(examples.length,4);
    for (const [area,service] of Object.entries({faraskour:'embassy','el-rawda':'embassy','el-zarqa':'academic','el-serw':'academic'})){
      assert.ok(examples.some(a=>a['data-town']===area && a['data-track']==='quote_start' && a.href===home+'quote/?area='+area+'&service='+service+'#quote-form'));
    }
    const nav=one([...delivery.matchAll(/<section\b[^>]*class="village"[^>]*>(.*?)<\/section>/gs)],'district navigation')[1];
    assert.deepEqual(tags(nav,'a').map(a=>a.href),['#damietta','#kafr-saad','#kafr-el-battikh','#faraskour','#el-zarqa']);
    for (const town of towns.filter(t=>t.to.startsWith('services/'))) {
      assert.ok(tags(load(home+town.to+'/'),'a').some(a=>a.href===home+'damietta-delivery/#'+town.id));
    }
    const guide=load(home+'guide/');
    assert.match(guide,home==='/'?/مبنى الغرفة التجارية/:/Chamber of Commerce/);
    assert.ok(tags(guide,'a').some(a=>a.href==='https://www.mfa.gov.eg/ar/Ministers/Details/0/4264'));
  }
});

test('New Damietta service links prefill a valid service and town in Arabic and English',()=>{
  for(const home of Object.values(languages)){
    const city=load(home+'new-damietta/');
    const actions=tags(city,'a').filter(a=>a['data-loc']==='city-service');
    assert.equal(actions.length,4);
    for(const slug of ['academic','financial','legal','embassy']){
      const step='new-'+slug;
      assert.ok(tags(city,'li').some(s=>s.id===step));
      assert.ok(tags(load(home+'services/'+slug+'/'),'a').some(a=>a.href===home+'new-damietta/#'+step));
      const a=one(actions.filter(a=>a.href===home+'quote/?area=new-damietta&service='+slug+'#quote-form'),slug);
      assert.equal(a['data-track'],'quote_start');
      assert.equal(a['data-town'],'new-damietta');
    }
  }
});
