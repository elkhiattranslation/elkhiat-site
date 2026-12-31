import {areas} from './areas.mjs';
// محتوى موقع الخياط | العربية والإنجليزية
// عدّل النصوص بين علامتي الاقتباس فقط. احتفظ بالمفاتيح وترتيب الروابط.
// ابحث عن اسم القسم للتعديل. يبدأ كل زوج بالعربية ثم الإنجليزية.
// Home الرئيسية • Actions الأزرار • Evidence أمثلة المراجعة • Pricing الأسعار
// Inner الصفحات الداخلية • Footer التواصل • homeFAQs الأسئلة • services الخدمات
// guide دليل التصديقات • info اللغات والتسعير والخصوصية • languages قائمة اللغات
export const delivery = {
  ar: 'استلم الترجمة من مكتبنا في كفر سعد، أو اطلب توصيلها إلى أي محافظة في مصر، أو اختر ملف PDF قابلًا للطباعة إذا قبلته الجهة المستلمة. نؤكد معك رسوم التوصيل وموعد الوصول قبل البدء.',
  en: 'Collect your translation in Kafr Saad, request delivery anywhere in Egypt or choose a printable PDF if your recipient accepts it. We confirm delivery costs and timing before we start.'
};
export const estimate = {
  ar: 'نجهّز ترجمتك خلال 24 ساعة في أيام العمل الرسمية. وقت التوصيل يُحسب بشكل منفصل.',
  en: 'We prepare your translation within 24 hours on working days. Allow extra time for delivery.'
};
export const marketing = {
  Home: {
    title: {
      ar: "مكتب ترجمة معتمد في دمياط للسفارات والشركات | الخياط",
      en: "Certified Translation in Damietta, Egypt | Elkhiat",
    },
    description: {
      ar: "ترجمة معتمدة في دمياط للسفارات والجامعات والشركات. تجهيز خلال 24 ساعة في أيام العمل الرسمية. استلام من كفر سعد أو توصيل لكل مصر أو PDF قابل للطباعة.",
      en: "Certified translation in Damietta for visas and degrees. Ready within 24 hours on working days. Kafr Saad pickup, delivery across Egypt or printable PDF.",
    },
    time: {
      ar: "مكتب ترجمة معتمد",
      en: "Certified translation office",
    },
    timeDetail: {
      ar: "ترجمة معتمدة ومختومة للسفارات والجهات الرسمية",
      en: "Certified and stamped translations for embassies and official bodies",
    },
    acceptance: {
      ar: "تجهيز الترجمة خلال 24 ساعة",
      en: "Translation within 24 hours",
    },
    acceptanceDetail: {
      ar: "في أيام العمل الرسمية",
      en: "On working days",
    },
    review: {
      ar: "أعلى جودة",
      en: "Top quality",
    },
    reviewDetail: {
      ar: "بأفضل سعر",
      en: "At the best price",
    },
    privacy: {
      ar: "مكتب ترجمة معتمد",
      en: "Certified translation office",
    },
    privacyDetail: {
      ar: "في كفر سعد، دمياط",
      en: "In Kafr Saad, Damietta",
    },
    coverage: {
      ar: "نخدم محافظة دمياط",
      en: "Serving Damietta Governorate",
    },
    heading: {
      ar: "ترجمة معتمدة في دمياط",
      en: "Certified translation in Damietta",
    },
    audience: {
      ar: "للسفارات والشركات",
      en: "for visas and business",
    },
    intro: {
      ar: "من مكتبنا في كفر سعد نخدم دمياط ودمياط الجديدة. أخبرنا بنوع المستند واللغة لتعرف التكلفة. استلم من المكتب، أو بالتوصيل لأي محافظة في مصر، أو بصيغة PDF إذا قبلتها الجهة.",
      en: "Our Kafr Saad office serves Damietta and New Damietta. Tell us the document type and language for a quote. Choose pickup, delivery across Egypt or a printable PDF if accepted.",
    },
    assurance: {
      ar: "يمكنك الاستفسار من غير إرسال مستنداتك.",
      en: "You can ask a question without sharing any files.",
    },
    why: {
      ar: "لماذا تختار الخياط؟",
      en: "Why choose Elkhiat?",
    },
    whatsappFor: {
      ar: "واتساب لخدمة ",
      en: "WhatsApp for ",
    },
  },
  Actions: {
    quote: {
      ar: "اطلب عرض سعر",
      en: "Get a quote",
    },
    whatsapp: {
      ar: "راسلنا على واتساب",
      en: "WhatsApp",
    },
  },
  Evidence: {
    travel: {
      ar: "السفر والتأشيرات",
      en: "Travel and visas",
    },
    travelExample: {
      ar: "عند تجهيز ملف عائلي، نطابق كتابة اسم كل فرد بين شهادة الميلاد والقيد العائلي وجواز السفر.",
      en: "For a family visa file, we compare spellings across birth certificates, family records and passports.",
    },
    study: {
      ar: "الطلاب والباحثون",
      en: "Students and researchers",
    },
    studyExample: {
      ar: "للتقديم على منحة، نراجع أسماء المقررات والدرجات ونحافظ على ترتيب الفصول في كشف الدرجات.",
      en: "For a scholarship application, we check course names and grades and keep terms in their original order.",
    },
    companies: {
      ar: "الشركات والتجارة",
      en: "Business and trade",
    },
    companyExample: {
      ar: "في عقود التصدير، نوحّد اسم الشركة والعملة ووحدات القياس بين العقد والفاتورة وملاحق الشحن.",
      en: "For export contracts, we keep the company name, currency and units consistent across invoices and shipping documents.",
    },
    experiences: {
      ar: "ما الذي نراجعه في مستنداتك؟",
      en: "What do we check in your documents?",
    },
    experiencesIntro: {
      ar: "أمثلة على تفاصيل نطابقها مع الأصل قبل تسليم الترجمة.",
      en: "Examples of details we check against the original before delivery.",
    },
    source: {
      ar: "المراجعة الأصلية",
      en: "Original review",
    },
    reviews: {
      ar: "اطّلع على التقييمات في خرائط جوجل",
      en: "Read reviews on Google Maps",
    },
  },
  Pricing: {
    certificate: {
      ar: "شهادة ميلاد أو زواج",
      en: "Birth or marriage certificate",
    },
    certificateUnit: {
      ar: "للمستند الواحد",
      en: "per document",
    },
    transcript: {
      ar: "شهادة تخرج أو كشف درجات",
      en: "Diploma or transcript",
    },
    transcriptUnit: {
      ar: "للمستند الواحد (حسب الجداول وعدد الصفحات)",
      en: "per document (based on tables and page count)",
    },
    contract: {
      ar: "عقد أو توكيل",
      en: "Contract or power of attorney",
    },
    contractUnit: {
      ar: "للمستند الواحد (حسب البنود وعدد الصفحات)",
      en: "per document (based on clauses and page count)",
    },
    medical: {
      ar: "تقرير طبي",
      en: "Medical report",
    },
    medicalUnit: {
      ar: "للمستند الواحد (حسب التخصص وعدد الصفحات)",
      en: "per document (based on specialty and page count)",
    },
    financial: {
      ar: "قوائم مالية",
      en: "Financial statements",
    },
    financialUnit: {
      ar: "للمستند الواحد (حسب التنسيق وعدد الصفحات)",
      en: "per document (based on layout and page count)",
    },
    heading: {
      ar: "تكلفة ترجمة المستندات ومدة التجهيز",
      en: "Pricing and turnaround",
    },
    rangeValue: {
      ar: "السعر الاسترشادي للترجمة المعتمدة من 150 إلى 350 جنيهًا مصريًا للمستند الواحد.",
      en: "See the indicative price in Egyptian pounds per document",
    },
    intro: {
      ar: "يُحدّد السعر النهائي بعد مراجعة المستند وفقًا للغة المطلوبة وعدد الصفحات وطبيعة المحتوى ومتطلبات التصديق. مدة التجهيز لا تشمل وقت التوصيل.",
      en: "The final price is confirmed after reviewing the document, depending on the required language, number of pages, content and certification requirements. Allow extra time for delivery.",
    },
    caption: {
      ar: "مؤشرات تسعير الترجمة ومدتها",
      en: "Indicative pricing and delivery",
    },
    document: {
      ar: "المستند",
      en: "Document",
    },
    turnaround: {
      ar: "ما نراجعه قبل التسعير",
      en: "What we check",
    },
    unit: {
      ar: "احتساب السعر",
      en: "Price basis",
    },
    request: {
      ar: "اطلب سعر ترجمة ",
      en: "Get a quote for ",
    },
    afterReview: {
      ar: "بعد المعاينة",
      en: "After review",
    },
    from: {
      ar: "من ",
      en: "From ",
    },
    currency: {
      ar: " ج.م ",
      en: " EGP ",
    },
  },
  Faq: {
    heading: {
      ar: "الأسئلة الشائعة",
      en: "Frequently asked questions",
    },
  },
  Inner: {
    guide: {
      ar: "دليل التوثيق",
      en: "Attestation guide",
    },
    languages: {
      ar: "اللغات",
      en: "Languages",
    },
    quote: {
      ar: "عرض سعر",
      en: "Quote",
    },
    privacy: {
      ar: "الخصوصية",
      en: "Privacy",
    },
    video: {
      ar: "الفيديو التعريفي",
      en: "Intro film",
    },
    transcript: {
      ar: "النص الكامل للفيديو",
      en: "Full transcript",
    },
    backHome: {
      ar: "العودة إلى الرئيسية",
      en: "Back to home",
    },
    home: {
      ar: "الرئيسية",
      en: "Home",
    },
    services: {
      ar: "الخدمات",
      en: "Services",
    },
    breadcrumb: {
      ar: "مسار الصفحة",
      en: "Breadcrumb",
    },
    documents: {
      ar: "المستندات التي نترجمها",
      en: "Documents we translate",
    },
    preparation: {
      ar: "قبل إرسال المستند",
      en: "Before you send your file",
    },
    plan: {
      ar: "جهّز طلب الترجمة",
      en: "Plan your translation",
    },
    guideLink: {
      ar: "دليل التصديقات",
      en: "Attestation guide",
    },
    languagesLink: {
      ar: "اللغات",
      en: "Languages",
    },
    pricing: {
      ar: "الأسعار والمدة",
      en: "Pricing and timing",
    },
    popular: {
      ar: "لغات شائعة حسب وجهة التقديم",
      en: "Popular languages by destination",
    },
    moreLanguages: {
      ar: "هل تحتاج إلى لغة أخرى؟",
      en: "Looking for another language?",
    },
    additionalLanguages: {
      ar: "نستقبل أيضًا طلبات الروسية والصينية واليابانية والكورية والهندية والبرتغالية واليونانية والهولندية والسويدية والبولندية والرومانية والأوكرانية والتشيكية والتايلاندية والماليزية والعبرية والفارسية والأردية والإندونيسية والسواحيلية والفيتنامية وغيرها.",
      en: "We also take requests for Russian, Chinese, Japanese, Korean, Hindi, Portuguese, Greek, Dutch, Swedish, Polish, Romanian, Ukrainian, Czech, Thai, Malay, Hebrew, Persian, Urdu, Indonesian, Swahili, Vietnamese and more.",
    },
    sources: {
      ar: "مراجع رسمية للمراجعة",
      en: "Official references",
    },
    contact: {
      ar: "ملفات الشركات والمشروعات الكبيرة",
      en: "Business and multi-file projects",
    },
    business: {
      ar: "أرسل عدد الصفحات واللغات المطلوبة بالبريد لمناقشة طريقة تسليم الملفات.",
      en: "Email your page count and language pair to arrange a file transfer.",
    },
  },
  Footer: {
    heading: {
      ar: "تواصل مع مكتب الخياط في كفر سعد، دمياط",
      en: "Contact our office in Kafr Saad, Damietta",
    },
    hours(lang, {dayOfWeek, closedDay, opens, closes}) {
      const arabic = {
        Saturday: 'السبت', Sunday: 'الأحد', Monday: 'الإثنين', Tuesday: 'الثلاثاء',
        Wednesday: 'الأربعاء', Thursday: 'الخميس', Friday: 'الجمعة'
      };
      const day = name => lang === 'ar' ? arabic[name] : name;
      const time = value => {
        const [hour, minutes] = value.split(':');
        const period = lang === 'ar' ? ['صباحًا', 'مساءً'] : ['am', 'pm'];
        return (Number(hour) % 12 || 12) + (minutes === '00' ? '' : ':' + minutes)
          + ' ' + period[Number(hour) < 12 ? 0 : 1];
      };
      const first = day(dayOfWeek[0]), last = day(dayOfWeek.at(-1));
      return lang === 'ar'
        ? `${first} إلى ${last}، من ${time(opens)} إلى ${time(closes)} (الإجازة يوم ${day(closedDay)})`
        : `${first} to ${last}, ${time(opens)} to ${time(closes)} (Closed ${day(closedDay)})`;
    },
    business: {
      ar: "لطلبات الشركات والمؤسسات",
      en: "Companies and institutions",
    },
    whatsapp: {
      ar: "نرد على واتساب في مواعيد العمل نفسها",
      en: "We reply on WhatsApp during office hours",
    },
    map: {
      ar: "الاتجاهات إلى المكتب على خرائط جوجل",
      en: "Get directions on Google Maps",
    },
    quick: {
      ar: "الطلب السريع",
      en: "Quick contact",
    },
    quote: {
      ar: "عرض سعر",
      en: "Quote",
    },
    chat: {
      ar: "واتساب",
      en: "WhatsApp",
    },
    call: {
      ar: "اتصل",
      en: "Call",
    },
  },
};

