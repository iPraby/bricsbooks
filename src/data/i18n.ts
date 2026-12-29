import { BricsCountry, BricsLanguage, PrimarySection, UserRole } from "@/types/brics";

export interface LanguageOption {
  code: BricsLanguage;
  label: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "EN", nativeName: "English", flag: "🌐", dir: "ltr" },
  { code: "hi", label: "HI", nativeName: "हिन्दी", flag: "🇮🇳", dir: "ltr" },
  { code: "zh", label: "ZH", nativeName: "中文", flag: "🇨🇳", dir: "ltr" },
  { code: "ru", label: "RU", nativeName: "Русский", flag: "🇷🇺", dir: "ltr" },
  { code: "pt", label: "PT", nativeName: "Português", flag: "🇧🇷", dir: "ltr" },
  { code: "ar", label: "AR", nativeName: "العربية", flag: "🇦🇪", dir: "rtl" },
];

export interface UiTranslation {
  superApp: string;
  tagline: string;
  searchPlaceholder: string;
  searchMobilePlaceholder: string;
  aiLabel: string;
  demoTours: string;
  skipToContent: string;
  settings: string;
  notifications: string;
  cart: string;
  greeting: string;
  close: string;
  clear: string;
  printPdf: string;
  downloadJson: string;
  markAllRead: string;
  resetDemo: string;
  commandKHint: string;
  languageLabel: string;
  appearanceLabel: string;
  activityAlerts: string;
  emptyCart: string;
  nav: Record<PrimarySection, { label: string; sublabel: string }>;
  roles: Record<UserRole, string>;
  roleFocus: Record<UserRole, string>;
}

