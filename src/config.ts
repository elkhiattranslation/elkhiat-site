import {pricing} from './marketing.mjs';
export type Lang = 'ar' | 'en';
// The footer's display order is independent of the Google Business Profile number.
const lines = [
  '01200014211', '01211101499', '01203999044',
  '01010058050', '01093367089', '01101167089'
].map(phone => {
  const international = '+20' + phone.slice(1);
  return { phone, international, tel: 'tel:' + international };
});
const primary = lines.find(line => line.phone === '01010058050')!;
const chat = primary;
export const SITE = {
  name: { ar: 'الخياط للترجمة المعتمدة', en: 'Elkhiat Certified Translation' },
  url: 'https://elkhiattranslation.com',
  ...primary, lines, chat,
  email: 'elkhiattranslation@gmail.com',
  street: { ar:'شارع الجيش، بجوار صيدلية الأمانة، أعلى مطعم ابن البلد', en:'El Geish Street, next to Al Amana Pharmacy, above Ibn El Balad Restaurant' },
  city: { ar:'مدينة كفر سعد', en:'Kafr Saad' },
  region: { ar:'دمياط', en:'Damietta' },
  postalCode: '34621',
  priceMin: 150,
  priceMax: 350,
  priceCurrency: 'EGP',
  priceRange: '150-350 EGP',
  maps: 'https://maps.app.goo.gl/drFTwguk5m9Fayob9',
  mapFeatureId: '0x14f9e1a6521c9017:0x2f3245222a01171d',
  latitude: 31.3551628, longitude: 31.6868686,
  social: ['https://www.facebook.com/Translation.Eg/', 'https://www.instagram.com/elkhiattranslation', 'https://x.com/elkhiat_tl'],
  registration: '', taxId: '',
  // Only published Google reviews approved for reuse. One per audience, with a direct review link.
  reviews: [] as {audience: 'travel'|'study'|'trade', body: string, lang: Lang, url: string}[],
  // Confirmed starting prices in EGP. Leave an amount or turnaround empty until agreed.
  pricing: pricing as Record<string,{egp:number|null, ar:string, en:string}>,
};
// Keep the Maps share embed intact, including both locale markers and the listing ID.
export function officeMap(lang: Lang) {
  const locale = `!1s${lang}!2seg`;
  return 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d852.875'
    + `!2d${SITE.longitude}!3d${SITE.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2`
    + `!1s${encodeURIComponent(SITE.mapFeatureId)}!2z2KfZhNiu2YrYp9i3INmE2YTYqtix2KzZhdipINin2YTZhdi52KrZhdiv2Kk`
    + `!5e0!3m2${locale}!4v1700000000000!5m2${locale}`;
}
export function whatsapp(lang: Lang, service?: string) {
  const message = lang==='ar'
    ? (service ? 'مرحباً، أرغب في طلب خدمة: ' + service + '. ما التكلفة وموعد التسليم؟' : 'مرحباً، أريد معرفة تكلفة ترجمة مستند وموعد التسليم.')
    : (service ? 'Hello, I need ' + service + '. Could you confirm the price and turnaround?' : 'Hello, could you quote for a document translation and confirm the turnaround?');
  return 'https://wa.me/' + chat.international.slice(1) + '?text=' + encodeURIComponent(message);
}
export function path(lang: Lang, page='') {
  return (lang==='en'?'/en/':'/') + (page ? page + '/' : '');
}
export const copy = (lang:Lang) => (ar:string,en:string) => lang==='ar' ? ar : en;
export {homeFAQs} from './marketing.mjs';