// عوامل المراجعة وأسعار البداية بالجنيه المصري. اترك السعر null إذا لم يُحدد.
export const pricing = {
    certificate: { egp: null, ar: 'الأسماء والأختام', en: 'Names and stamps' },
    transcript: { egp: null, ar: 'عدد المواد والجداول', en: 'Subjects and tables' },
    contract: { egp: null, ar: 'عدد البنود والملاحق', en: 'Clauses and annexes' },
    medical: { egp: null, ar: 'طول التقرير والتخصص', en: 'Report length and specialty' },
    financial: { egp: null, ar: 'الجداول والإيضاحات', en: 'Tables and notes' }
  };

export const homeFAQs = {
  ar: [
    {q:'هل يمكن توصيل الترجمة خارج دمياط؟',a:'نعم. '+delivery.ar},
    {q:'كيف أضمن تطابق الأسماء مع جواز السفر؟',a:'اكتب الاسم بالحروف اللاتينية كما ورد في جواز السفر لكل صاحب مستند. لا ترسل صورة جواز السفر بالكامل إذا كانت تهجئة الاسم تكفي.'},
    {q:'ما طرق الدفع المتاحة؟',a:'يمكنك الدفع بالتحويل البنكي أو إنستا باي أو المحافظ الإلكترونية أو نقدًا في المكتب. اتفق معنا على الطريقة المناسبة قبل الدفع.'}
  ],
  en: [
    {q:'Can you deliver outside Damietta?',a:'Yes. '+delivery.en},
    {q:'How can I match passport spellings?',a:'Type each person’s name exactly as it appears in their passport. Avoid sending a full passport image when only the spelling is needed.'},
    {q:'Which payment methods are available?',a:'We accept bank transfers, InstaPay, mobile wallets and cash at the office. Agree on the method with us before paying.'}
  ]
};


