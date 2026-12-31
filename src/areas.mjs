// Service areas are not office addresses. Keep each link tied to a task.
export const areas = {
 'damietta-delivery': {
  ar: {
   label:'الاستلام في دمياط', title:'استلام الترجمة المعتمدة وتوصيلها في محافظة دمياط | الخياط',
   heading:'كيف تستلم ترجمتك في محافظة دمياط؟',
   description:'اختر بين الاستلام من كفر سعد والتوصيل داخل دمياط ونسخة PDF. اعرف متى ترسل موقعك وكيف تحسب وقت التجهيز قبل موعد السفارة أو الجامعة.',
   intro:'مقرنا الوحيد في كفر سعد، ونوصّل الترجمة إلى جميع محافظات مصر. أخبرنا بمدينتك والموعد المطلوب لنحدّد رسوم التوصيل ووقت الوصول. ولو الجهة تقبل نسخة إلكترونية، يمكنك طلب PDF قابل للطباعة.',
   rows:[
    ['لو جاي من كفر سعد أو ميت أبو غالب','للاستلام بنفسك، توجّه بعد تأكيد الجاهزية إلى شارع الجيش بكفر سعد، بجوار صيدلية الأمانة، أعلى مطعم ابن البلد. نعمل من السبت إلى الخميس من 9 صباحًا إلى 8 مساءً.','#contact','الخريطة ومواعيد المكتب'],
    ['مدينة دمياط ورأس البر وعزبة البرج','إذا كان لديك موعد سفارة، اذكر موعد السفر إلى السفارة أيضًا. حدّد عدد النسخ الورقية المطلوبة، واترك وقتًا لوصولها قبل مغادرتك.','services/embassy','تجهيز أوراق السفر'],
    ['فارسكور والروضة والزرقا والسرو','للتوصيل إلى قرية أو عزبة، اكتب اسم المركز مع القرية وأقرب علامة معروفة. يكفي ذلك للاستفسار المبدئي. اتفق معنا على نقطة التسليم قبل إرسال عنوانك التفصيلي.','quote','اطلب السعر وحدّد منطقتك'],
    ['كفر البطيخ ودمياط الجديدة','إذا كان التسليم في مصنع أو جامعة، اسأل عن ساعات الاستلام ومن يتسلم الظرف. قد تكفي نسخة إلكترونية للتقديم الأولي إذا وافقت الجهة.','new-damietta','ملفات الجامعة والمنطقة الصناعية']
   ],
   faq:[{q:'هل يشمل سعر الترجمة رسوم التوصيل؟',a:'نحدّد رسوم التوصيل إن وجدت حسب المنطقة ونؤكدها قبل العمل. أخبرنا إن كنت تفضّل استلام النسخة بنفسك لمقارنة التكلفة والموعد.'},{q:'هل أحتاج إلى زيارة المكتب مرتين؟',a:'ابدأ بصورة واضحة للتسعير. إذا اشترطت الجهة الاطلاع على الأصل أو إرفاقه، نسّق معنا تقديمه قبل تحديد طريقة الاستلام.'}]
  },
  en: {
   label:'Delivery in Damietta',title:'Translation Pickup and Delivery in Damietta | Elkhiat',
   heading:'How to receive your translation in Damietta Governorate',
   description:'Plan pickup in Kafr Saad, ask about delivery to your town or village in Damietta, or request a PDF if accepted. Check timing before an appointment.',
   intro:'Our only office is in Kafr Saad. We deliver throughout Egypt. Tell us your town and deadline so we can confirm delivery costs and timing. Ask for a printable PDF if your recipient accepts it.',
   rows:[
    ['Coming from Kafr Saad or Mit Abu Ghaleb','Wait for confirmation that your papers are ready. Find us on El Geish Street in Kafr Saad above Ibn El Balad Restaurant, next to Al Amana Pharmacy. We open Saturday to Thursday, 9 am to 8 pm.','#contact','Office map and hours'],
    ['Damietta city, Ras El Bar and Ezbet El Borg','For an embassy appointment, tell us when you plan to leave town and how many paper copies you need. Allow time for delivery before your trip.','services/embassy','Prepare visa documents'],
    ['Faraskour, El Rawda, El Zarqa and El Serw','For a village or hamlet, give the district, village and a nearby landmark first. Agree on a handover point before sharing your full address.','quote','Request a quote for your area'],
    ['Kafr El Battikh and New Damietta','For a factory or campus, check receiving hours and who can accept the envelope. Ask if a digital copy will do for the initial application.','new-damietta','University and industrial zone documents']
   ],
   faq:[{q:'Is delivery included in the translation price?',a:'We confirm any delivery fee for your location before starting. Ask for a pickup time as well to compare the two options.'},{q:'Do I need two office visits?',a:'Start with a clear scan for a quote. If the recipient requires the original to be checked or attached, arrange that with us before deciding on collection.'}]
  }
 },
 'new-damietta': {
  ar: {
   label:'دمياط الجديدة',title:'ترجمة معتمدة في دمياط الجديدة للطلاب والشركات | الخياط',
   heading:'ترجمة معتمدة لطلاب وشركات دمياط الجديدة',
   description:'جهّز كشف درجات جامعة دمياط أو ملف تصدير من المنطقة الصناعية بدمياط الجديدة. اطلب التسعير عن بُعد واتفق على التوصيل أو الاستلام من كفر سعد.',
   intro:'ابدأ التسعير من دمياط الجديدة من غير مشوار. مقرنا الوحيد في كفر سعد. اختر التوصيل إلى عنوانك، أو الاستلام من المكتب، أو ملف PDF قابلًا للطباعة إذا قبلته الجهة.',
   rows:[
    ['لخريجي جامعة دمياط','لو موعد التقديم قريب، اكتب آخر وقت تقدر تستلم فيه. صوّر ظهر كشف الدرجات إذا كان يحمل مفتاح التقديرات. أرفق اسم البرنامج بالإنجليزية كما يظهر في طلب الالتحاق حتى نراجع اختلاف التسمية مع الشهادة.','services/academic','ترجمة الشهادة وكشف الدرجات'],
    ['للمصانع في المنطقة الصناعية','عند ترجمة فاتورة وقائمة تعبئة لشحنة أثاث، أرسل النسختين النهائيتين معًا. حدّد أكواد الموديلات التي يجب إبقاؤها كما هي، ووضّح هل الكمية بالقطعة أم بالطقم.','services/financial','ترجمة مستندات التصدير'],
    ['إذا كان العقد له ملاحق','طابق رقم عرض السعر وتاريخه مع النسخة المذكورة في العقد. علّم الملاحق المطلوبة واذكر أي تعديل موقّع حتى يشمل عرض الترجمة النسخة الصحيحة.','services/legal','ترجمة العقود والملاحق'],
    ['قبل تحديد موعد الاستلام','اذكر الحي أو بوابة المنطقة الصناعية والموعد المتاح للاستلام. نؤكد إمكانية التوصيل والرسوم معك قبل البدء.','damietta-delivery','قارن طرق الاستلام']
   ],
   faq:[{q:'هل يوجد فرع للخياط في دمياط الجديدة؟',a:'لا، المكتب في كفر سعد فقط. يمكنك إرسال الملفات للتسعير عن بُعد والاتفاق على طريقة الاستلام المناسبة.'},{q:'ماذا أرسل إذا كانت بوابة الجامعة تطلب ملفًا واحدًا؟',a:'أرسل تعليمات البوابة بخصوص الحجم وترتيب الأصل والترجمة، بعد إخفاء بيانات الدخول. أخبرنا إن كنت تحتاج أيضًا إلى نسخة ورقية مختومة.'}]
  },
  en: {
   label:'New Damietta',title:'Certified Translation in New Damietta | Elkhiat',
   heading:'University and industrial documents for New Damietta clients',
   description:'Prepare a Damietta University transcript or export papers from New Damietta’s industrial zone. Request a quote online and arrange pickup or delivery.',
   intro:'Request a quote from New Damietta without travelling. Our only office is in Kafr Saad. Choose delivery, office pickup or a printable PDF if your recipient accepts it.',
   rows:[
    ['Damietta University graduates','Tell us the latest time you can receive your translation before the application deadline. Scan the back of your transcript if it carries the grading key. Include the English programme name from your application so we can check it against your degree.','services/academic','Degree and transcript translation'],
    ['Factories in the industrial zone','For a furniture shipment, send the final invoice and packing list together. Flag model codes that must stay unchanged and specify whether quantities refer to pieces or sets.','services/financial','Export document translation'],
    ['Contracts with annexes','Check the date and reference of the quotation cited in the contract. Mark the required annexes and any signed amendments so the estimate covers the right version.','services/legal','Contracts and annexes'],
    ['Planning handover','Give the district or industrial zone gate and receiving hours. We will confirm delivery availability and any fees before starting.','damietta-delivery','Compare collection options']
   ],
   faq:[{q:'Does Elkhiat have a New Damietta branch?',a:'No. Our office is in Kafr Saad only. Send your files remotely for a quote and agree on collection or delivery with us.'},{q:'What if the university portal allows one file?',a:'Share the file size limit and required order of the original and translation. Hide login details and tell us whether you also need a stamped hard copy.'}]
  }
 }
};
