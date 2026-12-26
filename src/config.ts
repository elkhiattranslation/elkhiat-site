import {pricing} from './marketing.mjs';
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
  pricing: pricing as Record<string,{egp:number|null, ar:string, en:string}>,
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
export {homeFAQs} from './marketing.mjs';