// services
export const services = [
  {
    slug: 'embassy',
    ar: {
      label: 'السفارات والتأشيرات',
      title: 'ترجمة معتمدة للسفارات والتأشيرات في دمياط | الخياط',
      description: 'مكتب ترجمة معتمدة في كفر سعد بدمياط لأوراق السفر والتأشيرات. نراجع أسماء جوازات السفر وشروط السفارة ونحدد موعد تجهيز النسخة المختومة.',
      heading: 'ترجمة معتمدة للسفارات والتأشيرات في دمياط',
      summary: 'شهادات الميلاد والزواج والقيد العائلي وكشوف الحساب لملفات السفر ولمّ الشمل.',
      intro: 'أخبرنا باسم السفارة وموعد التقديم واللغة المطلوبة. نراجع تهجئة الأسماء كما في جواز السفر، ونتحقق معك من متطلبات النسخة المختومة قبل أن تحدد موعد استلامها.',
      examples: [
        'شهادات الميلاد',
        'وثائق الزواج والطلاق',
        'القيد العائلي والفردي',
        'صحيفة الحالة الجنائية',
        'كشوف الحساب البنكية',
      ],
      prep: [
        'اذكر بلد الوجهة ونوع التأشيرة وتاريخ الموعد.',
        'اكتب الأسماء كما تظهر في جوازات السفر، بما فيها الأسماء الوسطى.',
        'صوّر وجهي كل مستند يحمل أختامًا أو ملاحظات على الظهر.',
      ],
      tip: 'إذا كان الطلب عائليًا، راجع طريقة كتابة اسم كل فرد في جميع الشهادات قبل تسليم الملف.',
      faq: [
        {
          q: 'هل تقبل السفارة نسخة إلكترونية من الترجمة؟',
          a: 'راجع قائمة المستندات الخاصة بتأشيرتك. إذا طلبت السفارة نسخة ورقية مختومة، أخبرنا بموعدك ومكان الاستلام لندخل وقت التوصيل في الحساب.',
        },
        {
          q: 'ماذا لو اشترطت السفارة مترجمًا من قائمة محددة؟',
          a: 'نراجع قائمة السفارة للغة المطلوبة قبل قبول طلبك. إذا لم يكن اعتماد مكتبنا مقبولًا، نخبرك بذلك ولا نبدأ الترجمة.',
        },
      ],
    },
    en: {
      label: 'Embassies & visas',
      title: 'Certified Visa Translation in Damietta | Elkhiat',
      description: 'Certified visa translation in Damietta. We check passport spellings and embassy requirements for birth certificates, marriage records and bank statements.',
      heading: 'Certified translation for embassies and visas in Damietta',
      summary: 'Birth and marriage certificates, family records and bank statements for visa applications.',
      intro: 'Tell us the embassy, appointment date and target language. We check names against passport spellings and review any stamped copy requirements with you before confirming when your documents will be ready.',
      examples: [
        'Birth certificates',
        'Marriage and divorce records',
        'Family and individual registry extracts',
        'Police clearance certificates',
        'Bank statements',
      ],
      prep: [
        'Tell us the destination, visa category and appointment date.',
        'Type each name exactly as it appears in the passport, including middle names.',
        'Scan both sides of any document with stamps or notes on the back.',
      ],
      tip: 'For family applications, check that each person’s name is spelled consistently across all certificates before submission.',
      faq: [
        {
          q: 'Will the embassy accept a digital copy?',
          a: 'Check the document list for your visa category. If the embassy requires a stamped paper copy, tell us when and where you need it so we can allow time for delivery.',
        },
        {
          q: 'What if my embassy requires a translator from an approved list?',
          a: 'We check the embassy’s list for your language before accepting your order. If the embassy does not accept our certification, we tell you and do not start the translation.',
        },
      ],
    },
  },
  {
    slug: 'legal',
    ar: {
      label: 'الترجمة القانونية',
      title: 'ترجمة قانونية للعقود والتوكيلات في دمياط | الخياط',
      description: 'ترجمة العقود والتوكيلات والسجلات التجارية في دمياط. نراجع أسماء الأطراف وأرقام البنود والإحالات إلى الملاحق قبل تسليم الترجمة.',
      heading: 'ترجمة العقود والتوكيلات في دمياط',
      summary: 'عقود تأسيس الشركات والتوكيلات والأحكام القضائية والسجلات التجارية والبطاقات الضريبية.',
      intro: 'في عقود توريد الأثاث من دمياط، نطابق أسماء الأطراف وأرقام البنود مع الملاحق، ونراجع وصف المنتجات والكميات ومواعيد التسليم. ونترجم التوكيلات وعقود الأفراد والشركات.',
      examples: [
        'التوكيلات العامة والخاصة',
        'عقود تأسيس الشركات وتعديلاتها',
        'عقود البيع والتوريد',
        'الأحكام القضائية',
        'السجلات التجارية والبطاقات الضريبية',
      ],
      prep: [
        'اختر النسخة النهائية من العقد وأرفق الملاحق المطلوب ترجمتها.',
        'حدّد دولة الاستخدام والجهة التي ستتسلم الترجمة.',
        'زوّدنا بالصيغة المسجّلة لاسم الشركة باللغة المطلوبة إن وجدت.',
      ],
      tip: 'إذا كان للعقد أكثر من تعديل، رتّب الملاحق حسب تاريخها وبيّن البنود التي يشير إليها كل ملحق.',
      faq: [
        {
          q: 'هل يمكن ترجمة ملحق عقد فقط؟',
          a: 'يمكن تسعير الملحق منفصلًا. أرسل البنود والتعريفات التي يحيل إليها للمراجعة، وتحقّق من أن الجهة المستلمة تقبل ترجمة جزئية.',
        },
        {
          q: 'ماذا لو كانت للشركة ترجمة سابقة للعقد؟',
          a: 'أخبرنا بالمصطلحات المعتمدة لدى شركتك وأسماء الأطراف في النسخة السابقة. نراجعها مع النص الحالي حتى تظل الإشارات إلى الأطراف والبنود متسقة.',
        },
      ],
    },
    en: {
      label: 'Legal translation',
      title: 'Legal & Contract Translation in Damietta | Elkhiat',
      description: 'Legal translation in Damietta for contracts, powers of attorney and commercial records. We check party names, clause numbers and references to schedules.',
      heading: 'Legal translation in Damietta',
      summary: 'Company agreements, powers of attorney, court judgments and commercial registry extracts.',
      intro: 'For furniture supply contracts in Damietta, we match party names and clauses to the schedules, then check product descriptions, quantities and delivery dates. We also translate powers of attorney and company agreements.',
      examples: [
        'General and specific powers of attorney',
        'Articles of incorporation and amendments',
        'Sales and supply agreements',
        'Court judgments',
        'Commercial registry extracts and tax cards',
      ],
      prep: [
        'Choose the final contract and include the annexes you need translated.',
        'Identify the destination country and receiving authority.',
        'Provide the registered company name in the target language if available.',
      ],
      tip: 'For an agreement with several amendments, put them in date order and identify the clauses each one refers to.',
      faq: [
        {
          q: 'Can you translate just one annex?',
          a: 'We can quote for an annex separately. Include the clauses and definitions it refers to for context, and check that the recipient accepts a partial translation.',
        },
        {
          q: 'What if our company already has an earlier translation?',
          a: 'Share your preferred terms and the names used in the previous version. We check them against the current document to keep references to parties and clauses consistent.',
        },
      ],
    },
  },
  {
    slug: 'academic',
    ar: {
      label: 'الترجمة الأكاديمية',
      title: 'ترجمة شهادات التخرج وكشوف الدرجات في دمياط | الخياط',
      description: 'ترجمة شهادات جامعة دمياط وكشوف الدرجات للتقديم على الجامعات والمنح. نراجع أسماء المقررات والساعات والتقديرات وتهجئة الاسم وفق جواز السفر.',
      heading: 'ترجمة شهادات التخرج وكشوف الدرجات في دمياط',
      summary: 'شهادات التخرج وكشوف الدرجات والأبحاث وملخصات الرسائل للتقديم على الجامعات والمنح.',
      intro: 'لو كنت من خريجي جامعة دمياط، أرسل شهادة التخرج وكشف الدرجات مع تعليمات الجامعة التي تتقدم إليها. نطابق الاسم مع جواز السفر ونراجع المقررات والساعات والتقديرات فصلًا بفصل.',
      examples: [
        'شهادات التخرج والإفادات الجامعية',
        'كشوف الدرجات والساعات المعتمدة',
        'توصيف المقررات الدراسية',
        'رسائل الماجستير والدكتوراه وملخصاتها',
        'الأبحاث والأوراق العلمية',
      ],
      prep: [
        'أرسل كل صفحات كشف الدرجات، بما فيها مفتاح التقديرات.',
        'اكتب اسمك بالتهجئة المستخدمة في طلب الالتحاق.',
        'اذكر اسم الجامعة والبرنامج وآخر موعد للتقديم.',
      ],
      tip: 'تأكّد من ظهور الحافة الأخيرة للجدول في الصورة حتى تُقرأ درجات كل فصل دراسي والساعات الإجمالية.',
      faq: [
        {
          q: 'هل تحوّلون التقديرات إلى معدل تراكمي بنظام آخر؟',
          a: 'ننقل الدرجات ومقياس التقدير كما وردا في الأصل. إذا طلبت الجامعة معادلة للمعدل، اسألها عن جهة التقييم التي تعتمدها.',
        },
        {
          q: 'هل يمكن طلب ترجمة ملخص الرسالة وحده؟',
          a: 'نعم. حدّد عدد الكلمات المطلوب وأرسل العنوان والكلمات المفتاحية والمصطلحات التي تعتمدها الكلية حتى تتوافق ترجمتها مع الملخص.',
        },
      ],
    },
    en: {
      label: 'Academic translation',
      title: 'Degree & Transcript Translation in Damietta | Elkhiat',
      description: 'Translation of Damietta University degrees and transcripts for admissions and scholarships. We check course names, credits, grades and passport spellings.',
      heading: 'Degree and transcript translation in Damietta',
      summary: 'Degree certificates, transcripts, research papers and thesis abstracts for university applications.',
      intro: 'Graduating from Damietta University? Send your degree certificate and transcript with the receiving university’s instructions. We check your name against your passport spelling and review courses, credits and grades semester by semester.',
      examples: [
        'Degree and enrolment certificates',
        'Transcripts and credit records',
        'Course descriptions',
        'Master’s theses, doctoral dissertations and abstracts',
        'Research papers and journal articles',
      ],
      prep: [
        'Include every transcript page, especially the grading key.',
        'Spell your name as it appears on your application.',
        'Tell us the university, programme and application deadline.',
      ],
      tip: 'Check the far edge of the scanned table. The last column often contains semester grades or total credits.',
      faq: [
        {
          q: 'Will you convert my grades to a different GPA scale?',
          a: 'We reproduce the grades and grading scale shown on the original. If your university asks for a conversion, check which credential evaluation service it accepts.',
        },
        {
          q: 'Can I order a translation of just the abstract?',
          a: 'Yes. Share any word limit, the title, keywords and your department’s preferred terminology so the abstract and title use consistent terms.',
        },
      ],
    },
  },
  {
    slug: 'medical',
    ar: {
      label: 'الترجمة الطبية',
      title: 'ترجمة التحاليل والتقارير الطبية في دمياط | الخياط',
      description: 'ترجمة التقارير الطبية ونتائج التحاليل والأشعة في دمياط. تجهيز خلال 24 ساعة في أيام العمل الرسمية، بخلاف وقت التوصيل.',
      heading: 'ترجمة التحاليل والتقارير الطبية في دمياط',
      summary: 'تقارير المستشفيات ونتائج التحاليل الطبية وتقارير الأشعة وشهادات التطعيم للسفر والعلاج بالخارج.',
      intro: 'سواء كنت تقدّم نتائج التحاليل الطبية لطبيب أو سفارة أو مستشفى بالخارج، نترجم التحاليل والتقارير الطبية مع مراجعة أسماء الفحوص والأدوية والتواريخ، والحفاظ الدقيق على القيم ووحدات القياس والمدى المرجعي الوارد في كل تحليل.',
      examples: [
        'تقارير المستشفى وملخصات الخروج',
        'نتائج التحاليل المعملية',
        'تقارير الأشعة المكتوبة',
        'شهادات التطعيم',
        'نشرات الأدوية',
      ],
      prep: [
        'حدّد لغة المستشفى والتقارير التي طلبها بالاسم.',
        'أرفق نسخة واضحة تُظهر كل الأعمدة ووحدات القياس.',
        'اذكر تاريخ الموعد وأخفِ أي بيانات شخصية زائدة عند طلب السعر.',
      ],
      tip: 'لترجمة تقرير أشعة، أرسل الصفحة التي كتب فيها الطبيب النتائج والخلاصة. صور الأشعة وحدها لا تحتوي على النص المطلوب ترجمته.',
      faq: [
        {
          q: 'ماذا يحدث إذا تعذّرت قراءة كلمة بخط اليد؟',
          a: 'نحدّد موضع الكلمة ونطلب صورة أوضح أو نسخة مطبوعة من الجهة المصدرة قبل اعتماد النص.',
        },
        {
          q: 'هل تشرح الترجمة نتيجة التحليل؟',
          a: 'نترجم نص التقرير والقيم والملاحظات كما كتبها المختبر. تفسير النتائج وتحديد العلاج من اختصاص الطبيب المعالج.',
        },
        {
          q: 'كم تستغرق ترجمة نتائج التحاليل الطبية؟',
          a: 'نجهّز الترجمة خلال 24 ساعة في أيام العمل الرسمية. أخبرنا إذا كانت الجهة تطلب نسخة ورقية مختومة لنحدّد وقت التوصيل بشكل منفصل.',
        },
      ],
    },
    en: {
      label: 'Medical translation',
      title: 'Medical Report Translation in Damietta | Elkhiat',
      description: 'Medical report and lab result translation in Damietta. Ready within 24 hours on working days, excluding delivery time.',
      heading: 'Medical report and lab result translation in Damietta',
      summary: 'Hospital records, medical lab results, radiology reports and vaccination certificates for travel and care abroad.',
      intro: 'Whether you are sharing lab results with a specialist, embassy or hospital abroad, we check test names, medication names and dates, keeping every value alongside the units and reference range printed on your original report.',
      examples: [
        'Hospital reports and discharge summaries',
        'Laboratory results',
        'Written radiology reports',
        'Vaccination certificates',
        'Patient information leaflets',
      ],
      prep: [
        'Tell us the language and the reports requested by the hospital.',
        'Include a clear scan showing all columns and units.',
        'Mention your appointment date and hide unnecessary personal details when requesting a quote.',
      ],
      tip: 'For radiology, send the written findings and conclusion. Scan images alone do not provide the report text we need to translate.',
      faq: [
        {
          q: 'What if a handwritten term is unclear?',
          a: 'We identify the exact passage and ask for a clearer scan or a typed copy from the issuer before finalising the translation.',
        },
        {
          q: 'Does the translation explain my test results?',
          a: 'We translate the report, values and comments as recorded by the laboratory. Your treating clinician can interpret the results and explain treatment options.',
        },
        {
          q: 'How long does it take to translate medical lab results?',
          a: 'We prepare the translation within 24 hours on working days. If you need a stamped copy, allow extra time for delivery.',
        },
      ],
    },
  },
  {
    slug: 'financial',
    ar: {
      label: 'المالية والتجارة',
      title: 'ترجمة القوائم المالية والمستندات التجارية في دمياط | الخياط',
      description: 'ترجمة مستندات التصدير والقوائم المالية لشركات دمياط. نطابق أسماء الشركات والعملات والكميات بين الفاتورة ومستندات الشحن.',
      heading: 'ترجمة المستندات التجارية والمالية في دمياط',
      summary: 'قوائم مالية وميزانيات ودراسات جدوى وخطط أعمال ومراسلات تجارية للشركات.',
      intro: 'عند تجهيز مستندات التصدير عبر ميناء دمياط، أرسل الفاتورة وقائمة التعبئة وتعليمات الجهة المستلمة. نراجع تطابق الأصناف والكميات والعملات، وفي القوائم المالية نراجع الفترات والإحالات إلى الإيضاحات.',
      examples: [
        'الميزانيات وقوائم المركز المالي',
        'قوائم الدخل والتدفقات النقدية',
        'الإيضاحات المتممة للقوائم المالية',
        'دراسات الجدوى وخطط الأعمال',
        'الفواتير والمراسلات التجارية',
      ],
      prep: [
        'حدّد السنة المالية واللغة والجهة التي ستستلم الملف.',
        'أرفق الجداول كاملة مع الإيضاحات المطلوبة، وحدّد ترتيب الملفات إذا أرسلت أكثر من مرفق.',
        'اذكر تنسيق التسليم المطلوب وأسماء الشركات والعلامات باللغة المستهدفة.',
      ],
      tip: 'عند تصوير جدول، أظهر السطر الذي يحدّد ما إذا كانت القيم بالجنيه أو بآلاف الجنيهات، مع عناوين سنوات المقارنة.',
      faq: [
        {
          q: 'كيف يُسعّر ملف مالي متعدد الجداول؟',
          a: 'نراجع عدد الصفحات وكثافة الجداول وحجم الإيضاحات والتنسيق المطلوب. حدّد الأجزاء التي تحتاجها ليشمل عرض السعر نطاق العمل المتفق عليه.',
        },
        {
          q: 'هل يمكن توحيد المصطلحات عبر تقارير دورية؟',
          a: 'نعم. أرسل قائمة المسميات التي تستخدمها الشركة أو مثالًا معتمدًا من تقرير سابق، وسنراجع تسميات البنود المتكررة على هذا الأساس.',
        },
      ],
    },
    en: {
      label: 'Finance & trade',
      title: 'Financial Statement Translation in Damietta | Elkhiat',
      description: 'Translation for Damietta exporters. We check amounts, currencies and descriptions across invoices, packing lists and financial reports.',
      heading: 'Commercial and financial translation in Damietta',
      summary: 'Financial statements, feasibility studies, business plans, invoices and trade correspondence.',
      intro: 'For exports through Damietta Port, send the invoice, packing list and recipient instructions. We check item descriptions, quantities and currencies across documents. For financial statements, we also review reporting periods and note references.',
      examples: [
        'Balance sheets and statements of financial position',
        'Income and cash flow statements',
        'Notes to financial statements',
        'Feasibility studies and business plans',
        'Invoices and business correspondence',
      ],
      prep: [
        'Identify the financial year, target language and recipient.',
        'Include all tables and notes. If you send several files, tell us the order in which to read them.',
        'Specify the delivery format and preferred company and brand names in the target language.',
      ],
      tip: 'When scanning tables, include the line showing whether figures are in pounds or thousands of pounds, along with the year above each column.',
      faq: [
        {
          q: 'How do you price a report with multiple tables?',
          a: 'We review the page count, table density, notes and formatting requirements. Tell us which sections you need so the quote covers the agreed scope.',
        },
        {
          q: 'Can you keep terminology consistent across recurring reports?',
          a: 'Yes. Share your preferred account labels or an approved extract from a previous report. We use it to check recurring terms in the new translation.',
        },
      ],
    },
  },
];


