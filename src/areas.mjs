// Service areas are not office addresses. Keep each link tied to a task.
export const areas = {
 'damietta-delivery': {
  ar: {
   label:'الاستلام في دمياط', title:'استلام الترجمة المعتمدة وتوصيلها في محافظة دمياط | الخياط',
   heading:'كيف تستلم ترجمتك في محافظة دمياط؟',
   description:'اختر بين الاستلام من كفر سعد والتوصيل داخل دمياط ونسخة PDF. اعرف متى ترسل موقعك وكيف تحسب وقت التجهيز قبل موعد السفارة أو الجامعة.',
   intro:'مقرنا الوحيد في كفر سعد، ونوصّل الترجمة إلى جميع محافظات مصر. أخبرنا بمدينتك والموعد المطلوب لنحدّد رسوم التوصيل ووقت الوصول. ويمكنك أيضًا طلب نسخة PDF جاهزة للطباعة.',
   rows:[
    ['لو جاي من كفر سعد أو ميت أبو غالب','للاستلام بنفسك، توجّه بعد تأكيد الجاهزية إلى شارع الجيش بكفر سعد، بجوار صيدلية الأمانة، أعلى مطعم ابن البلد. نعمل من السبت إلى الخميس من 9 صباحًا إلى 8 مساءً.','#contact','الخريطة ومواعيد المكتب'],
    ['مدينة دمياط ورأس البر وعزبة البرج','إذا كان لديك موعد سفارة، اذكر موعد السفر إلى السفارة أيضًا. حدّد عدد النسخ الورقية المطلوبة، واترك وقتًا لوصولها قبل مغادرتك.','services/embassy','تجهيز أوراق السفر'],
    ['فارسكور والروضة والزرقا والسرو','للتوصيل إلى قرية أو عزبة، اكتب اسم المركز مع القرية وأقرب علامة معروفة. يكفي ذلك للاستفسار المبدئي. اتفق معنا على نقطة التسليم قبل إرسال عنوانك التفصيلي.','quote','اطلب السعر وحدّد منطقتك'],
    ['كفر البطيخ ودمياط الجديدة','للتوصيل إلى مصنع أو جامعة، حدّد البوابة وساعات الاستلام واسم مستلم الظرف. ويمكنك طلب نسخة PDF لإرفاقها بملف التقديم الإلكتروني.','new-damietta','ملفات الجامعة والمنطقة الصناعية']
   ],
   faq:[{q:'هل يشمل سعر الترجمة رسوم التوصيل؟',a:'نوضّح رسوم التوصيل إلى منطقتك بشكل منفصل عن تكلفة الترجمة، ونؤكّد لك موعد الوصول قبل بدء العمل.'},{q:'كيف أطلب الترجمة من مكاني؟',a:'ابدأ بصورة واضحة للتسعير. يمكنك اختيار التوصيل أو استلام نسخة PDF من مكانك. لمطابقة الأصل أو إرفاقه، نسّق معنا موعدًا قبل الحضور.'}]
  },
  en: {
   label:'Delivery in Damietta',title:'Translation Pickup and Delivery in Damietta | Elkhiat',
   heading:'How to receive your translation in Damietta Governorate',
   description:'Plan pickup in Kafr Saad, ask about delivery to your town or village in Damietta, or request a printable PDF. Check timing before an appointment.',
   intro:'Our only office is in Kafr Saad. We deliver throughout Egypt. Tell us your town and deadline so we can confirm delivery costs and timing. You can also request a printable PDF.',
   rows:[
    ['Coming from Kafr Saad or Mit Abu Ghaleb','Wait for confirmation that your papers are ready. Find us on El Geish Street in Kafr Saad above Ibn El Balad Restaurant, next to Al Amana Pharmacy. We open Saturday to Thursday, 9 am to 8 pm.','#contact','Office map and hours'],
    ['Damietta city, Ras El Bar and Ezbet El Borg','For an embassy appointment, tell us when you plan to leave town and how many paper copies you need. Allow time for delivery before your trip.','services/embassy','Prepare visa documents'],
    ['Faraskour, El Rawda, El Zarqa and El Serw','For a village or hamlet, give the district, village and a nearby landmark first. Agree on a handover point before sharing your full address.','quote','Request a quote for your area'],
    ['Kafr El Battikh and New Damietta','For a factory or campus, specify the gate, receiving hours and the person collecting the envelope. You can also request a PDF for an online application.','new-damietta','University and industrial zone documents']
   ],
   faq:[{q:'Is delivery included in the translation price?',a:'We list the delivery fee for your area separately from the translation price and confirm arrival time before work starts.'},{q:'How can I order remotely?',a:'Start with a clear scan for a quote. Choose delivery or a PDF to receive your translation remotely. To have the original checked or attached, arrange a time with us before visiting.'}]
  }
 },
 'new-damietta': {
  ar: {
   label:'دمياط الجديدة',title:'ترجمة معتمدة في دمياط الجديدة للطلاب والشركات | الخياط',
   heading:'ترجمة معتمدة لطلاب وشركات دمياط الجديدة',
   description:'جهّز كشف درجات جامعة دمياط أو ملف تصدير من المنطقة الصناعية بدمياط الجديدة. اطلب التسعير عن بُعد واتفق على التوصيل أو الاستلام من كفر سعد.',
   intro:'يترجم مكتب الخياط شهادات جامعة دمياط ومستندات تصدير الأثاث لعملاء دمياط الجديدة. اطلب التسعير عن بُعد واختر التوصيل إلى عنوانك، أو الاستلام من مقرنا الوحيد في كفر سعد، أو ملف PDF جاهزًا للطباعة.',
   rows:[
    ['لخريجي جامعة دمياط','لو موعد التقديم قريب، اكتب آخر وقت تقدر تستلم فيه. صوّر ظهر كشف الدرجات إذا كان يحمل مفتاح التقديرات. أرفق اسم البرنامج بالإنجليزية كما يظهر في طلب الالتحاق حتى نراجع اختلاف التسمية مع الشهادة.','services/academic','ترجمة الشهادة وكشف الدرجات'],
    ['للمصانع في المنطقة الصناعية','عند ترجمة فاتورة وقائمة تعبئة لشحنة أثاث، أرسل النسختين النهائيتين معًا. حدّد أكواد الموديلات التي يجب إبقاؤها كما هي، ووضّح هل الكمية بالقطعة أم بالطقم.','services/financial','ترجمة مستندات التصدير'],
    ['إذا كان العقد له ملاحق','طابق رقم عرض السعر وتاريخه مع النسخة المذكورة في العقد. علّم الملاحق المطلوبة واذكر أي تعديل موقّع حتى يشمل عرض الترجمة النسخة الصحيحة.','services/legal','ترجمة العقود والملاحق'],
    ['قبل تحديد موعد الاستلام','اذكر الحي أو بوابة المنطقة الصناعية والموعد المتاح للاستلام. نحدّد لك رسوم التوصيل وموعد الوصول قبل البدء.','damietta-delivery','اختر طريقة الاستلام']
   ],
   faq:[{q:'هل يوجد فرع للخياط في دمياط الجديدة؟',a:'مقرنا الوحيد في كفر سعد. نخدم عملاء دمياط الجديدة بالتسعير عن بُعد والتوصيل إلى العنوان أو إرسال نسخة PDF جاهزة للطباعة.'},{q:'كيف أجهّز الأصل والترجمة في ملف واحد لبوابة الجامعة؟',a:'أرسل تعليمات البوابة بخصوص الحجم وترتيب الأصل والترجمة، بعد إخفاء بيانات الدخول. أخبرنا إن كنت تحتاج أيضًا إلى نسخة ورقية مختومة.'}]
  },
  en: {
   label:'New Damietta',title:'Certified Translation in New Damietta | Elkhiat',
   heading:'University and industrial documents for New Damietta clients',
   description:'Prepare a Damietta University transcript or export papers from New Damietta’s industrial zone. Request a quote online and arrange pickup or delivery.',
   intro:'Elkhiat translates Damietta University certificates and furniture export documents for New Damietta clients. Request a quote online and choose delivery, pickup from our only office in Kafr Saad, or a printable PDF.',
   rows:[
    ['Damietta University graduates','Tell us the latest time you can receive your translation before the application deadline. Scan the back of your transcript if it carries the grading key. Include the English programme name from your application so we can check it against your degree.','services/academic','Degree and transcript translation'],
    ['Factories in the industrial zone','For a furniture shipment, send the final invoice and packing list together. Flag model codes that must stay unchanged and specify whether quantities refer to pieces or sets.','services/financial','Export document translation'],
    ['Contracts with annexes','Check the date and reference of the quotation cited in the contract. Mark the required annexes and any signed amendments so the estimate covers the right version.','services/legal','Contracts and annexes'],
    ['Planning handover','Give the district or industrial zone gate and receiving hours. We confirm the delivery fee and arrival time before work starts.','damietta-delivery','Choose how to receive your translation']
   ],
   faq:[{q:'Does Elkhiat have a New Damietta branch?',a:'Our only office is in Kafr Saad. We serve New Damietta with remote quotes, delivery to your address and printable PDFs.'},{q:'How do I prepare a single file for the university portal?',a:'Share the file size limit and required order of the original and translation. Hide login details and tell us whether you also need a stamped hard copy.'}]
  }
 }
};
