/* ---------- ستة ميادين ---------- */
export const domains = [
  { t: "التفكير الطبي", p: "نظرية جديدة مبتكرة تعمل على إصلاح التفكير وطرائقه على جميع المستويات: الناس، وواضعي المناهج، وراسمي السياسات، والإعلام في الشؤون الصحية." },
  { t: "المنطق والحوار والحجاج", p: "تدريب منظّم على تصحيح الاستدلال وقوة الحوار، من القواعد النظرية إلى الحِجاج الحي التطبيقي، جامعًا بين الأدوات التفكيرية والحجاجية وأهم المسائل التي تشغل أولًا عموم المثقفين ثم الباحثين والعلماء والدعاة وطلاب العلوم." },
  { t: "اللغة والبيان (التفكير والتعبير)", p: "حينما يغير البيان والتعبير من قوة التفكير. دقة العبارة هي أول دقة الفكرة." },
  { t: "التحقيق", p: "فحص الدعاوى قبل اعتمادها، في تفكيرٍ يضع النقاط على الحروف." },
  { t: "التجديد", p: "التجديد بالحقائق الأصلية، أو بطرائق تعليمها واستثمارها." },
  { t: "الدعوة", p: "التعريف بـ(الآمر) قبل التكليف بالأوامر: المنهجية الجامعة «الإيمان أولًا»." },
  { t: "النهضة", p: "الاستثمار العملي في ثلاثين نوعًا من أنواع التفكير المعروفة والمجددة والمبتكرة في تأسيس التفكير النهضوي ونشر مهاراته في الأمة، من أصغر عامل يتقن (النشر بالنقر) وإلى أكبر عالم متخصص، لكنه يحتاج مزيدَ صقلٍ في مهارات الفكر." },
  { t: "آفات التفكير", p: "دراسة الغباء وأنماط الخطأ الذهني: كيف تنشأ، وكيف نتّقيها في أنفسنا قبل غيرنا." },
];

export const standaloneFields = [
  {
    t: "نظرية التفكير اللغوي",
    p: "تجديد ثوري في طرائق تعليم العربية للناطقين بها وبغيرها.",
    quote: "قالوا عنها: «فتح عظيم لتحريك الجمود الفكري واللغوي على الساحة العربية».",
  },
];

export const now = {
  kicker: "الآن — سحابة التفكير",
  eyebrow: "الآن — الخدمات الحالية النشطة",
  dialogEyebrow: "الخدمة الحالية",
  detail: "التفاصيل",
  close: "إغلاق",
  closeCloud: "إغلاق النافذة",
  items: [
    {
      id: "psychosomatic",
      tone: "amber",
      title: "دورة الاضطرابات السيكوسوماتية",
      shortTitle: "الدورة",
      desc: "الدورة التي يحتاجها كل إنسان وأسرة في هذا العصر، للتخلص من المخاوف المفرطة من الأمراض.",
      meta: ["تسجيل مفتوح", "حجز مسبق", "عن بُعد"],
      href: "/contact?type=course",
      cta: "سجّل في الدورة",
    },
    {
      id: "open-medical",
      tone: "medical",
      title: "التواصل الطبي المفتوح",
      shortTitle: "التواصل الطبي",
      desc: "أول خدمة إبداعية على مستوى العالم، تقدّم الدعم العلمي والنفسي لضمان السيطرة على الأمراض.",
      meta: [],
      href: "/contact?type=medical",
      cta: "اطلب الخدمة",
      icon: "stethoscope",
    },
    {
      id: "thinking-consulting",
      tone: "royal",
      title: "خدمة الاستشارات التفكيرية",
      shortTitle: "الاستشارات التفكيرية",
      desc: "حلول جميع المشكلات من بوابة التفكير ومهاراته وطرح أخطائه",
      meta: [],
      href: "/contact?type=consulting",
      cta: "اطلب استشارة",
      icon: "brain",
    },
  ],
};

/* ============================================================
   tools/content.mjs — المصدر الوحيد لمحتوى الموقع
   ============================================================
   عدّل هذا الملف فقط ثم شغّل:  npm run build
   العناصر الموسومة بـ  TODO  هي الفراغات المخصّصة لملء المحتوى.
   ============================================================ */

export const site = {
  domain: "tfkir.net",
  origin: "https://tfkir.net",
  lang: "ar",
  dir: "rtl",
  locale: "ar_SA",
  themeColor: "#0b1530",
  tagline: "إصلاح التفكير مفتاح كل إصلاح",
  shortName: "تفكير.نت",
  publishedAt: "2025-12-09",
  updatedAt: "2026-10-31",
};

/* ---------- الوصف التعريفي (الفرضية المركزية) ---------- */
const HERO_LEAD = [
  "منصة فكرية وتدريبية يقودها الدكتور ياسر حسن: فكرتها المركزية هي: أن مشكلات الفرد والمجتمع والأمة والعالم تُحلّ حينما نصلح التفكير ونقوي مهاراته ونغير طرائقه وأنساقه.",
];