// guide
const questions = {
 embassy:['كيف أطلب ترجمة شهادة ميلاد لملف عائلي؟','أرسل صورة كاملة تشمل الأختام على الوجهين إن وجدت. اكتب أسماء الوالدين كما تظهر في جوازات السفر، ونبّهنا لأي اختلاف في تهجئة الاسم بين الشهادات.','How do I request a birth certificate translation for a family application?','Include stamps on both sides where present. Give the parents’ names as written in their passports and flag spelling differences across certificates.'],
 legal:['كيف نراجع عقد توريد أثاث ثنائي اللغة؟','أرسل النسخة النهائية وجدول المواصفات. نطابق أرقام البنود والإحالات إلى الملاحق ووحدات القياس بين النصين، ونلفت انتباهك إلى أي اختلاف في الأصل. مثلًا، إذا أحال بند التسليم إلى الملحق «ب» بينما تشير الترجمة إلى الملحق «أ»، نراجع الإحالة معك قبل اعتماد النسخة.','What do you check in a bilingual furniture supply agreement?','Share the final agreement and specifications. We compare clause numbers, annex references and units across both texts and flag discrepancies in the source. For example, if the delivery clause refers to Annex B and the translation cites Annex A, we check the reference with you before finalising the text.'],
 medical:['هل ترجمة التحاليل الطبية تشمل تفسير النتائج؟','نترجم أسماء الفحوص والملاحظات المكتوبة في التقرير. ننقل كل نتيجة مع وحدتها والنطاق المرجعي المقابل لها كما ورد، دون تشخيص أو إضافة تفسير طبي. مثلًا، إذا وردت نتيجة أقل من 5 في صورة «<5» نحافظ على علامة المقارنة، لأن كتابة 5 وحدها تغيّر المعنى.','Does a lab report translation explain my results?','We translate test names and written comments and preserve each value, unit and reference range as recorded. We do not add a diagnosis or medical interpretation. For example, a value reported as “<5” stays “<5”. Removing the sign would turn a limit into an exact result.'],
 academic:['ماذا لو اختلف اسم التخصص بين الشهادة وكشف الدرجات؟','أرسل الوثيقتين وأي مسمى رسمي صادر عن الجامعة. نراجع الاختلاف معك قبل الختم مع الحفاظ على ما ورد في كل أصل.','What if my major is named differently on my degree and transcript?','Send both documents and any official programme title from the university. We flag differences before stamping while preserving the wording of each original.'],
 financial:['كيف أجهّز فاتورة تصدير معها قائمة تعبئة؟','استخدم آخر نسخة من كل ملف وبيّن مرجع الشحنة. نطابق أكواد الأصناف والكميات والعملة مع المستندات ونراجع معك أي اختلاف قبل التسليم. مثلًا، إذا ذكرت الفاتورة 120 قطعة والقائمة 10 صناديق، نراجع عدد القطع في كل صندوق قبل المقارنة.','How should I submit an export invoice and packing list?','Send the latest version of each with the shipment reference. We check item codes, quantities and currency against the documents and flag differences before delivery. If an invoice lists 120 items and the packing list shows 10 cartons, we check the number of items per carton before comparing quantities.']
};
for(const service of services){
 const [q,a,enQ,enA]=questions[service.slug];
 service.ar.faq.push({q,a});
 service.en.faq.push({q:enQ,a:enA});
}
const fileExamples = {
 academic: [
  'درست بالخارج وسأقدّم شهادتي في مصر. ماذا أرسل؟',
  'اذكر اسم الجامعة أو الجهة في مصر واللغة التي طلبتها. إذا طلبت ترجمة الشهادة إلى العربية، تحقّق هل تحتاج معها إلى كشف الدرجات ووصف المقررات. أرسل التعليمات وحدّد كتابة اسمك بالعربية كما ترد في أوراقك الرسمية.',
  'I studied abroad and need to submit my degree in Egypt. What should I send?',
  'Tell us which Egyptian institution will receive it and the language it requires. If it asks for an Arabic translation, check whether it also needs your transcript and course descriptions. Share its instructions and the Arabic spelling of your name on official records.'
 ],
 financial: [
  'هل أرفق كتالوج الأثاث وشهادة المنشأ مع فاتورة التصدير؟',
  'ابدأ بقائمة المستندات التي طلبها المستورد. إذا طلب مواصفات طقم سفرة، حدّد صفحة الموديل في الكتالوج ورقم الصنف المقابل في الفاتورة. وإذا طلب شهادة المنشأ، أرفق النسخة التي تخص الشحنة نفسها. هكذا نحدّد الصفحات المطلوبة قبل التسعير.',
  'Should I include the furniture catalogue and certificate of origin with an export invoice?',
  'Start with the buyer’s list. For a dining set specification, mark the catalogue page and the matching item code on the invoice. If the buyer requests a certificate of origin, include the one for that shipment. This identifies the pages to quote.'
 ],
 embassy: [
  'ما المطلوب لترجمة برنت التأمينات للعمل بالخارج؟',
  'إذا طلبت جهة العمل بيان التأمينات، اسألها هل تحتاج كل فترات الاشتراك أم فترة محددة. أرسل تعليماتها مع صورة واضحة لأسماء جهات العمل وتواريخ بداية كل فترة ونهايتها، بما فيها أي أختام على الظهر.',
  'What do I need to translate a social insurance statement for work abroad?',
  'Ask the employer whether they need your full contribution history or specific periods. Include their instructions and a clear copy showing employer names, start and end dates and any stamps on the back.'
 ]
};
for (const service of services) {
 const example = fileExamples[service.slug];
 if (!example) continue;
 const [q,a,enQ,enA] = example;
 service.ar.faq.push({q,a});
 service.en.faq.push({q:enQ,a:enA});
}
const visitorGuide = 'https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk';
const offices = 'https://www.mfa.gov.eg/ar/ratificationoffices/details';
const netherlands = 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents/egypt';
const legalisation = 'https://www.netherlandsworldwide.nl/legalisation/what-is-legalisation';

