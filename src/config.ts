// ─────────────────────────────────────────────────────────────────────────────
// كل ما يتغيّر يوجد هنا: الإصدار، روابط التحميل، البصمة، الاتصال، السعر، الفيديوهات.
// القيم المعلَّمة TODO فارغة عمداً: العنصر المرتبط بها يُخفى (أو يظهر «قريباً») حتى تُملأ.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: 'https://justicia-assistant.onrender.com', // TODO: عنوان Render النهائي إن اختلف
  name: 'مساعد القاضي',
  nameLatin: 'Justicia Assistant',
  publisher: 'Alfa Computers & Consulting',
  author: 'لزهر اللطاوي',
  authorLatin: 'Lazhar LATAOUI',
  locality: 'المهدية',
  country: 'TN',
};

// الملفات الكبيرة لا تُحفظ في المستودع: تُنشر كملفات «إصدار» GitHub لهذا المستودع (عام).
const releases = 'https://github.com/feridHelali/justicia-assistant-website/releases/latest/download';

export const release = {
  version: '1.6.0',
  date: '2026-12',
  stage: 'الإطلاق المبكر', // « Alpha » évité face aux magistrats : early access, stable au quotidien
  requirements: 'Windows 10 (1809 أو أحدث) أو Windows 11، 64 بت',
  setup: {
    url: `${releases}/JusticiaAssistant-Setup.exe`,
    file: 'JusticiaAssistant-Setup.exe',
    sizeLabel: '66 م.ب',
    sha256: 'e7da5a06178edfe5147b20b0a87fb49ff677c840f053138b4b33e938918a237a',
  },
  portable: {
    url: `${releases}/JusticiaAssistant-Portable.zip`,
    file: 'JusticiaAssistant-Portable.zip',
    sizeLabel: '94 م.ب',
    sha256: 'c082850d986bc0a73b208a87759eed822a194289f3b09babdb1a42d6c8f7d68a',
  },
  guide: {
    url: `${releases}/JusticiaAssistant-Guide.pdf`,
    file: 'JusticiaAssistant-Guide.pdf',
    sizeLabel: '2.7 م.ب',
    sha256: 'e883d4c0dc50e333af96030f94684fc9fa04c98fab8a361c635e7707c92ec825',
  },
};

// Identité légale du vendeur (extrait RNE du 2026-02-20, carte d'identification fiscale). Données d'entreprise
// publiques uniquement : jamais de n° de CIN, date de naissance ni adresse personnelle.
export const company = {
  legalName: 'ALFA COMPUTERS ET CONSULTINGS',
  form: 'مؤسسة فردية (شخص طبيعي)',
  owner: 'فريد بن علي الهلالي',
  ownerLatin: 'Ferid ben Ali HELALI',
  rne: '1100616S', // المعرف الوحيد — registre-entreprises.tn
  taxId: '1100616/S/A/P/000', // المعرف الجبائي، خاضع للأداء على القيمة المضافة
  address: '4 نهج الميناء، شارع فرحات حشاد، 5100 المهدية، تونس',
};

export const contact = {
  // واتساب بالصيغة الدولية دون + ولا فراغات (روابط wa.me).
  // Alfa Computers & Consulting — Ferid HELALI (coordonnées publiées à la demande du propriétaire).
  person: 'Ferid HELALI',
  whatsapp: '21622457916',
  phoneDisplay: '+216 22 45 79 16',
  phoneHref: '+21622457916',
  email: 'helaliferid@gmail.com',
  hours: '', // TODO: أوقات العمل، مثلاً «من الاثنين إلى السبت، 8:00 – 18:00» (مخفية ما دامت فارغة)
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  general: 'السلام عليكم، أرغب في معرفة المزيد عن برنامج مساعد القاضي.',
  buy: 'السلام عليكم، أرغب في اقتناء برنامج مساعد القاضي بالسعر الترويجي (178.500 د.ت).',
  install: 'السلام عليكم، أحتاج إلى مساعدة في تثبيت برنامج مساعد القاضي أو تفعيله.',
  demo: 'السلام عليكم، أرغب في عرض توضيحي لبرنامج مساعد القاضي.',
};