/* ---------- هوية الطبيب ---------- */
export const doctor = {
  nameAr: "الدكتور ياسر حسن",
  nameShort: "د. ياسر حسن",
  nameEn: "Dr. Yasser Hassan",
  initials: "ي ح",
  latinInitials: "YH",
  roleLine: "طبيب مفكر محقق مجدد مبتكر",
  title: "إصلاح التفكير مفتاح كل إصلاح",
  leadLines: HERO_LEAD,
  subtitle: HERO_LEAD.join(" "),
  portrait: "assets/img/doctor-yasser.jpg",
  email: "tafkiryas@gmail.com",
  emailPress: "tafkiryas@gmail.com",
  phone: "+905370468203",
  whatsapp: "+905370468203",
  city: "",
  country: "",
  timezone: "Asia/Riyadh",
  availability: "متاح للحوارات والدورات والتعاون الفكري والنهضوي التجديدي والابتكاري",
  specialties: [
    "التفكير الطبي",
    "المنطق والحوار والحجاج",
    "اللغة والبيان (التفكير والتعبير)",
    "التفكير اللغوي",
    "التحقيق والتجديد",
    "الدعوة والنهضة",
    "آفات التفكير",
  ],
  socials: {
    x: "",
    instagram: "https://www.instagram.com/dryaasirsyr",
    facebook: "https://www.facebook.com/dryaasir.syr",
    linkedin: "",
    youtube: "",
    telegram: "",
    whatsapp: "https://wa.me/905370468203",
    github: "",
    email: "tafkiryas@gmail.com",
  },
  socialOrder: ["email", "facebook", "instagram", "whatsapp", "x", "linkedin", "youtube", "telegram", "github"],
};

/* ---------- التنقل ---------- */
export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/about.html", label: "عن الدكتور" },
  { href: "/thinking.html", label: "التفكير الطبي" },
  { href: "/projects.html", label: "المشاريع" },
  { href: "/talks.html", label: "المحاضرات" },
  { href: "/links.html", label: "الروابط" },
  { href: "/contact.html", label: "اتصل بنا" },
];

/* ---------- الشريط المتحرك ---------- */
export const marquee = [
  "إصلاح التفكير مفتاح كل إصلاح",
  "السؤال الصحيح نصف التصحيح",
  "البحث قبل التبنّي",
];

/* ---------- مبادئ التفكير الطبي ---------- */
export const principles = [];

/* ---------- مسارات التفكير ---------- */
export const reasoning = [];

/* ---------- القيم ---------- */
export const values = [];

/* ---------- السيرة ---------- */
export const timeline = [];

/* ---------- المشاريع ---------- */
export const projects = [];

export const projectFilters = ["الكل", "منشور", "قيد التطوير", "فكرة"];

/* ---------- المحاضرات والحوارات ---------- */
export const talks = [];

export const talkTypes = ["الكل", "محاضرة", "حوار", "ورشة", "لقاء"];

/* ---------- صفحة الروابط ---------- */
export const linkGroups = [
  {
    title: "تواصل مباشر",
    key: "contact",
    links: [
      { name: "البريد الإلكتروني", desc: "tafkiryas@gmail.com", url: "mailto:tafkiryas@gmail.com", icon: "mail", primary: true },
      { name: "هاتف واتساب فريق المنصة", desc: "+905370468203 — رقم فريق المنصة، وليس رقمًا شخصيًا.", url: "https://wa.me/905370468203", icon: "whatsapp" },
      { name: "فيسبوك", desc: "dryaasir.syr", url: "https://www.facebook.com/dryaasir.syr", icon: "facebook" },
      { name: "إنستغرام", desc: "@dryaasirsyr", url: "https://www.instagram.com/dryaasirsyr", icon: "instagram" },
      { name: "نموذج التواصل", desc: "رسالة مباشرة من الموقع", url: "/contact", icon: "send" },
    ],
  },
  {
    title: "المنصة",
    key: "content",
    links: [
      { name: "التفكير الطبي", desc: "المنهجية والمبادئ", url: "/thinking", icon: "brain" },
      { name: "المشاريع", desc: "أدوات تُبنى", url: "/projects", icon: "spark" },
      { name: "المحاضرات", desc: "جلسات وحوارات", url: "/talks", icon: "mic" },
    ],
  },
];

/* ---------- أسئلة شائعة ---------- */
/* ---------- الفوتر ---------- */
export const footer = {
  tagline: "منصة فكرية وتدريبية يقودها الدكتور ياسر حسن: نظريات ومنهجيات ودورات في الطب والمنطق والحوار والحجاج واللغة والنهضة.",
  cols: [
    {
      title: "التنقل",
      links: [
        { label: "الرئيسية", href: "/" },
        { label: "عن الدكتور", href: "/about" },
        { label: "التفكير الطبي", href: "/thinking" },
      ],
    },
    {
      title: "المحتوى",
      links: [
        { label: "المشاريع", href: "/projects" },
        { label: "المحاضرات", href: "/talks" },
        { label: "الروابط", href: "/links" },
        { label: "اتصل بنا", href: "/contact" },
      ],
    },
    {
      title: "معلومات",
      links: [
        { label: "سياسة الخصوصية", href: "/privacy" },
        { label: "خريطة الموقع", href: "/sitemap.xml" },
      ],
    },
  ],
};