export const guide = {
  ar: {
    title: 'توثيق الخارجية في دمياط وترجمة المستندات في مصر | الخياط',
    description: 'دليل عملي لمكاتب توثيق وتصديق وزارة الخارجية المصرية وعلاقتها بالترجمة المعتمدة: هل تترجم قبل التصديق أم بعده؟ وكيف تجهّز مستنداتك للسفارات.',
    heading: 'كيف تجهّز أوراقك للتصديق والترجمة في مصر؟',
    intro: 'إذا كنت تقدّم شهادة ميلاد لسفارة أو كشف درجات لجامعة بالخارج، فابدأ بشروط الجهة التي ستستلم أوراقك. استخدم هذا الدليل لتحديد الخطوات التي تنطبق على مستندك وترتيبها.',
    steps: [
      {
        title: 'اطلب قائمة المتطلبات',
        text: 'اسأل الجهة المستلمة عن لغة الترجمة، وهل تحتاج إلى أصل حديث أو نسخة رسمية، وما إذا كانت تقبل ملفًا إلكترونيًا. احتفظ بتعليماتها المكتوبة لتشاركها مع المترجم.',
      },
      {
        title: 'تأكد ممن يحق له الترجمة',
        text: 'قد تشترط الجهة مترجمًا من قائمة محددة. فمثلًا، إذا اخترت ترجمة وثيقة مصرية في مصر لاستخدامها في هولندا، فتحقّق من شرط الترجمة لدى المكتب الحكومي التابع للوزارة المصدرة للوثيقة.',
        link: { url: netherlands, label: 'شروط هولندا للوثائق المصرية' },
      },
      {
        title: 'حدّد الأختام المطلوبة وترتيبها',
        text: 'اسأل جهة الإصدار عن الاعتمادات اللازمة قبل تصديق الخارجية المصرية. ثم راجع تعليمات السفارة لمعرفة ما إذا كان التصديق يشمل الأصل والترجمة معًا، وهل عليك تقديمهما للسفارة أيضًا.',
      },
      {
        title: 'كيف تجد مكتب تصديقات الخارجية في دمياط؟',
        text: 'للبحث عن مكتب توثيق الخارجية في دمياط، افتح دليل الوزارة أدناه وراجع بيانات مكتب التصديقات قبل التحرك. مقر الخياط في كفر سعد مخصص للترجمة. تأكّد من أن المكتب يتعامل مع نوع مستندك، واسأل عن المواعيد والرسوم والأوراق المطلوبة قبل الذهاب.',
        link: { url: offices, label: 'دليل مكاتب التصديقات في مصر' },
      },
      {
        title: 'ما المطلوب لترجمة أوراق تأشيرة زيارة بريطانيا؟',
        text: 'وفق دليل الزيارة البريطاني، أرفق ترجمة كاملة يمكن التحقق منها لكل مستند بغير الإنجليزية أو الويلزية. راجع وجود إقرار بدقة الترجمة وتاريخها واسم المترجم كاملًا وتوقيعه وبيانات الاتصال به. راجع دليل نوع التأشيرة الذي تقدّم عليه.',
        link: { url: visitorGuide, label: 'دليل مستندات الزيارة على GOV.UK' },
      },
      {
        title: 'راجع المستند قبل تقديمه',
        text: 'طابق كتابة الأسماء مع جواز السفر، وراجع التواريخ والأرقام وعدد الصفحات. إذا أُضيف ختم بعد الترجمة، فاسأل الجهة المستلمة إن كانت تحتاج إلى ترجمة نصّه أيضًا.',
      },
    ],
    faq: [
      {
        q: 'ما الفرق بين اعتماد الترجمة وتصديق الخارجية؟',
        a: 'باعتماد الترجمة يؤكد المترجم مطابقة النص للمستند المقدم. أما التصديق الرسمي فيتعلق بصحة الأختام والتوقيعات على الوثيقة. إذا اشترطت الجهة تصديق الخارجية، فيلزم إتمامه حتى مع وجود ختم المترجم.',
      },
      {
        q: 'هل أترجم المستند قبل تصديق الخارجية أم بعده؟',
        a: 'يتوقف الترتيب على الجهة المستلمة. إذا طلبت ترجمة ختم الخارجية، فجهّز الأصل المصدّق أولًا. وإذا طلبت تصديق الترجمة نفسها، فتأكد قبل طلبها من المترجم المقبول وكيفية اعتماد توقيعه.',
      },
      {
        q: 'هل يقوم مكتب الترجمة بتوثيق الأوراق في وزارة الخارجية؟',
        a: 'نعم، نساعدك في إجراءات تصديق وزارة الخارجية المصرية ونجهّز الترجمة المعتمدة. التصديق نفسه يصدر من الوزارة. أرسل نوع المستند وبلد الاستخدام لنعرف الخطوات المطلوبة والتكلفة قبل البدء.',
      },
    ],
    sources: [
      { url: legalisation, label: 'الحكومة الهولندية — ما الذي يثبته التصديق؟' },
    ],
  },
  en: {
    title: 'Document Attestation and Translation in Egypt | Elkhiat',
    description: 'Check when to translate an Egyptian document, what to ask the recipient and where to find Ministry of Foreign Affairs attestation offices.',
    heading: 'How to prepare Egyptian documents for use abroad',
    intro: 'A university reviewing a transcript may have different requirements from an embassy processing a birth certificate. Use these questions to work out which steps apply to your document and in what order.',
    steps: [
      {
        title: 'Get the requirements in writing',
        text: 'Ask the recipient which languages they accept, whether they need a recently issued original or an official copy, and whether you can submit a digital file. Save their instructions for the translator.',
      },
      {
        title: 'Check who can translate the document',
        text: 'Some authorities accept only specific translators. For example, if you plan to have an Egyptian document translated in Egypt for use in the Netherlands, check the Dutch requirement to use the issuing ministry’s government translation office.',
        link: { url: netherlands, label: 'Dutch requirements for Egyptian documents' },
      },
      {
        title: 'Confirm which stamps you need and when',
        text: 'Ask the issuing authority what endorsements you need before Egyptian Ministry of Foreign Affairs attestation. Check the embassy’s instructions to see whether both the original and the translation need legalisation and whether the embassy must also stamp them.',
      },
      {
        title: 'Choose an attestation office',
        text: 'If you need attestation, use the Egyptian Ministry of Foreign Affairs directory to find a nearby office. Check that it handles your type of document and confirm opening hours, fees and required paperwork before you travel.',
        link: { url: offices, label: 'Find an attestation office in Egypt (Arabic)' },
      },
      {
        title: 'What should a translation for a UK visit visa include?',
        text: 'The UK visitor guide asks for a full, independently verifiable translation of each document written in a language other than English or Welsh. Check for a statement of accuracy, translation date, translator’s full name, signature and contact details. Consult the guide for your visa type.',
        link: { url: visitorGuide, label: 'UK visitor supporting documents on GOV.UK' },
      },
      {
        title: 'Review the complete set before submission',
        text: 'Match name spellings to the passport and check dates, numbers and page counts. If a stamp was added after translation, ask the recipient whether they also need the stamp translated.',
      },
    ],
    faq: [
      {
        q: 'How does certified translation differ from legalisation?',
        a: 'The translator certifies that the translation matches the document provided. Legalisation authenticates official stamps and signatures. If the recipient requires ministry attestation, you still need that step even when the translation is certified.',
      },
      {
        q: 'Should I translate my document before or after attestation?',
        a: 'Follow the recipient’s instructions. If they need the ministry stamp translated, have the original attested first. If they require attestation of the translation itself, check which translators they accept and how the signature must be authenticated before ordering.',
      },
      {
        q: 'Does the translation office handle Ministry of Foreign Affairs attestation?',
        a: 'Yes. We can help arrange Egyptian Ministry of Foreign Affairs attestation and prepare the certified translation. The Ministry issues the attestation. Tell us the document type and destination country so we can confirm the steps and cost.',
      },
    ],
    sources: [
      { url: legalisation, label: 'NetherlandsWorldwide — what does legalisation confirm?' },
    ],
  },
};


