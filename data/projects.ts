export type CategoryType = 'الكل' | 'مواقع شركات' | 'متاجر إلكترونية' | 'تطبيقات ذكاء اصطناعي' | 'لوحات تحكم';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryType, 'الكل'>;
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  metrics: string;
  clientType: string;
  deliveryTime: string;
  features: string[];
  demoUrl: string;
  mockupTheme: {
    accent: string;
    bgGradient: string;
    badgeColor: string;
  };
}

export const CATEGORIES: CategoryType[] = [
  'الكل',
  'مواقع شركات',
  'متاجر إلكترونية',
  'تطبيقات ذكاء اصطناعي',
  'لوحات تحكم',
];

export const PROJECTS: Project[] = [
  {
    id: 'nextstore-ai',
    title: 'متجر نكست الذكي — NextStore AI',
    subtitle: 'منصة تجارة إلكترونية بالذكاء الاصطناعي مع توصيات فورية ودفع فوري',
    category: 'متاجر إلكترونية',
    shortDesc: 'متجر فائق السرعة يدعم البحث الدلالي الذكي، وسلة مشتريات فورية وتكامل تام مع بوابات الدفع الخليجية.',
    fullDesc: 'نظام متجر إلكتروني عالي الأداء مبني بأحدث تقنيات Next.js 15. يتضمن محرك توصيات ذكي مخصص لكل زائر بالاعتماد على الذكاء الاصطناعي، ونظام إدارة مخزون سريع مع دعم الدفع عبر Apple Pay وبطاقات مدى وStripe.',
    techStack: ['Next.js 15', 'OpenAI API', 'Tailwind CSS', 'Stripe', 'TypeScript'],
    metrics: 'سرعة تحميل 0.38 ثانية · زيادة التحويل +135%',
    clientType: 'علامات تجارية وتجارة تجزئة',
    deliveryTime: '7 - 10 أيام عمل',
    features: [
      'محرك اقتراحات وتوصيات ذكي يفهم تفضيلات المتسوق',
      'بوابة دفع مدمجة تدعم مدى، Apple Pay والبطاقات الائتمانية',
      'لوحة تحكم خفيفة وسريعة لتتبع الطلبات والمخزون في الوقت الفعلي',
      'تحسين كامل لمحركات البحث (SEO) مع صور فائقة الخفة'
    ],
    demoUrl: 'https://demo-nextstore.fastcode.dev',
    mockupTheme: {
      accent: '#06B6D4',
      bgGradient: 'from-cyan-950/40 via-zinc-900 to-black',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60',
    },
  },
  {
    id: 'roaa-corporate',
    title: 'منصة رؤى المؤسسية — Roaa Capital',
    subtitle: 'موقع تعريفي استراتيجي لشركات الاستثمار والاستشارات المالية',
    category: 'مواقع شركات',
    shortDesc: 'واجهة مؤسسية فاخرة تعكس الثقة والاحترافية بحركات هادئة ونظام حجز اجتماعات ومواعيد ذكي.',
    fullDesc: 'تصميم موقع مؤسسي عالي الفخامة للشركات الكبرى والمكاتب الاستشارية. يتميز بهندسة طباعية كوفية أصيلة، وقسم خاص بعرض الشركاء ودراسات الحالة بالأرقام، مع نموذج حجز استشارات مؤتمت بالكامل.',
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Calendar Sync', 'RTL Engine'],
    metrics: 'مؤشر أداء Google Lighthouse 99/100',
    clientType: 'شركات قابضة واستشارات استراتيجية',
    deliveryTime: '5 - 7 أيام عمل',
    features: [
      'تصميم كوفي وهندسي راقٍ يرسخ الهوية والاحترافية',
      'نظام جدولة وحجز استشارات متزامن مع تقويم Google',
      'معرض دراسات حالة تفاعلي يعرض مؤشرات النجاح ونسب العائد',
      'متوافق كلياً مع جميع الشاشات والهواتف الذكية'
    ],
    demoUrl: 'https://demo-roaa.fastcode.dev',
    mockupTheme: {
      accent: '#A855F7',
      bgGradient: 'from-purple-950/40 via-zinc-900 to-black',
      badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-800/60',
    },
  },
  {
    id: 'mediassist-ai',
    title: 'رفيق التشخيص الذكي — MediAssist AI',
    subtitle: 'تطبيق ويب ذكي لتحليل وتلخيص الفحوصات الطبية بالذكاء الاصطناعي',
    category: 'تطبيقات ذكاء اصطناعي',
    shortDesc: 'تطبيق فائق الدقة يتيح رفع التقارير الطبية والتحاليل لتلخيصها وشرح المصطلحات المعقدة بلغة عربية مبسطة.',
    fullDesc: 'تطبيق رائد في مجال الذكاء الاصطناعي الطبي المعاون. يقوم بقراءة صور التحاليل وتقارير المختبر بدقة فائقة باستخدام Vision Models، ويولد تقريراً تفاعلياً واضحاً مع توصيات الأسئلة التي يجب طرحها على الطبيب المعالج.',
    techStack: ['Gemini 2.5 Flash', 'Next.js App Router', 'Vector Search', 'Tailwind CSS'],
    metrics: 'تحليل فوري في أقل من 2 ثانية بدقة 98.4%',
    clientType: 'عيادات ومراكز طبية وتطبيقات صحية',
    deliveryTime: '10 - 14 يوم عمل',
    features: [
      'معالجة الصور والملفات الطبية وتحويلها لبيانات مهيكلة',
      'شرح مبسط للمصطلحات والتحاليل باللغة العربية الفصحى',
      'تشفير عالي وأمان صارم لحماية خصوصية بيانات المرضى',
      'تصدير فوري لتقرير الملخص بصيغة PDF أنيقة'
    ],
    demoUrl: 'https://demo-mediassist.fastcode.dev',
    mockupTheme: {
      accent: '#10B981',
      bgGradient: 'from-emerald-950/40 via-zinc-900 to-black',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
    },
  },
  {
    id: 'pulse-analytics',
    title: 'لوحة تحكم الأداء والمبيعات — Pulse Analytics',
    subtitle: 'دشبورد تنفيذي فوري لمعالجة مؤشرات الأداء والعمليات المالية',
    category: 'لوحات تحكم',
    shortDesc: 'لوحة تحكم تفاعلية مذهلة تدعم الرسوم البيانية اللحظية ومؤشرات النمو وأرقام المحاسبة الدقيقة.',
    fullDesc: 'دشبورد تحكم متكامل للرؤساء التنفيذيين ومديري العمليات. يعرض الرسوم البيانية لتدفقات الإيرادات، وتتبع الفرق، وتنبيهات الأداء المباشرة مع إمكانية تصفية البيانات وتصدير تقارير Excel وPDF بضغطة واحدة.',
    techStack: ['React 19', 'Next.js', 'Tailwind CSS', 'Recharts/SVG', 'PostgreSQL Ready'],
    metrics: 'معالجة 50 ألف حركة في الوقت الحقيقي دون تباطؤ',
    clientType: 'شركات تقنية ومؤسسات تجارية',
    deliveryTime: '7 - 12 يوم عمل',
    features: [
      'أرقام جدولية دقيقة (Tabular Figures) متوافقة مع الحسابات المالية',
      'مخططات بيانية تفاعلية تدعم الفلترة الزمنية الفورية',
      'نظام صلاحيات متقدم (مدير، محاسب، موظف عمليات)',
      'وضع داكن أصيل مصمم لتقليل إجهاد العين لفرق العمل'
    ],
    demoUrl: 'https://demo-pulse.fastcode.dev',
    mockupTheme: {
      accent: '#3B82F6',
      bgGradient: 'from-blue-950/40 via-zinc-900 to-black',
      badgeColor: 'text-blue-400 bg-blue-950/60 border-blue-800/60',
    },
  },
  {
    id: 'masar-logistics',
    title: 'منصة مسار اللوجستية — Masar Global',
    subtitle: 'بوابة متكاملة لإدارة الأسطول والشحنات وتتبع المسارات الحية',
    category: 'مواقع شركات',
    shortDesc: 'منصة ويب متقدمة لشركات النقل واللوجستيات مع نظام تتبع خرائط تفاعلي وحساب تكاليف الشحن.',
    fullDesc: 'حل برمجي مؤسسي شامل صُمم لشركات الشحن والخدمات اللوجستية في منطقة الشرق الأوسط. يشمل حاسبة تكاليف شحن فورية، وبوابة تتبع رقمية للعملاء، وصفحات خدمات مفصلة تستهدف تحويل الاستفسارات إلى عقود توريد.',
    techStack: ['Next.js 15', 'Tailwind CSS', 'Interactive Maps', 'REST APIs', 'Lucide'],
    metrics: 'تقليص وقت إصدار عروض الأسعار بنسبة 70%',
    clientType: 'شركات الشحن والخدمات اللوجستية',
    deliveryTime: '8 - 12 يوم عمل',
    features: [
      'نظام تتبع مباشر للشحنات برقم البوليصة دون الحاجة لتسجيل دخول',
      'حاسبة تقديرية فورية لأسعار الشحن البري والبحري والجوي',
      'دعم كامل للغتين العربية والإنجليزية مع معمارية RTL نقية',
      'بوابة عملاء لتنزيل الفواتير وبوالص الشحن المعتمدة'
    ],
    demoUrl: 'https://demo-masar.fastcode.dev',
    mockupTheme: {
      accent: '#F59E0B',
      bgGradient: 'from-amber-950/40 via-zinc-900 to-black',
      badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
    },
  },
  {
    id: 'apex-chat-agent',
    title: 'مساعد خدمة العملاء الذكي — Apex Agent',
    subtitle: 'وكيل محادثة بالذكاء الاصطناعي مدرب على وثائق الشركة مع ربط واتساب',
    category: 'تطبيقات ذكاء اصطناعي',
    shortDesc: 'مساعد محادثة فوري يجيب على استفسارات عملائك على مدار الساعة بلغة طبيعية ولهجة تناسب علامتك.',
    fullDesc: 'تطبيق ويب ونظام ذكاء اصطناعي محادث مخصص للشركات والمتاجر. يتدرب تلقائياً على ملفات PDF، الأسئلة الشائعة، وقاعدة المعرفة الخاصة بك ليجيب على العملاء فوراً باللغة العربية الفصحى أو اللهجات المحلية، مع تحويل المحادثات المعقدة للموظفين البشريين.',
    techStack: ['Gemini 2.5 Flash', 'RAG Embeddings', 'Next.js App Router', 'WhatsApp Cloud API'],
    metrics: 'أتمتة 84% من استفسارات الدعم الفني بمعدل رضا 4.9/5',
    clientType: 'متاجر، جامعات، وشركات الخدمات',
    deliveryTime: '5 - 9 أيام عمل',
    features: [
      'فهم عميق للهجات العربية المختلفة والأسئلة غير المباشرة',
      'ربط فوري بقاعدة المعرفة وتحديث المعلومات بملفات PDF بسيطة',
      'تكامل مباشر مع WhatsApp Business وواجهة الموقع',
      'لوحة تحليل جودة المحادثات ونقاط اهتمام العملاء الأكثر تكراراً'
    ],
    demoUrl: 'https://demo-apexchat.fastcode.dev',
    mockupTheme: {
      accent: '#EC4899',
      bgGradient: 'from-pink-950/40 via-zinc-900 to-black',
      badgeColor: 'text-pink-400 bg-pink-950/60 border-pink-800/60',
    },
  },
];
