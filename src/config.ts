export type Lang = 'ar' | 'en';
const phone = '01010058050';
const international = '+20' + phone.slice(1);
export const SITE = {
  name: { ar: 'الخياط للترجمة المعتمدة', en: 'Elkhiat Certified Translation' },
  url: 'https://elkhiattranslation.com',
  phone, international, tel: 'tel:' + international,
  email: 'elkhiattranslation@gmail.com',
  street: { ar:'شارع الجيش، بجوار صيدلية الأمانة، أعلى مطعم ابن البلد', en:'El Geish Street, next to Al Amana Pharmacy, above Ibn El Balad Restaurant' },
  city: { ar:'مدينة كفر سعد', en:'Kafr Saad' },
  region: { ar:'دمياط', en:'Damietta' },
  maps: 'https://maps.app.goo.gl/drFTwguk5m9Fayob9',
  latitude: 31.3551628, longitude: 31.6868686,
  social: ['https://www.facebook.com/Translation.Eg/', 'https://www.instagram.com/elkhiattranslation', 'https://x.com/elkhiat_tl'],
  registration: '', taxId: '',
  // Optional redacted image, with all identifiers, metadata, signatures and seals obscured.
  sampleImage: '',
  // Only published Google reviews approved for reuse. One per audience, with a direct review link.
  reviews: [] as {audience: 'travel'|'study'|'trade', body: string, lang: Lang, url: string}[],
  // Confirmed starting prices in EGP. Leave an amount or turnaround empty until agreed.
  pricing: {
    certificate: { egp: null, ar: 'غالبًا خلال 24 ساعة', en: 'Usually within 24 hours' },
    transcript: { egp: null, ar: 'بعد مراجعة الجداول', en: 'After checking the tables' },
    contract: { egp: null, ar: 'حسب عدد البنود والملاحق', en: 'Based on clauses and annexes' },
    medical: { egp: null, ar: 'حسب طول التقرير والتخصص', en: 'Based on length and specialty' },
    financial: { egp: null, ar: 'بعد مراجعة الجداول والإيضاحات', en: 'After checking tables and notes' }
  } as Record<string,{egp:number|null, ar:string, en:string}>,
};
export function whatsapp(lang: Lang, service?: string) {
  const message = lang==='ar'
    ? (service ? 'مرحباً، أرغب في طلب خدمة: ' + service + '. ما التكلفة وموعد التسليم؟' : 'مرحباً، أريد معرفة تكلفة ترجمة مستند وموعد التسليم.')
    : (service ? 'Hello, I need ' + service + '. Could you confirm the price and turnaround?' : 'Hello, could you quote for a document translation and confirm the turnaround?');
  return 'https://wa.me/' + international.slice(1) + '?text=' + encodeURIComponent(message);
}
export function path(lang: Lang, page='') {
  return (lang==='en'?'/en/':'/') + (page ? page + '/' : '');
}
export const copy = (lang:Lang) => (ar:string,en:string) => lang==='ar' ? ar : en;
export const homeFAQs = {
  ar: [
    {q:'هل تقبل السفارة الترجمة المختومة من المكتب؟',a:'تقبل معظم السفارات ترجمتنا بمعظم اللغات. تختلف المتطلبات حسب السفارة واللغة ونوع التأشيرة. أرسل تعليمات سفارتك قبل الطلب لنراجع معك أي شرط يخص المترجم أو التصديقات الإضافية.'},
    {q:'هل يمكنني طلب الترجمة من أي محافظة أو من خارج مصر؟',a:'نعم. ارفع نسخة واضحة عبر نموذج التسعير أو تواصل معنا على واتساب. نتفق معك على طريقة الاستلام المناسبة، سواء بملف PDF أو بالشحن أو من المكتب.'},
    {q:'كيف أعرف السعر وموعد التسليم؟',a:'نراجع عدد الصفحات واللغة المطلوبة ووضوح النص والأختام ثم نرسل لك عرضًا قبل البدء. نترجم أغلب الوثائق الرسمية خلال 24 ساعة من تأكيد الطلب. إذا اخترت الشحن، نحدّد معك موعد وصول النسخة الورقية.'},
    {q:'كيف أضمن تطابق الأسماء مع جواز السفر؟',a:'اكتب الاسم بالحروف اللاتينية كما ورد في جواز السفر لكل صاحب مستند. لا ترسل صورة جواز السفر بالكامل إذا كانت تهجئة الاسم تكفي.'},
    {q:'ما طرق الدفع المتاحة؟',a:'يمكنك الدفع بالتحويل البنكي أو إنستا باي أو المحافظ الإلكترونية أو نقدًا في المكتب. اتفق معنا على الطريقة المناسبة قبل الدفع.'}
  ],
  en: [
    {q:'Will an embassy accept a translation stamped by your office?',a:'Most embassies accept our translations in most languages. Requirements vary by embassy, language and visa category. Send us the instructions before you order so we can check whether you need a specific translator or extra legalisation.'},
    {q:'Can I order online from anywhere in Egypt or from abroad?',a:'Yes. Upload a clear copy through the quote form or use WhatsApp. We can arrange PDF delivery, shipping or office pickup.'},
    {q:'How do I confirm the price and delivery date?',a:'We check the page count, language pair, legibility and stamps before quoting. We translate most official documents within 24 hours of order confirmation. If you need a printed copy shipped, we’ll also confirm when it should arrive.'},
    {q:'How can I match passport spellings?',a:'Type each person’s name exactly as it appears in their passport. Avoid sending a full passport image when only the spelling is needed.'},
    {q:'Which payment methods are available?',a:'We accept bank transfers, InstaPay, mobile wallets and cash at the office. Agree on the method with us before paying.'}
  ]
};
