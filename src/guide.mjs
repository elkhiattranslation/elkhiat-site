const offices = 'https://www.mfa.gov.eg/ar/ratificationoffices/details';
const netherlands = 'https://www.netherlandsworldwide.nl/legalisation/foreign-documents/egypt';
const legalisation = 'https://www.netherlandsworldwide.nl/legalisation/what-is-legalisation';

export const guide = {
  ar: {
    title: 'دليل توثيق الأوراق وترجمتها في مصر | الخياط',
    description: 'هل تترجم أوراقك قبل تصديق الخارجية المصرية أم بعده؟ تعرّف على كيفية اختيار مكتب التصديقات، وما تسأل عنه الجهة المستلمة قبل طلب الترجمة.',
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
        title: 'اختر مكتب التصديقات المناسب',
        text: 'إذا طُلب تصديق الخارجية، راجع دليل الوزارة للعثور على أقرب مكتب إلى محل إقامتك. تأكّد من أن المكتب يتعامل مع نوع مستندك، واسأل عن المواعيد والرسوم والأوراق المطلوبة قبل الذهاب.',
        link: { url: offices, label: 'دليل مكاتب التصديقات في مصر' },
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
    ],
    sources: [
      { url: offices, label: 'وزارة الخارجية المصرية — دليل مكاتب التصديقات' },
      { url: legalisation, label: 'الحكومة الهولندية — ما الذي يثبته التصديق؟' },
    ],
  },
  en: {
    title: 'Document Legalisation and Translation in Egypt | Elkhiat',
    description: 'Find an attestation office in Egypt, check which translators your recipient accepts and decide whether to translate before or after legalisation.',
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
    ],
    sources: [
      { url: offices, label: 'Egyptian Ministry of Foreign Affairs — attestation offices (Arabic)' },
      { url: legalisation, label: 'NetherlandsWorldwide — what does legalisation confirm?' },
    ],
  },
};