// السعر: يُعرض بالدينار التونسي، شامل الأداء على القيمة المضافة (TTC) فقط.
export const offer = {
  priceTtc: '178.500',
  priceRegularTtc: '255.000', // prix normal TTC ; 178.500 = −30 % pour les premiers utilisateurs
  discount: '30%',
  currency: 'د.ت',
  note: 'السعر شامل للأداءات — رخصة دائمة لحاسوب واحد',
  promo: 'خصم 30% للمستخدمين الأوائل',
  features: [
    'رخصة دائمة: رقم تسلسلي يفعّل البرنامج نهائياً',
    'عدد غير محدود من المستخدمين (القاضي، كاتب الجلسة…)',
    'كل تحديثات الإصدار 1.x مجاناً',
    'يعمل دون إنترنت، والبيانات على حاسوبك فقط',
    'التسع وثائق الرسمية بصيغة PDF وللطباعة',
    'مساعدة في التثبيت والتفعيل عن بعد',
  ],
};

// استقبال الملاحظات: موقع ثابت (Render لا يحفظ شيئاً)، فالنموذج يُرسَل مباشرة إلى خدمة Web3Forms
// التي تحوّله إلى بريد صاحب الموقع. مفتاح الوصول عام بطبيعته (يُطلب مجاناً من web3forms.com بإدخال البريد
// المستقبِل، ولا يكشف هذا البريد). ما دام المفتاح فارغاً، يفتح الزر برنامج البريد لدى الزائر برسالة جاهزة.
export const feedback = {
  web3formsKey: 'e6780bef-1f80-41d9-acbe-9f233413e1d6', // مفتاح عام بطبيعته (بريد الاستقبال محفوظ لدى Web3Forms)
  endpoint: 'https://api.web3forms.com/submit',
  fallbackMailto: '', // vide : l'adresse de réception est gérée par Web3Forms, jamais publiée
  subject: 'ملاحظة من موقع مساعد القاضي',
};

// فيديوهات YouTube (بالعربية). يكفي وضع معرّف الفيديو (الجزء بعد v= في الرابط) ليظهر؛ وإلا تظهر بطاقة «قريباً».
// لا يُحمَّل أي شيء من YouTube قبل أن يضغط الزائر على «تشغيل» (youtube-nocookie.com).
export const videos = [
  { id: '', title: 'جولة في البرنامج في دقيقتين', description: 'من جدول الجلسة إلى طباعة الرول ولوحة القيادة.', featured: true },
  { id: '', title: 'التثبيت والتفعيل بالرقم التسلسلي', description: 'تحميل البرنامج، تثبيته، وإدخال الرقم التسلسلي.' },
  { id: '', title: 'إضافة قضية والبحث عنها', description: 'بطاقة القضية، الأطراف، الإجراءات.' },
  { id: '', title: 'جلسة اليوم: التأخير F2 والحجز F3', description: 'تسجيل قرارات الجلسة في ثوانٍ.' },
  { id: '', title: 'طباعة الرول والوثائق التسع', description: 'المعاينة، الطباعة، والحفظ بصيغة PDF.' },
  { id: '', title: 'الإعدادات والنسخ الاحتياطي', description: 'المحاكم والدوائر، الترويسة، قاعدة البيانات.' },
];

export const team = [
  {
    name: 'لزهر اللطاوي',
    latin: 'Lazhar LATAOUI',
    role: 'صاحب فكرة البرنامج ومؤلفه',
    line: '', // TODO: جملة بكلماته (مخفية ما دامت فارغة)
    photo: '', // TODO: '/team/lazhar.webp' (مربعة، 400 بكسل على الأقل) — يظهر حرف أول بدلها
    contactName: '',
    email: 'chadiadem@gmail.com',
    phoneDisplay: '',
    phoneHref: '',
  },
  {
    name: 'Alfa Computers & Consulting',
    latin: '',
    role: 'التطوير والملكية الفكرية والدعم',
    line: 'نطوّر البرنامج ونرافق مستعمليه في التثبيت والتفعيل والتحديث.',
    photo: '',
    contactName: 'Ferid HELALI',
    email: 'helaliferid@gmail.com',
    phoneDisplay: '+216 22 45 79 16',
    phoneHref: '+21622457916',
  },
];