export const UI_TRANSLATIONS: Record<BricsLanguage, UiTranslation> = {
  en: {
    superApp: "SUPER-APP",
    tagline: "Social • Trade • AI News • Academy • ID • Pay",
    searchPlaceholder: "AI Search across posts, B2B/B2C, news, courses, deals...",
    searchMobilePlaceholder: "Search posts, products, news, courses...",
    aiLabel: "BricsAI",
    demoTours: "Demo Tours",
    skipToContent: "Skip to main content",
    settings: "Prototype Settings",
    notifications: "Open Notifications",
    cart: "Open Cart",
    greeting: "Namaste",
    close: "Close",
    clear: "Clear",
    printPdf: "Print / Save PDF",
    downloadJson: "Download JSON",
    markAllRead: "Mark all read",
    resetDemo: "Reset All Demo Data to Defaults",
    commandKHint: "⌘K",
    languageLabel: "Language / भाषा / 语言",
    appearanceLabel: "Appearance (System / Light / Dark)",
    activityAlerts: "Activity & Alerts",
    emptyCart: "Your cart is empty. Browse B2C Retail in Commerce!",
    nav: {
      social: { label: "BricsStream", sublabel: "Social • BricsMeet • Chat" },
      commerce: { label: "BricsMart & Trade", sublabel: "Retail B2C • Wholesale B2B" },
      news: { label: "BricsPulse", sublabel: "Bias Radar • AI Fact-Check" },
      courses: { label: "BricsLearn", sublabel: "Academy • AI Tutor" },
      investors: { label: "BricsVentures", sublabel: "Investors • Deal Rooms" },
      life: { label: "BricsLife", sublabel: "Care • Flights • Weddings" },
      gov: { label: "BricsGov", sublabel: "Tenders • Customs • Visas" },
      identity: { label: "BricsID & Pay", sublabel: "Digital ID • BricsPay" },
    },
    roles: {
      Citizen: "Citizen",
      Merchant: "Merchant",
      Educator: "Educator",
      Investor: "Investor",
      Government: "Government",
    },
    roleFocus: {
      Citizen: "Social networking, cultural exchange, BricsCare & BricsTrip.",
      Merchant: "Export-Import AI Rating, BricsTrade RFQs & BricsFreight.",
      Educator: "Open Faculty Studio, AI 6-lang dubs & Live Campus.",
      Investor: "AI Due-Diligence, Deal Rooms & BricsMeet Pitch Rooms.",
      Government: "G2B Tenders, e-Visa & Customs approvals, & Townhalls.",
    },
  },
  hi: {
    superApp: "सुपर-ऐप",
    tagline: "सोशल • व्यापार • AI समाचार • शिक्षा • ID • भुगतान",
    searchPlaceholder: "पोस्ट, उत्पाद, समाचार, कोर्स और डील खोजें...",
    searchMobilePlaceholder: "पोस्ट, उत्पाद, समाचार खोजें...",
    aiLabel: "ब्रिक्स AI",
    demoTours: "डेमो टूर",
    skipToContent: "मुख्य सामग्री पर जाएं",
    settings: "प्रोटोटाइप सेटिंग्स",
    notifications: "सूचनाएं खोलें",
    cart: "कार्ट खोलें",
    greeting: "नमस्ते",
    close: "बंद करें",
    clear: "साफ़ करें",
    printPdf: "प्रिंट / PDF सहेजें",
    downloadJson: "JSON डाउनलोड",
    markAllRead: "सभी पढ़ा हुआ मानें",
    resetDemo: "सभी डेमो डेटा रीसेट करें",
    commandKHint: "⌘K",
    languageLabel: "भाषा (Language)",
    appearanceLabel: "थीम (सिस्टम / लाइट / डार्क)",
    activityAlerts: "गतिविधि और अलर्ट",
    emptyCart: "आपका कार्ट खाली है। ब्रिक्समार्ट में खरीदारी करें!",
    nav: {
      social: { label: "ब्रिक्स स्ट्रीम", sublabel: "सोशल • मीट • चैट" },
      commerce: { label: "ब्रिक्स मार्ट व ट्रेड", sublabel: "खुदरा B2C • थोक B2B" },
      news: { label: "ब्रिक्स पल्स", sublabel: "बायस रडार • AI फ़ैक्ट-चेक" },
      courses: { label: "ब्रिक्स लर्न", sublabel: "डिजिटल यूनिवर्सिटी • AI" },
      investors: { label: "ब्रिक्स वेंचर्स", sublabel: "निवेशक • डील रूम" },
      life: { label: "ब्रिक्स लाइफ़", sublabel: "अस्पताल • उड़ान • विवाह" },
      gov: { label: "ब्रिक्स गव", sublabel: "टेंडर • कस्टम • वीज़ा" },
      identity: { label: "ब्रिक्स ID व पे", sublabel: "डिजिटल ID • ब्रिक्स पे" },
    },
    roles: {
      Citizen: "नागरिक",
      Merchant: "व्यापारी",
      Educator: "शिक्षक",
      Investor: "निवेशक",
      Government: "सरकार",
    },
    roleFocus: {
      Citizen: "सोशल नेटवर्किंग, सांस्कृतिक आदान-प्रदान, ब्रिक्सकेयर व ब्रिक्सट्रिप।",
      Merchant: "निर्यात-आयात AI रेटिंग, ब्रिक्सट्रेड RFQ और ब्रिक्सफ़्रेट।",
      Educator: "ओपन फैकल्टी स्टूडियो, 6-भाषा AI डबिंग और लाइव कैंपस।",
      Investor: "AI ड्यू-डिलिजेंस, डील रूम और ब्रिक्समीट पिच रूम।",
      Government: "G2B टेंडर, ई-वीज़ा व कस्टम मंज़ूरी और टाउनहॉल।",
    },
  },
  zh: {
    superApp: "超级应用",
    tagline: "社交 • 贸易 • AI新闻 • 学院 • 身份 • 支付",
    searchPlaceholder: "AI搜索帖子、B2B/B2C、新闻、课程、交易...",
    searchMobilePlaceholder: "搜索帖子、产品、新闻、课程...",
    aiLabel: "金砖AI",
    demoTours: "导览模式",
    skipToContent: "跳至主要内容",
    settings: "原型设置",
    notifications: "打开通知",
    cart: "打开购物车",
    greeting: "你好",
    close: "关闭",
    clear: "清空",
    printPdf: "打印 / 保存PDF",
    downloadJson: "下载JSON",
    markAllRead: "全部已读",
    resetDemo: "重置全部演示数据",
    commandKHint: "⌘K",
    languageLabel: "界面语言",
    appearanceLabel: "外观（系统 / 浅色 / 深色）",
    activityAlerts: "动态与提醒",
    emptyCart: "购物车为空，快去金砖商城逛逛吧！",
    nav: {
      social: { label: "金砖社区", sublabel: "社交 • 会议 • 聊天" },
      commerce: { label: "金砖商城与贸易", sublabel: "零售 B2C • 批发 B2B" },
      news: { label: "金砖脉搏", sublabel: "立场雷达 • AI核查" },
      courses: { label: "金砖学堂", sublabel: "数字大学 • AI导师" },
      investors: { label: "金砖创投", sublabel: "投资人 • 交易室" },
      life: { label: "金砖生活", sublabel: "医疗 • 航班 • 婚礼" },
      gov: { label: "金砖政务", sublabel: "招标 • 海关 • 签证" },
      identity: { label: "金砖ID与支付", sublabel: "数字身份 • 本币钱包" },
    },
    roles: {
      Citizen: "公民",
      Merchant: "商户",
      Educator: "讲师",
      Investor: "投资人",
      Government: "政务",
    },
    roleFocus: {
      Citizen: "社交互动、文化交流、跨境医疗与旅行规划。",
      Merchant: "AI进出口评级、B2B询价与跨境物流。",
      Educator: "开放课程工作室、6语种AI配音与直播课堂。",
      Investor: "AI尽调评分、项目交易室与路演直播。",
      Government: "政府采购招标、电子签证与海关审批。",
    },
  },
  ru: {
    superApp: "СУПЕР-ПРИЛОЖЕНИЕ",
    tagline: "Сеть • Торговля • AI Новости • Академия • ID • Кошелёк",
    searchPlaceholder: "AI поиск по постам, B2B/B2C, новостям, курсам...",
    searchMobilePlaceholder: "Поиск постов, товаров, новостей...",
    aiLabel: "BricsAI",
    demoTours: "Демо-туры",
    skipToContent: "Перейти к содержимому",
    settings: "Настройки прототипа",
    notifications: "Открыть уведомления",
    cart: "Открыть корзину",
    greeting: "Здравствуйте",
    close: "Закрыть",
    clear: "Очистить",
    printPdf: "Печать / PDF",
    downloadJson: "Скачать JSON",
    markAllRead: "Прочитать все",
    resetDemo: "Сбросить демо-данные",
    commandKHint: "⌘K",
    languageLabel: "Язык интерфейса",
    appearanceLabel: "Тема (Система / Светлая / Тёмная)",
    activityAlerts: "События и уведомления",
    emptyCart: "Корзина пуста. Загляните в BricsMart!",
    nav: {
      social: { label: "BricsStream", sublabel: "Сеть • Встречи • Чат" },
      commerce: { label: "BricsMart и Trade", sublabel: "Розница B2C • Опт B2B" },
      news: { label: "BricsPulse", sublabel: "Радар мнений • AI проверка" },
      courses: { label: "BricsLearn", sublabel: "Университет • AI тьютор" },
      investors: { label: "BricsVentures", sublabel: "Инвесторы • Сделки" },
      life: { label: "BricsLife", sublabel: "Клиники • Рейсы • Свадьбы" },
      gov: { label: "BricsGov", sublabel: "Тендеры • Таможня • Визы" },
      identity: { label: "BricsID и Pay", sublabel: "Цифровой ID • BricsPay" },
    },
    roles: {
      Citizen: "Гражданин",
      Merchant: "Экспортёр",
      Educator: "Преподаватель",
      Investor: "Инвестор",
      Government: "Госструктура",
    },
    roleFocus: {
      Citizen: "Сообщество, культурный обмен, медицина и поездки.",
      Merchant: "AI-рейтинг экспорта, B2B RFQ и логистика.",
      Educator: "Студия курсов, 6-язычный AI дубляж и эфиры.",
      Investor: "AI due-diligence, комнаты сделок и питчи.",
      Government: "G2B тендеры, е-визы, таможня и городские форумы.",
    },
  },
  pt: {
    superApp: "SUPER-APP",
    tagline: "Social • Comércio • Notícias IA • Academia • ID • Pay",
    searchPlaceholder: "Busca IA em posts, B2B/B2C, notícias, cursos...",
    searchMobilePlaceholder: "Buscar posts, produtos, notícias...",
    aiLabel: "BricsAI",
    demoTours: "Tours Demo",
    skipToContent: "Ir para o conteúdo principal",
    settings: "Configurações do Protótipo",
    notifications: "Abrir Notificações",
    cart: "Abrir Carrinho",
    greeting: "Olá",
    close: "Fechar",
    clear: "Limpar",
    printPdf: "Imprimir / PDF",
    downloadJson: "Baixar JSON",
    markAllRead: "Marcar todas lidas",
    resetDemo: "Restaurar Dados Demo",
    commandKHint: "⌘K",
    languageLabel: "Idioma",
    appearanceLabel: "Aparência (Sistema / Claro / Escuro)",
    activityAlerts: "Atividade e Alertas",
    emptyCart: "Seu carrinho está vazio. Explore o BricsMart!",
    nav: {
      social: { label: "BricsStream", sublabel: "Social • BricsMeet • Chat" },
      commerce: { label: "BricsMart & Trade", sublabel: "Varejo B2C • Atacado B2B" },
      news: { label: "BricsPulse", sublabel: "Radar de Viés • Checagem IA" },
      courses: { label: "BricsLearn", sublabel: "Universidade • Tutor IA" },
      investors: { label: "BricsVentures", sublabel: "Investidores • Deal Rooms" },
      life: { label: "BricsLife", sublabel: "Saúde • Voos • Casamentos" },
      gov: { label: "BricsGov", sublabel: "Licitações • Alfândega • Vistos" },
      identity: { label: "BricsID & Pay", sublabel: "ID Digital • BricsPay" },
    },
    roles: {
      Citizen: "Cidadão",
      Merchant: "Comerciante",
      Educator: "Educador",
      Investor: "Investidor",
      Government: "Governo",
    },
    roleFocus: {
      Citizen: "Rede social, troca cultural, saúde e viagens BRICS+.",
      Merchant: "Nota IA de exportação, RFQs B2B e logística.",
      Educator: "Estúdio aberto, dublagem IA em 6 idiomas e campus.",
      Investor: "Due-diligence IA, deal rooms e pitch ao vivo.",
      Government: "Licitações G2B, e-Visa, alfândega e audiências.",
    },
  },
  ar: {
    superApp: "التطبيق الشامل",
    tagline: "اجتماعي • تجارة • أخبار الذكاء • أكاديمية • هوية • دفع",
    searchPlaceholder: "بحث ذكي في المنشورات والمنتجات والأخبار والدورات...",
    searchMobilePlaceholder: "ابحث في المنشورات والمنتجات...",
    aiLabel: "ذكاء بريكس",
    demoTours: "جولات العرض",
    skipToContent: "انتقل إلى المحتوى الرئيسي",
    settings: "إعدادات النموذج",
    notifications: "فتح الإشعارات",
    cart: "فتح السلة",
    greeting: "مرحباً",
    close: "إغلاق",
    clear: "مسح",
    printPdf: "طباعة / حفظ PDF",
    downloadJson: "تنزيل JSON",
    markAllRead: "تحديد الكل كمقروء",
    resetDemo: "إعادة ضبط البيانات التجريبية",
    commandKHint: "⌘K",
    languageLabel: "اللغة",
    appearanceLabel: "المظهر (النظام / فاتح / داكن)",
    activityAlerts: "النشاط والتنبيهات",
    emptyCart: "سلتك فارغة. تصفح سوق بريكس مارت!",
    nav: {
      social: { label: "بريكس ستريم", sublabel: "اجتماعي • اجتماعات • دردشة" },
      commerce: { label: "بريكس مارت وتريد", sublabel: "تجزئة B2C • جملة B2B" },
      news: { label: "بريكس بالس", sublabel: "رادار التحيز • تحقق ذكي" },
      courses: { label: "بريكس ليرن", sublabel: "جامعة رقمية • معلم ذكي" },
      investors: { label: "بريكس فينتشرز", sublabel: "مستثمرون • غرف الصفقات" },
      life: { label: "بريكس لايف", sublabel: "مستشفيات • رحلات • أعراس" },
      gov: { label: "بريكس غوف", sublabel: "مناقصات • جمارك • تأشيرات" },
      identity: { label: "هوية ومحفظة بريكس", sublabel: "الهوية الرقمية • الدفع" },
    },
    roles: {
      Citizen: "مواطن",
      Merchant: "تاجر",
      Educator: "معلم",
      Investor: "مستثمر",
      Government: "جهة حكومية",
    },
    roleFocus: {
      Citizen: "تواصل اجتماعي وتبادل ثقافي ورعاية صحية وسفر.",
      Merchant: "تقييم التصدير بالذكاء الاصطناعي وطلبات التسعير والشحن.",
      Educator: "استوديو الدورات وترجمة فورية بست لغات وحرم مباشر.",
      Investor: "تدقيق الصفقات بالذكاء الاصطناعي وغرف العروض المباشرة.",
      Government: "مناقصات حكومية وتأشيرات إلكترونية وموافقات جمركية.",
    },
  },
};

