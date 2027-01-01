// Public delivery destinations, never storefronts. Only these IDs can prefill a quote.
export const towns = [
  {
    id: 'damietta', to: 'services/financial',
    ar: { name: 'مدينة دمياط', link: 'أوراق التصدير', tip: 'لشحنة أثاث، أرسل الفاتورة وقائمة التعبئة معًا. حدّد عدد النسخ المطلوبة للمصدّر وشركة الشحن، واذكر موعد تسليم الملف قبل خروج الشحنة.' },
    en: { name: 'Damietta city', link: 'Export documents', tip: 'For a furniture shipment, send the invoice and packing list together. Tell us how many copies the exporter and carrier need and when the paperwork is due.' }
  },
  {
    id: 'new-damietta', to: 'new-damietta',
    ar: { name: 'دمياط الجديدة', link: 'ملفات جامعة دمياط والمصانع', tip: 'اذكر الحي أو بوابة الجامعة أو المصنع وساعات استلام المراسلات. للتقديم على موقع الجامعة، اطلب ملفًا يضم الشهادة والترجمة بالترتيب المطلوب.' },
    en: { name: 'New Damietta', link: 'University and factory paperwork', tip: 'Specify the district, campus or factory gate and receiving hours. For a university portal, tell us the order of the certificate and translation in the file.' }
  },
  {
    id: 'kafr-saad', to: '#pickup',
    ar: { name: 'كفر سعد', link: 'صورة المدخل والاتجاهات', tip: 'مكتب الخياط في شارع الجيش، بجوار صيدلية الأمانة، أعلى مطعم ابن البلد. للاستلام من المكتب، أكّد عدد النسخ وموعد الجاهزية قبل التحرك.' },
    en: { name: 'Kafr Saad', link: 'Entrance photo and directions', tip: 'Find us on El Geish Street, above Ibn El Balad Restaurant, next to Al Amana Pharmacy. Confirm the number of copies and pickup time before leaving.' }
  },
  {
    id: 'kafr-el-battikh', to: 'services/legal',
    ar: { name: 'كفر البطيخ', link: 'ترجمة العقود وملاحقها', tip: 'لتسليم عقد في مقر شركة، حدّد مواعيد استقبال المراسلات. راجع ترقيم الملاحق وصفحة التوقيعات، واذكر عدد النسخ المطلوبة لكل طرف.' },
    en: { name: 'Kafr El Battikh', link: 'Contracts and annexes', tip: 'For delivery to a company, specify reception hours. Check the annex numbers and signature page, then list the copies each party needs.' }
  },
  {
    id: 'faraskour', to: 'services/embassy',
    ar: { name: 'فارسكور', link: 'ترجمة أوراق السفر', tip: 'لطلب ترجمة معتمدة في فارسكور، اذكر المدينة أو اسم القرية التابعة للمركز. لملف سفر عائلي، اجمع شهادات كل مسافر على حدة وحدّد عدد النسخ وموعد مغادرتك للسفارة.' },
    en: { name: 'Faraskour', link: 'Travel paperwork', tip: 'Tell us whether delivery is to Faraskour city or a village in the district. For a family visa, group each traveller’s certificates and specify copy counts and your departure time.' }
  },
  {
    id: 'el-zarqa', to: 'services/academic',
    ar: { name: 'الزرقا', link: 'ترجمة الشهادات وكشوف الدرجات', tip: 'اكتب «الزرقا، محافظة دمياط» مع اسم القرية عند التوصيل خارج المدينة. للتقديم الدراسي، حدّد موعد رفع ملف الترجمة وموعد تسليم النسخة الورقية كلًّا على حدة.' },
    en: { name: 'El Zarqa', link: 'Certificates and transcripts', tip: 'Use “El Zarqa, Damietta Governorate” and add your village for delivery outside town. For academic documents, give separate deadlines for the upload and paper copy.' }
  },
  {
    id: 'ras-el-bar', to: 'services/embassy',
    ar: { name: 'رأس البر', link: 'ملف السفارة والتأشيرة', tip: 'للتوصيل إلى محل إقامة مؤقت، حدّد رقم الشارع ويوم المغادرة. لو هتتحرك للسفارة من رأس البر، اذكر آخر موعد يناسبك لوصول النسخ المختومة قبل السفر.' },
    en: { name: 'Ras El Bar', link: 'Visa and embassy documents', tip: 'For a temporary stay, give the street number and checkout date. If travelling from Ras El Bar to an embassy, tell us when you need the stamped copies before departure.' }
  },
  {
    id: 'ezbet-el-borg', to: 'services/legal',
    ar: { name: 'عزبة البرج', link: 'ترجمة عقود العمل', tip: 'حدّد عزبة البرج بمحافظة دمياط ونقطة التسليم على نفس جانب النيل. لعقد عمل بحري، أرسل صفحات العقد والملاحق مع كتابة اسم السفينة كما في أوراق العمل.' },
    en: { name: 'Ezbet El Borg', link: 'Employment contracts', tip: 'Specify Ezbet El Borg in Damietta and a meeting point on your side of the Nile. For a maritime employment contract, include the annexes and the vessel name as written in the papers.' }
  },
  {
    id: 'el-serw', to: 'services/medical',
    ar: { name: 'السرو', link: 'ترجمة التقارير الطبية', tip: 'اذكر «السرو، دمياط» وموعد احتياجك للترجمة. لو التقرير مرفق به تحاليل، رتّب الصفحات بالتاريخ وأظهر وحدات القياس والملاحظات أسفل كل صفحة.' },
    en: { name: 'El Serw', link: 'Medical reports', tip: 'Specify El Serw in Damietta and your deadline. For medical reports with lab results, arrange pages by date and keep units and footnotes visible.' }
  },
  {
    id: 'el-rawda', to: 'services/academic',
    ar: { name: 'الروضة', link: 'ترجمة ملف الدراسة', tip: 'للتوصيل إلى الروضة بمركز فارسكور، اذكر اسم المركز مع المدينة. عند ترجمة شهادة وكشف درجات، راجع الأختام على ظهر كل ورقة وحدّد عدد النسخ لكل مستند.' },
    en: { name: 'El Rawda', link: 'Study applications', tip: 'Specify El Rawda in Faraskour district. For a degree and transcript, check the back of each page for stamps and indicate the copies needed for each document.' }
  },
  {
    id: 'mit-abu-ghaleb', to: '#pickup',
    ar: { name: 'ميت أبو غالب', link: 'الاستلام من كفر سعد', tip: 'يمكنك استلام النسخة الورقية في ميت أبو غالب أو من مقر كفر سعد. لو شخص آخر هيستلم عنك، نسّق مع المكتب مسبقًا واحتفظ برقم الطلب للمتابعة.' },
    en: { name: 'Mit Abu Ghaleb', link: 'Kafr Saad pickup', tip: 'Arrange delivery to Mit Abu Ghaleb or collect in Kafr Saad. If someone else will collect for you, agree the handover with us in advance and keep your order reference.' }
  }
];