// info
export const info={
 ...areas,
 about:{
  ar:{
   label:'من نحن',title:'من نحن | مكتب الخياط للترجمة المعتمدة منذ 2009',
   description:'تعرّف على خدمات الخياط للترجمة المعتمدة في كفر سعد بمحافظة دمياط، وكيف نراجع مستندات السفر والدراسة والشركات قبل الختم والتسليم.',
   heading:'من نحن',
   intro:'نتقن فنّ الكلمة… ونصوغ المعنى جسرًا يصل بك إلى العالم في أبهى صورة',
   introduction:[
    'منذ عام 2009 نساعد الأفراد والشركات في محافظة دمياط على تجهيز مستنداتهم للتقديم. مقرنا في كفر سعد، ونبدأ كل طلب بمراجعة متطلبات الجهة التي ستستلم الترجمة.',
    'نقدّم ترجمة معتمدة ومختومة للمستندات الرسمية والأكاديمية والقانونية والتجارية والطبية بعدة لغات. نراجع الصياغة ونطابق الأسماء والأرقام والتواريخ مع الأصل وفق متطلبات الجهة المستلمة قبل الختم.',
    'نحافظ على سرية ملفاتك، ونؤكد لك السعر وموعد التسليم قبل بدء العمل. نجهّز الترجمة خلال 24 ساعة في أيام العمل الرسمية، بخلاف وقت التوصيل.',
    'أوراقك الرسمية، ومشاريعك الطموحة، وخطواتك نحو العالم تستحق شريكًا لغويًا يليق بها… معنا، كل كلمة تُترجم لتفتح لك بابًا جديدًا من الثقة والنجاح.',
   ],
   standalone:'افتح صفحة من نحن',
   sections:['فريقنا وأهدافنا','خدمات الترجمة','ما الذي نراجعه قبل التقديم للسفارة؟','المستندات التي نترجمها ترجمة معتمدة'],
   jump:['فريقنا وأهدافنا','الخدمات واللغات','السفارات','أنواع المستندات'],
   story:['نختار مترجمًا بحسب نوع المستند واللغة المطلوبة. إذا ظهر اختلاف بين تهجئة الاسم في المستندات وجواز السفر، نراجعه معك قبل اعتماد الصيغة النهائية.'],
   values:[['رسالتنا','أن نساعدك على إتمام معاملتك أو الوصول إلى جمهورك بلغة دقيقة، مع الحفاظ على خصوصيتك وتقديم سعر تنافسي وموعد واضح للتسليم.'],['رؤيتنا','أن يصبح الخياط الخيار الأول للأفراد والشركات والمؤسسات في محافظة دمياط، بتطوير أدوات الترجمة وتبسيط تجربة العميل من أول استفسار حتى استلام العمل.']],
   services:[
    ['الترجمة الكتابية','نترجم المراسلات والتقارير والمقالات والنصوص الهندسية والتقنية، ونوحّد المصطلحات في جميع ملفات المشروع.'],
    ['الترجمة الفورية','ننقل حديث المتحدثين لحظة بلحظة في المؤتمرات والندوات والفعاليات الدولية.'],
    ['الترجمة الشفوية','نرافق الوفود ونترجم الحوار في الاجتماعات والمقابلات الشخصية والتجارية.'],
    ['التعريب والتوطين','نكيّف لغة المواقع والتطبيقات والبرمجيات والحملات التسويقية لتناسب ثقافة الجمهور المستهدف.'],
    ['كتابة المحتوى والتدقيق اللغوي','نكتب بأسلوب يعكس هوية علامتك التجارية، ونحرّر النصوص ونراجع اللغة واتساق المصطلحات.']
   ],
   languages:'اللغات التي نترجمها', languageIntro:'إذا لم تجد لغتك ضمن الأمثلة، أخبرنا بلغة الأصل واللغة المطلوبة لنؤكد توفر الخدمة.',
   groups:[['اللغات الأوروبية','الإنجليزية، الفرنسية، الألمانية، الإيطالية، الإسبانية، البرتغالية، الهولندية، الروسية، السويدية، البولندية، اليونانية، التشيكية، الرومانية والأوكرانية.'],['اللغات الآسيوية والشرقية','الصينية، اليابانية، الكورية، التركية، التايلاندية، الهندية، الفارسية، الأردية، الإندونيسية والملايوية.']],
   languageLink:'استكشف خدمات اللغات',
   requirements:['اسم السفارة','غرض التقديم','نوع المستند','لغة الترجمة','تهجئة الاسم في الجواز','التصديقات المطلوبة','عدد النسخ','موعد التقديم'],
   check:'تختلف الشروط حسب السفارة ونوع المعاملة. شاركنا تعليمات الجهة المستلمة لنراجع متطلبات الترجمة والتصديقات معك قبل البدء. قرار قبول المستند للجهة المستلمة.',
   docs:[
    ['الوثائق الشخصية والأحوال المدنية',['شهادات الميلاد والوفاة وعقود الزواج والطلاق، اليدوية والمميكنة.','القيود الفردية والعائلية وصحف الحالة الجنائية (الفيش والتشبيه).','بطاقات الرقم القومي وجوازات السفر ورخص القيادة.']],
    ['المستندات التعليمية والمهنية',['الشهادات الدراسية والجامعية وبيانات الدرجات وشهادات التخرج والدراسات العليا.','شهادات الخبرة وخطابات التوصية والموارد البشرية (HR Letters).','بيانات التأمينات الاجتماعية والمعاشات ومفردات المرتب.']],
    ['الوثائق القانونية والمالية والتجارية',['العقود والتوكيلات الرسمية والأحكام القضائية.','عقود ومذكرات تأسيس الشركات والسجلات التجارية والبطاقات الضريبية.','صحف وشهادات الاستثمار وعقود التمليك والإيجار.','كشوف الحسابات والقيود البنكية والمالية والميزانيات العمومية.']],
    ['مستندات السفر والهجرة',['شهادات التحركات الرسمية.','التقارير الطبية وشهادات التطعيم.','المستندات الداعمة لملفات التأشيرات والهجرة.']]
   ],
   contact:'ما المستند الذي تريد ترجمته؟',next:'اكتب لنا على واتساب نوع المستند واللغة وجهة التقديم. يمكنك البدء بالاستفسار من غير إرسال أي أوراق.'
  },
  en:{
   label:'About us',title:'About Us | Elkhiat Certified Translation Since 2009',
   description:'Meet Elkhiat in Kafr Saad, Damietta. See how we translate and check travel, academic and business documents before stamping and delivery.',
   heading:'About us',
   intro:'We craft every word with care… carrying your meaning across borders at its very best',
   introduction:[
    'Since 2009, our team in Kafr Saad has helped individuals and businesses in Damietta Governorate prepare documents for submission. We start by checking what the receiving authority requires.',
    'We provide certified and stamped translations of official, academic, legal, commercial and medical documents in multiple languages. Before stamping, we edit the translation and check names, numbers and dates against the original in line with the receiving authority’s requirements.',
    'We keep your files confidential and confirm the price and delivery date before starting. Translations are ready within 24 hours on working days, excluding delivery.',
    'Your official documents, your ambitions and your next steps abroad deserve a language partner you can count on. With us, every word you translate opens a new door to opportunity and success.',
   ],
   standalone:'Visit our About page',
   sections:['Our team and goals','Translation services','What we check before an embassy submission','Certified document translation'],
   jump:['Our team and goals','Services and languages','Embassies','Document types'],
   story:['We choose a translator for your document type and language. If the spelling of a name differs between your papers and your passport, we check it with you before finalising the translation.'],
   values:[['Our mission','To help you complete an application or reach your audience with accurate translations, confidential service, competitive pricing and clear deadlines.'],['Our vision','To become the first choice for individuals, companies and institutions in Damietta Governorate by improving our translation tools and making every step from enquiry to delivery simpler.']],
   services:[
    ['Written translation','We translate correspondence, reports, articles and engineering and technical texts, keeping terminology consistent across files.'],
    ['Simultaneous interpreting','We interpret speeches in real time at conferences, seminars and international events.'],
    ['Liaison interpreting','We support visiting delegations and interpret conversations during meetings, interviews and business negotiations.'],
    ['Arabic localisation','We adapt websites, apps, software and marketing campaigns to the language and culture of your audience.'],
    ['Content writing and proofreading','We write in your brand voice, edit drafts and check grammar, style and terminology throughout each text.']
   ],
   languages:'Languages we translate',languageIntro:'If your language is missing from these examples, tell us your source and target languages so we can confirm availability.',
   groups:[['European languages','English, French, German, Italian, Spanish, Portuguese, Dutch, Russian, Swedish, Polish, Greek, Czech, Romanian and Ukrainian.'],['Asian and Eastern languages','Chinese, Japanese, Korean, Turkish, Thai, Hindi, Persian, Urdu, Indonesian and Malay.']],
   languageLink:'Explore language services',
   requirements:['Embassy name','Purpose of application','Document type','Target language','Name as shown on passport','Required attestations','Number of copies','Submission date'],
   check:'Requirements vary by embassy and application. Share the recipient’s instructions so we can review the translation and attestation steps with you before starting. The receiving authority decides whether to accept the document.',
   docs:[
    ['Personal and civil records',['Birth, death, marriage and divorce certificates, both handwritten and computer-issued.','Individual and family registers and criminal record certificates.','National ID cards, passports and driving licences.']],
    ['Education and employment',['School and university certificates, transcripts, degrees and postgraduate qualifications.','Employment certificates, references and HR letters.','Social insurance records, pension statements and salary breakdowns.']],
    ['Legal, financial and commercial documents',['Contracts, powers of attorney and court rulings.','Company formation documents, memoranda of association, commercial registrations and tax cards.','Investment gazettes and certificates, title deeds and leases.','Bank statements, financial records and balance sheets.']],
    ['Travel and immigration',['Official travel history certificates.','Medical reports and vaccination certificates.','Supporting documents for visa and immigration applications.']]
   ],
   contact:'What do you need translated?',next:'Message us on WhatsApp with the document type, target language and recipient. You can ask a question before sharing any files.'
  }
 },

 guide,
 languages:{
  ar:{title:'لغات الترجمة المعتمدة في دمياط | الخياط',heading:'ترجمة معتمدة من العربية وإليها',description:'نترجم مستنداتك بين العربية والإنجليزية والألمانية والإيطالية ولغات أخرى في محافظة دمياط. أرسل لغة المستند وبلد التقديم لمعرفة السعر والموعد.',intro:'اختر اللغة المطلوبة وحدّد بلد التقديم واسم الجهة المستلمة. إذا كان لديك نموذج ترجمة أو تعليمات خاصة، أشر إليها عند طلب التسعير.',faq:[
    {q:'هل تختلف تكلفة الترجمة بين اللغات؟',a:'نعم. نراجع لغة الأصل واللغة المطلوبة وتخصص النص وعدد الصفحات، ثم نحدّد السعر قبل بدء العمل.'},
    {q:'ماذا أفعل إذا لم أجد اللغة المطلوبة؟',a:'اكتب اللغة في نموذج التسعير وحدد لغة المستند الأصلي في الملاحظات. سنؤكد توافر التخصص المطلوب وموعد التسليم.'}]},
  en:{title:'Languages for Certified Translation in Damietta | Elkhiat',heading:'Certified translation to and from Arabic',description:'Find certified translation in Damietta for English, French, German and other languages. Tell us your language pair and destination for a quote.',intro:'Specify your source and target languages, destination country and receiving authority. Mention any required templates or instructions when requesting a quote.',faq:[
    {q:'Does the price vary by language?',a:'Yes. We review both languages, the subject matter and the page count before we give you a price.'},
    {q:'What if I cannot find my language?',a:'Enter the target language on the quote form and note the source language in the comments. We will confirm availability and turnaround.'}]}
 },
 quote:{
  ar:{title:'أسعار الترجمة بدمياط وطلب عرض سعر للترجمة المعتمدة | الخياط',heading:'أسعار الترجمة بدمياط',description:'اعرف كيف نحسب سعر الترجمة المعتمدة في دمياط للمستند الواحد. اسأل على واتساب أو أرفق مستنداتك لتأكيد التكلفة وموعد التجهيز ورسوم التوصيل.',intro:'نحدّد سعر كل مستند حسب اللغة وعدد الصفحات والجداول والأختام المطلوبة. اسألنا على واتساب من غير مرفقات، أو أرسل صور المستندات للتسعير.'},
  en:{title:'Translation Prices in Damietta | Get a Quote from Elkhiat',heading:'Translation prices in Damietta',description:'Check certified translation prices per document in Damietta. Ask on WhatsApp or upload your documents for a quote, preparation time and delivery cost.',intro:'We price each document by language, page count, tables and required stamps. Ask on WhatsApp without attachments or send scans for a quote.'}
 },
 privacy:{
  ar:{title:'خصوصية مستندات الترجمة وطلبات التسعير | الخياط',heading:'خصوصية طلبات الترجمة',description:'تعرف على البيانات التي يستقبلها مكتب الخياط عند طلب عرض سعر للترجمة، وكيف تطلب مراجعة بياناتك أو حذفها.',intro:'نستخدم المعلومات التي ترسلها لمراجعة طلبك وتحديد التكلفة والموعد والتواصل معك.',sections:[
    ['ما الذي ترسله؟','نطلب اسمك ورقم واتساب أو هاتف ونوع الترجمة واللغة المطلوبة ونسخ المستندات اللازمة للتسعير. يمكنك إضافة بريدك الإلكتروني وملاحظاتك إذا رغبت. يمكنك إخفاء البيانات غير اللازمة للتسعير. أرسل فقط ما تملك حق مشاركته.'],
    ['أين يُحفظ طلب التسعير؟','تُحفظ الطلبات في مساحة خاصة لدى Cloudflare R2 لفريق التسعير. لا ينشئ النموذج روابط عامة للملفات. نخصص سبعة أيام لحفظ نسخة التسعير قبل بدء الحذف التلقائي، وقد يستغرق إتمام الحذف وقتًا إضافيًا. إذا وافقت على تنفيذ الترجمة، اتفق معنا على تداول نسخة العمل ومدة حفظها.'],
    ['الخدمات الخارجية','لا نحمّل خريطة جوجل إلا عند طلب عرضها. قد يتلقى مقدم الخدمة عنوان الاتصال عند تحميلها. يخضع التواصل عبر واتساب والبريد لسياسات مقدميها. لا يرسل النموذج حقوله أو ملفاتك لأدوات قياس الزيارات.'],
    ['طلب المراجعة أو الحذف','راسلنا من وسيلة التواصل المسجلة في الطلب، واذكر الرقم المرجعي وتاريخ الطلب دون إعادة إرسال المستند. قد نطلب التحقق من هويتك قبل تنفيذ الحذف.']
  ]},
  en:{title:'Translation Quote Privacy | Elkhiat',heading:'Privacy for translation requests',description:'How Elkhiat handles documents and contact information for translation quotes, and how to request a correction or deletion.',intro:'We use the information you submit to assess your request, prepare a price and delivery estimate, and contact you.',sections:[
    ['What you share','We ask for your name, WhatsApp or phone number, translation service, target language and documents. Your email address and notes are optional. Redact details that are unnecessary for pricing. Only send documents you have permission to share.'],
    ['Where we keep requests','Quote requests are stored privately in Cloudflare R2 for our quoting team. The form creates no public file link. The quote copy is scheduled for automatic deletion after seven days. Removal may take additional time. If you proceed, agree with us on the handling and retention of working copies.'],
    ['Third-party services','We load the Google map only on request. The map may share connection information with Google when it loads. WhatsApp and email have their own privacy policies. The form does not forward fields or files to analytics tools.'],
    ['Correction or deletion','Contact us using the details you gave on the form. Include your reference and request date without resending the document. We may need to confirm your identity first.']
  ]}
 },
 video:{
  ar:{
   title:'فيديو الخياط للترجمة المعتمدة في 90 ثانية | الخياط',
   heading:'الخياط للترجمة المعتمدة في 90 ثانية',
   description:'شاهد الفيديو التعريفي لمكتب الخياط للترجمة المعتمدة في 90 ثانية مع الترجمة العربية والإنجليزية والنص الكامل لآلية المراجعة والاعتماد.',
   intro:'شاهد كيف نراجع الأسماء في أوراق السفر، والدرجات في الشهادات، والتفاصيل الدقيقة في عقود الشركات من أول كلمة حتى الختم.',
   transcript:[
    'يا ترى… ورقك هياخدك لفين؟ لجامعة بتحلم بيها؟ ولا لفرصة شغل مستنّياك برّه مصر؟ من سنة ٢٠٠٩، وإحنا في الخيّاط للترجمة المعتمدة، بنخدم عملاءنا في كل محافظات مصر.',
    'مسافر مع عيلتك؟ بنترجم شهادات الميلاد وعقود الزواج، وبنطابق كل اسم مع جواز السفر. ولو حلمك الدراسة برّه مصر، بنترجم شهادات التخرّج وكشوف الدرجات، بكل دقّة واهتمام.',
    'عقود شركات، تقارير طبية، أو قوائم مالية… لكل مجال مترجم متخصّص، فاهم أدقّ تفاصيله. وبأكتر من ٢٥ لغة، بنوصل رسالتك للعالم، باللغة اللي يفهمها.',
    'مكتبنا معتمد لدى سفارات ٢٢ دولة، وقبل ما نبدأ، بنتأكد من شروط سفارتك. وقبل الختم، بنراجع ترجمتك بالكامل مع الأصل، اسم باسم، ورقم برقم.',
    'ولأن خصوصيتك تهمّنا، بنحافظ على سرّية مستنداتك، من لحظة الاستلام لحد التسليم. وفي أيام العمل الرسمية، تقدر تستلم ترجمة بعض مستنداتك خلال ٢٤ ساعة بس.',
    'كلّمنا دلوقتي، أو ابعتلنا على واتساب، وهنحدّد لك التكلفة وميعاد الاستلام. الخيّاط للترجمة المعتمدة… بكل كلمة بنترجمها، بنقرّبك خطوة من حلمك.'
   ]
  },
  en:{
   title:'Elkhiat Certified Translation in 90 Seconds | Watch Film',
   heading:'Elkhiat Certified Translation in 90 seconds',
   description:'Watch Elkhiat Certified Translation’s 90-second introductory film with Arabic and English subtitles and the complete transcript.',
   intro:'See how we check names on travel documents, grades on transcripts and the finer details in business contracts from the first word to the final stamp.',
   transcript:[
    'Where could your documents take you? To your dream university? Or to a new job abroad? Since 2009, we at Elkhiat Certified Translation have served clients across Egypt.',
    'Travelling with your family? We translate birth and marriage certificates and check each name against the passport. If you dream of studying abroad, we translate your diplomas and transcripts with the utmost care.',
    'Business contracts, medical reports, financial statements… Every field has a specialist translator who understands the finer details. In more than 25 languages, we share your message with the world in words people understand.',
    'Embassies of 22 countries recognise our office. Before we start, we check your embassy’s requirements. Before we stamp your translation, we check it against the original, name by name, number by number.',
    'Your privacy matters. We keep your documents confidential from the moment we receive them until delivery. On working days, you can get some documents translated in as little as 24 hours.',
    'Give us a call or message us on WhatsApp for a price and delivery date. Elkhiat Certified Translation. With every word we translate, we bring you closer to your dream.'
   ]
  }
 }
};
export const languages=[
 ['en','English','الإنجليزية','English','للتأشيرات والدراسة والعمل في بريطانيا وأمريكا وكندا وأستراليا. اكتب الأسماء كما في الجواز.','For study, work and visa applications in the UK, US, Canada and Australia. Include passport spellings.','embassy'],
 ['de','Deutsch','الألمانية','German','للتقديم الجامعي ومعادلة المؤهلات في ألمانيا والنمسا. أرفق تعليمات الجهة بشأن التصديق أو الترجمة المحلّفة.','For university applications and qualification recognition in Germany and Austria. Include instructions on legalisation or sworn translation.','academic'],
 ['it','Italiano','الإيطالية','Italian','لملفات لمّ الشمل والدراسة والعمل في إيطاليا. راجع توافق الأسماء في وثائق الأسرة.','For family reunification, study and work in Italy. Check names across civil records.','embassy'],
 ['fr','Français','الفرنسية','French','لشهادات الدراسة وملفات السفر إلى فرنسا وبلجيكا وكيبيك. حدّد البلد ومتطلبات التقديم.','For academic and visa documents for France, Belgium and Quebec. Specify the destination and its requirements.','academic'],
 ['es','Español','الإسبانية','Spanish','للمستندات الرسمية في إسبانيا وأمريكا اللاتينية. تحقّق من شروط الجهة التي ستستلم الترجمة.','For official documents in Spain and Latin America. Check the recipient’s rules first.','legal'],
 ['tr','Türkçe','التركية','Turkish','لوثائق الإقامة والتعاملات التجارية في تركيا. اذكر الاسم المسجّل للشركة كما هو.','For residence and business paperwork in Türkiye. Give the registered company name.','financial']
];


// وصف النشاط لمحركات البحث
export const businessDescription = {
  ar: "يقدّم مكتب الخياط خدمات الترجمة المعتمدة للأفراد والشركات في محافظة دمياط من مقره في كفر سعد.",
  en: "Elkhiat provides certified translations for individuals and businesses in Damietta Governorate from its office in Kafr Saad.",
};

// The watch page and video sitemap describe the same Arabic film in each locale.
export const film = {
  durationSeconds: 90,
  uploadDate: '2026-12-27T20:53:50+02:00',
  poster: '/assets/video-poster.webp',
  source: '/assets/promo-video.mp4',
  name: {ar: 'فيديو الخياط للترجمة المعتمدة في 90 ثانية', en: info.video.en.heading},
  description: {ar: info.video.ar.intro, en: info.video.en.intro}
};