export function getTranslations(lang: BricsLanguage): UiTranslation {
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS.en;
}

export function getLanguageDir(lang: BricsLanguage): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}

export interface BricsFestival {
  id: string;
  name: string;
  country: BricsCountry;
  date: string;
  greeting: string;
  tripStyle: string;
  accent: string;
}

export const BRICS_FESTIVALS: BricsFestival[] = [
  {
    id: "fest-1",
    name: "Diwali Festival of Lights",
    country: "India",
    date: "Oct / Nov",
    greeting: "Shubh Deepavali!",
    tripStyle: "Food & Festivals",
    accent: "from-amber-500/20 to-orange-500/15",
  },
  {
    id: "fest-2",
    name: "Spring Festival (Lunar New Year)",
    country: "China",
    date: "Jan / Feb",
    greeting: "Xīnnián Kuàilè!",
    tripStyle: "Cultural & Heritage",
    accent: "from-rose-500/20 to-red-500/15",
  },
  {
    id: "fest-3",
    name: "Rio Carnival & Samba",
    country: "Brazil",
    date: "Feb / Mar",
    greeting: "Bom Carnaval!",
    tripStyle: "Food & Festivals",
    accent: "from-emerald-500/20 to-yellow-500/15",
  },
  {
    id: "fest-4",
    name: "Maslenitsa & Winter Arts",
    country: "Russia",
    date: "Feb / Mar",
    greeting: "S Maslenitsey!",
    tripStyle: "Cultural & Heritage",
    accent: "from-sky-500/20 to-indigo-500/15",
  },
  {
    id: "fest-5",
    name: "Eid Al-Fitr Cultural Nights",
    country: "UAE",
    date: "Mar / Apr",
    greeting: "Eid Mubarak!",
    tripStyle: "Spiritual & Wellness",
    accent: "from-teal-500/20 to-emerald-500/15",
  },
  {
    id: "fest-6",
    name: "Heritage Day (Braai & Craft)",
    country: "South Africa",
    date: "Sep 24",
    greeting: "Happy Heritage Day!",
    tripStyle: "Eco & Wildlife",
    accent: "from-fuchsia-500/20 to-amber-500/15",
  },
];
