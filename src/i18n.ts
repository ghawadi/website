export type Lang = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export const CONTACT_EMAIL = 'contact@ghawadi.com';
export const SUPPORT_EMAIL = 'support@ghawadi.com';
export const GITHUB_URL = 'https://github.com/ghawadi';
export const TAHBEER_URL = 'https://tahbeer.ghawadi.com';
export const MAYDAN_URL = 'https://maydan.ghawadi.com';

const en = {
  meta: {
    title: 'Ghawadi — Software, Apps & Digital Experiences',
    description:
      'Ghawadi (غوادي) is a technology company building web platforms, iOS and Android apps, custom ERP and CRM software, and thoughtful UI/UX for ambitious organizations.',
  },
  brand: {
    name: 'Ghawadi',
    nativeName: 'غوادي',
    tagline: 'Software that feels alive.',
  },
  preloader: {
    presents: 'Ghawadi Studio presents',
    tagline: 'Lights. Camera. Code.',
    loading: 'Loading experience',
  },
  nav: {
    services: 'Services',
    products: 'Products',
    process: 'Process',
    contact: 'Contact',
    startProject: 'Start a project',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Ghawadi — home',
    language: 'Language',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    readingProgress: 'Reading progress',
  },
  hero: {
    badge: 'Ghawadi Studio · Software, apps & experience',
    titleLines: ['We build', 'software that', '*feels alive.*'],
    subtitle:
      'From interactive web platforms and mobile apps to tailor-made ERP and CRM systems, we turn ambitious ideas into digital products people love to use.',
    primaryCta: 'Start your project',
    scrollCue: 'Scroll to play',
    stage: {
      eyebrow: 'Ghawadi Studio',
      live: 'Live',
      title: 'From idea to launch',
      steps: ['Discover', 'Design', 'Build', 'Launch'],
      readiness: 'Launch readiness',
      readinessValue: '100%',
      codeFile: 'ship.ts',
      deployed: 'Deployed to production',
      designChip: 'UI/UX · Research → Prototype',
      platforms: 'iOS · Android · Web',
      previewLabel: 'An illustrated preview of a Ghawadi product workspace',
    },
  },
  film: {
    watch: 'Watch the film',
    eyebrow: 'The Ghawadi Film',
    nowShowing: 'Now showing',
    scene: 'Scene',
    take: 'Take 01',
    premiere: 'Premiere',
    production: 'A Ghawadi Studio production',
    play: 'Play film',
    pause: 'Pause film',
    replay: 'Replay film',
    close: 'Close film',
    progressLabel: 'Film progress',
    startProject: 'Start your project',
    scenes: [
      {
        id: 'spark',
        kicker: 'Scene 01 — Spark',
        title: 'Every idea starts *in the dark.*',
        line: 'A blank page. A quiet room. Then a single thought appears.',
      },
      {
        id: 'design',
        kicker: 'Scene 02 — Design',
        title: 'We shape *how it feels.*',
        line: 'Research becomes wireframes. Wireframes become interfaces that simply click.',
      },
      {
        id: 'build',
        kicker: 'Scene 03 — Build',
        title: 'We engineer *how it works.*',
        line: 'Clean architecture, thoughtful code and tests that let you move with confidence.',
      },
      {
        id: 'launch',
        kicker: 'Scene 04 — Launch',
        title: 'Then we *send it into the world.*',
        line: 'Shipped, measured and refined — built to keep moving long after launch.',
      },
      {
        id: 'finale',
        kicker: 'Scene 05 — Ghawadi',
        title: 'Software that *feels alive.*',
        line: 'Web platforms, mobile apps, custom systems and interfaces — crafted by one team.',
      },
    ],
  },
  marquee: [
    'Web Platforms',
    'iOS & Android Apps',
    'Custom Software',
    'ERP Systems',
    'CRM Platforms',
    'UI/UX Design',
    'User Research',
    'Prototyping',
    'Product Strategy',
  ],
  manifesto: {
    label: '01 — Our belief',
    statement:
      'Great software should feel less like software — and more like *momentum.* We unite strategy, design and engineering to turn complex challenges into products that feel effortless, look *unforgettable* and move business forward.',
    asideTitle: 'One team. Three crafts. Zero gaps.',
    asideBody:
      "You don't need to coordinate three vendors. From the first workshop to the final deploy, Ghawadi works as one integrated team — with one shared standard for everything we ship.",
  },
  services: {
    label: '02 — What we do',
    title: 'Everything your product needs to *come alive.*',
    description:
      "Whether you're launching from zero or scaling an established operation, we cover the journey end to end — from the first click to the final deploy.",
    cta: 'Discuss this service',
    items: [
      {
        id: 'apps',
        number: '01',
        title: 'Web & Mobile App Development',
        description:
          'Interactive web platforms plus native and cross-platform apps for iOS and Android — fast, reliable and designed to feel at home on every screen.',
        chips: ['Web platforms', 'iOS & Android', 'Cross-platform', 'Interactive experiences'],
        labels: ['Web', 'iOS', 'Android'],
        mailSubject: 'Project inquiry — Web & Mobile App Development',
      },
      {
        id: 'custom',
        number: '02',
        title: 'Custom Software Development',
        description:
          'Purpose-built systems shaped around how your teams actually work — from ERP and CRM platforms to the operational workflows that set you apart.',
        chips: ['ERP systems', 'CRM platforms', 'Tailored workflows', 'Built to scale'],
        labels: ['ERP', 'CRM', 'Operations'],
        mailSubject: 'Project inquiry — Custom Software Development',
      },
      {
        id: 'design',
        number: '03',
        title: 'UI/UX Design',
        description:
          'We begin with real user research, shape ideas through prototypes and craft intuitive interfaces that turn first-time visitors into loyal users.',
        chips: ['User research', 'Prototyping', 'Interface design', 'Design systems'],
        labels: ['Research', 'Prototype', 'Interface'],
        mailSubject: 'Project inquiry — UI/UX Design',
      },
    ],
  },
  products: {
    label: '03 — Products',
    title: 'Two products. Two worlds. One *obsession with craft.*',
    description:
      "We don't only build for clients — we build for ourselves too. Tahbeer and Maydan are living proof of how we think, design and engineer.",
    urlLabel: 'Visit site',
    externalHint: 'opens in a new tab',
    items: [
      {
        id: 'tahbeer',
        number: '01',
        category: 'Audio platform · Arabic-first',
        name: 'Tahbeer',
        nativeName: 'تحبير',
        tagline: 'Authentic voices, carefully curated.',
        description:
          'An Arabic-first, fully bilingual library for Quran recitations, nasheeds, adhan, duaa and more. Editorial curation, synced lyrics, a Mushaf reader and independently verifiable provenance come together in one calm, beautiful listening experience.',
        bullets: [
          'Curated library of Quran recitations, nasheeds, adhan, duaa and more',
          'Synced lyrics, Mushaf reader and hadith browser',
          'Verifiable provenance on every published recording',
        ],
        chips: ['Quran', 'Nasheeds', 'Adhan', 'Duaa'],
        url: TAHBEER_URL,
        urlLabel: 'tahbeer.ghawadi.com',
        cta: 'Explore Tahbeer',
        previewLabel: 'Illustrated preview of the Tahbeer Arabic audio library',
      },
      {
        id: 'maydan',
        number: '02',
        category: 'EdTech arena · Bilingual',
        name: 'Maydan',
        nativeName: 'ميدان',
        tagline: 'Turn any quiz into a living arena.',
        description:
          "A classroom quiz-battle platform where students learn through real-time 2D and 3D action games. Teachers bring their own questions, add bots, set the rules and watch every player from a live director's view — across 11 native game modes.",
        bullets: [
          '11 native 2D & 3D game modes, from Snowbrawl to Sky Sprint',
          'Live multiplayer with bots, a walkable lobby and scan-to-join',
          'Full Arabic and English experience, built mobile-first',
        ],
        chips: ['2D & 3D', 'Real-time', 'Classroom'],
        url: MAYDAN_URL,
        urlLabel: 'maydan.ghawadi.com',
        cta: 'Explore Maydan',
        previewLabel: 'Illustrated preview of Maydan classroom quiz battle app',
      },
    ],
    maydanMock: {
      live: 'Live',
      room: 'Room 7K2Q',
      teamA: 'Falcons',
      teamB: 'Wolves',
      questionLabel: 'Question 07',
      question: 'Which planet is known as the Red Planet?',
      options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
      super: 'Super',
      superReady: 'Super charged',
      director: 'Director view',
      mode: 'Sky Sprint · 3D',
      modes: '11 native game modes',
      bilingual: 'Bilingual · AR / EN',
    },
  },
  stats: {
    label: 'Ghawadi at a glance',
    items: [
      { value: 2, pad: 2, suffix: '', label: 'Products launched' },
      { value: 3, pad: 2, suffix: '', label: 'Core disciplines' },
      { value: 2, pad: 2, suffix: '', label: 'Languages we speak fluently' },
      { value: 100, pad: 0, suffix: '%', label: 'Tailored to your goals' },
    ],
  },
  process: {
    label: '04 — How we work',
    title: 'Every great product unfolds in *four acts.*',
    description:
      'A clear, collaborative process that keeps you in the director’s chair — while we take care of the craft.',
    actWord: 'Act',
    ofWord: 'of',
    deliverablesLabel: 'On stage',
    acts: [
      {
        id: 'discover',
        number: '01',
        kicker: 'Discover',
        title: 'We map the terrain.',
        description:
          'We listen, question and map the terrain — your users, your operations and the outcomes that matter most.',
        deliverables: ['Discovery workshop', 'Requirements', 'Product roadmap'],
        labels: ['Users', 'Goals', 'Workflow', 'Requirements'],
      },
      {
        id: 'design',
        number: '02',
        kicker: 'Design',
        title: 'We shape the experience.',
        description:
          'Research becomes wireframes, wireframes become prototypes, and prototypes become interfaces that feel just right.',
        deliverables: ['UX research', 'Wireframes', 'Interactive prototypes', 'UI design'],
        labels: ['Wireframe', 'Prototype', 'Interface'],
      },
      {
        id: 'build',
        number: '03',
        kicker: 'Build',
        title: 'We engineer the product.',
        description:
          'Design meets engineering. We build in focused sprints, with quality checks and demos at every step.',
        deliverables: ['Web & mobile apps', 'Custom platforms', 'QA & testing'],
        labels: ['Code', 'Build', 'Tests'],
        status: 'All checks passed',
      },
      {
        id: 'launch',
        number: '04',
        kicker: 'Launch & Evolve',
        title: 'We ship, learn and refine.',
        description:
          'We launch, watch and refine — so your product keeps getting sharper long after go-live.',
        deliverables: ['Deployment', 'Monitoring', 'Continuous improvement'],
        labels: ['Live', 'Learn', 'Improve'],
        status: 'Shipped & evolving',
      },
    ],
  },
  contact: {
    label: '05 — Let’s talk',
    title: 'Have a bold idea? Let’s *bring it to life.*',
    subtitle:
      "Tell us what you're building, and we'll help you find the smartest way forward. For product support, our team is one message away.",
    project: {
      label: 'Start a project',
      title: "Tell us what you're building.",
      description:
        "A new platform, an app, a custom system or a fresh interface — share the vision and we'll take it from there.",
      email: CONTACT_EMAIL,
      send: 'Send an email',
      copy: 'Copy',
      copied: 'Copied!',
      mailSubject: 'Project inquiry — Ghawadi',
    },
    support: {
      label: 'Product support',
      title: 'Need a hand with one of our products?',
      description:
        'Our support team is ready to help with anything related to our products — from access to technical questions.',
      topicsLabel: 'We can help with',
      topics: ['Account & access', 'Technical questions', 'Feature guidance'],
      email: SUPPORT_EMAIL,
      send: 'Contact support',
      copy: 'Copy',
      copied: 'Copied!',
      mailSubject: 'Support request — Ghawadi products',
    },
    topicsLabel: 'Or start with a ready-made topic',
    topics: [
      { label: 'Web or mobile app', subject: 'Project inquiry — Web or mobile app' },
      { label: 'Custom software · ERP / CRM', subject: 'Project inquiry — Custom software (ERP / CRM)' },
      { label: 'UI/UX design', subject: 'Project inquiry — UI/UX design' },
    ],
    topicGreeting:
      "Hello Ghawadi team,\n\nI'd like to talk about a project.\n\nWhat we're building:\nTimeline:\n\nThanks!",
  },
  footer: {
    blurb:
      'A technology company crafting software, apps and digital experiences that move people — and business — forward.',
    explore: 'Explore',
    services: 'Services',
    connect: 'Connect',
    serviceLinks: ['Web & mobile apps', 'Custom software', 'UI/UX design'],
    rights: '© 2026 Ghawadi. All rights reserved.',
    credit: 'Crafted with intention. Engineered with care.',
    backToTop: 'Back to top',
  },
  a11y: {
    opensInNewTab: 'opens in a new tab',
    languageSwitch: 'Switch language',
  },
};

export type Copy = typeof en;

const ar: Copy = {
  meta: {
    title: 'غوادي — برمجيات وتطبيقات وتجارب رقمية',
    description:
      'غوادي شركة تقنية تبني منصات الويب وتطبيقات iOS وأندرويد وأنظمة ERP وCRM المخصصة وتصميم تجربة وواجهة المستخدم للمؤسسات الطموحة.',
  },
  brand: {
    name: 'Ghawadi',
    nativeName: 'غوادي',
    tagline: 'برمجيات تنبض بالحياة.',
  },
  preloader: {
    presents: 'استوديو غوادي يقدّم',
    tagline: 'أضواء. كاميرا. كود.',
    loading: 'جارٍ تحميل التجربة',
  },
  nav: {
    services: 'الخدمات',
    products: 'منتجاتنا',
    process: 'منهجيتنا',
    contact: 'تواصل معنا',
    startProject: 'ابدأ مشروعك',
    skipToContent: 'تخطَّ إلى المحتوى',
    openMenu: 'افتح القائمة',
    closeMenu: 'أغلق القائمة',
    home: 'غوادي — الرئيسية',
    language: 'اللغة',
    switchToLight: 'التبديل إلى الوضع الفاتح',
    switchToDark: 'التبديل إلى الوضع الداكن',
    primaryNav: 'التنقل الرئيسي',
    mobileNav: 'قائمة الجوال',
    readingProgress: 'تقدّم القراءة',
  },
  hero: {
    badge: 'استوديو غوادي · برمجيات وتطبيقات وتجربة',
    titleLines: ['نصنع', 'برمجياتٍ', '*تنبض بالحياة.*'],
    subtitle:
      'من منصات الويب التفاعلية وتطبيقات الجوال إلى أنظمة ERP وCRM المصمّمة خصيصًا لاحتياجاتك؛ نحوّل الأفكار الطموحة إلى منتجات رقمية يحبّ الناس استخدامها.',
    primaryCta: 'ابدأ مشروعك',
    scrollCue: 'مرّر لتشاهد',
    stage: {
      eyebrow: 'استوديو غوادي',
      live: 'مباشر',
      title: 'من الفكرة إلى الإطلاق',
      steps: ['استكشاف', 'تصميم', 'بناء', 'إطلاق'],
      readiness: 'جاهزية الإطلاق',
      readinessValue: '100%',
      codeFile: 'ship.ts',
      deployed: 'تم النشر بنجاح',
      designChip: 'UI/UX · بحث ← نموذج',
      platforms: 'iOS · Android · الويب',
      previewLabel: 'معاينة توضيحية لمساحة عمل غوادي',
    },
  },
  film: {
    watch: 'شاهد الفيلم',
    eyebrow: 'فيلم غوادي',
    nowShowing: 'يُعرض الآن',
    scene: 'مشهد',
    take: 'اللقطة 01',
    premiere: 'العرض الأول',
    production: 'إنتاج استوديو غوادي',
    play: 'تشغيل الفيلم',
    pause: 'إيقاف الفيلم مؤقتًا',
    replay: 'إعادة عرض الفيلم',
    close: 'إغلاق الفيلم',
    progressLabel: 'تقدّم الفيلم',
    startProject: 'ابدأ مشروعك',
    scenes: [
      {
        id: 'spark',
        kicker: 'المشهد 01 — الشرارة',
        title: 'كل فكرة تبدأ *في الظلام.*',
        line: 'صفحة بيضاء. غرفة هادئة. ثم تظهر فكرة واحدة.',
      },
      {
        id: 'design',
        kicker: 'المشهد 02 — التصميم',
        title: 'نصوغ *كيف ستشعر بها.*',
        line: 'تتحوّل الأبحاث إلى هياكل أولية، ثم إلى واجهات تجعل كل نقرة بديهية.',
      },
      {
        id: 'build',
        kicker: 'المشهد 03 — البناء',
        title: 'ونهندس *كيف تعمل.*',
        line: 'بنية نظيفة، وكود مدروس، واختبارات تمنحك الثقة للانطلاق.',
      },
      {
        id: 'launch',
        kicker: 'المشهد 04 — الإطلاق',
        title: 'ثم *نُطلقها إلى العالم.*',
        line: 'نُطلق ونقيس ونحسّن — منتج مبني ليواصل الحركة بعد الإطلاق.',
      },
      {
        id: 'finale',
        kicker: 'المشهد 05 — غوادي',
        title: 'برمجيات *تنبض بالحياة.*',
        line: 'منصات ويب، تطبيقات جوال، أنظمة مخصصة وواجهات — من فريق واحد.',
      },
    ],
  },
  marquee: [
    'منصات الويب',
    'تطبيقات iOS وأندرويد',
    'برمجيات مخصصة',
    'أنظمة ERP',
    'منصات CRM',
    'تصميم UI/UX',
    'أبحاث المستخدم',
    'النماذج الأولية',
    'استراتيجية المنتج',
  ],
  manifesto: {
    label: '01 — قناعتنا',
    statement:
      'البرمجيات العظيمة لا تبدو مجرد برمجيات، بل *قوة تدفعك إلى الأمام.* نجمع الاستراتيجية والتصميم والهندسة لنحوّل التحديات المعقدة إلى منتجات سهلة الاستخدام، *لا تُنسى* ملامحها، وتدفع أعمالك قدمًا.',
    asideTitle: 'فريق واحد. ثلاث خبرات. بلا فجوات.',
    asideBody:
      'لست بحاجة إلى التنسيق بين ثلاثة موردين. من أول جلسة عمل إلى آخر عملية نشر، تعمل غوادي كفريق واحد متكامل — بمعيار واحد مشترك لكل ما نقدّمه.',
  },
  services: {
    label: '02 — ما نقدّمه',
    title: 'كل ما يحتاجه منتجك *ليبصر النور.*',
    description:
      'سواء كنت تطلق منتجًا من الصفر أو تطوّر عملًا قائمًا، نرافقك في الرحلة كاملة — من أول نقرة إلى آخر عملية نشر.',
    cta: 'تحدّث إلينا عن هذه الخدمة',
    items: [
      {
        id: 'apps',
        number: '01',
        title: 'تطوير تطبيقات الويب والجوال',
        description:
          'منصات ويب تفاعلية وتطبيقات أصلية ومتعددة المنصات لنظامي iOS وأندرويد — سريعة وموثوقة ومصممة لتأخذ مكانها الطبيعي على كل شاشة.',
        chips: ['منصات ويب', 'iOS وأندرويد', 'متعددة المنصات', 'تجارب تفاعلية'],
        labels: ['الويب', 'iOS', 'Android'],
        mailSubject: 'استفسار مشروع — تطوير تطبيقات الويب والجوال',
      },
      {
        id: 'custom',
        number: '02',
        title: 'تطوير البرمجيات المخصصة',
        description:
          'أنظمة مبنية خصيصًا لتناسب طريقة عمل فرقك الفعلية — من منصات ERP وCRM إلى سير العمل التشغيلي الذي يميّزك.',
        chips: ['أنظمة ERP', 'منصات CRM', 'سير عمل مخصص', 'قابلة للتوسّع'],
        labels: ['ERP', 'CRM', 'العمليات'],
        mailSubject: 'استفسار مشروع — تطوير البرمجيات المخصصة',
      },
      {
        id: 'design',
        number: '03',
        title: 'تصميم تجربة وواجهة المستخدم',
        description:
          'نبدأ بأبحاث حقيقية للمستخدمين، ونصقل الأفكار عبر النماذج الأولية، ونصمم واجهات بديهية تحوّل الزائر لأول مرة إلى مستخدم وفيّ.',
        chips: ['أبحاث المستخدم', 'النماذج الأولية', 'تصميم الواجهات', 'أنظمة التصميم'],
        labels: ['بحث', 'نموذج', 'واجهة'],
        mailSubject: 'استفسار مشروع — تصميم تجربة وواجهة المستخدم',
      },
    ],
  },
  products: {
    label: '03 — منتجاتنا',
    title: 'منتجان. عالمان مختلفان. و*شغف واحد بالإتقان.*',
    description:
      'لا نبني للعملاء فحسب، بل نبني لأنفسنا أيضًا. «تحبير» و«ميدان» دليل حيّ على طريقة تفكيرنا وتصميمنا وهندستنا.',
    urlLabel: 'زيارة الموقع',
    externalHint: 'يفتح في تبويب جديد',
    items: [
      {
        id: 'tahbeer',
        number: '01',
        category: 'منصة صوتية · عربية أولًا',
        name: 'Tahbeer',
        nativeName: 'تحبير',
        tagline: 'صوتٌ يُروى بإسناد، ومكتبةٌ تُنتقى بعناية.',
        description:
          'مكتبة عربية أولًا وثنائية اللغة بالكامل، تجمع تلاوات القرآن الكريم والأناشيد والأذان والأدعية وغيرها. انتقاء تحريري، وكلمات متزامنة، ومصحف تفاعلي، وتوثيق رقمي قابل للتحقق — في تجربة استماع هادئة وجميلة.',
        bullets: [
          'مكتبة منتقاة من تلاوات القرآن والأناشيد والأذان والأدعية وغيرها',
          'كلمات متزامنة، ومصحف تفاعلي، ومتصفح للحديث',
          'توثيق رقمي قابل للتحقق لكل تسجيل منشور',
        ],
        chips: ['القرآن الكريم', 'أناشيد', 'أذان', 'أدعية'],
        url: TAHBEER_URL,
        urlLabel: 'tahbeer.ghawadi.com',
        cta: 'استكشف تحبير',
        previewLabel: 'معاينة توضيحية لمكتبة تحبير الصوتية العربية',
      },
      {
        id: 'maydan',
        number: '02',
        category: 'حلبة تعليمية · ثنائية اللغة',
        name: 'Maydan',
        nativeName: 'ميدان',
        tagline: 'حوّل أي اختبار إلى ميدان حيّ.',
        description:
          'منصة اختبارات صفية يتعلّم فيها الطلاب عبر ألعاب حركية ثنائية وثلاثية الأبعاد في الزمن الحقيقي. يضيف المعلم أسئلته، ويتحكم بالروبوتات والقواعد، ويتابع كل لاعب من شاشة المخرج — عبر 11 نمط لعب أصليًا.',
        bullets: [
          '11 نمط لعب أصليًا ثنائي وثلاثي الأبعاد، من «معركة الثلج» إلى «سباق السماء»',
          'لعب جماعي مباشر مع روبوتات، وردهة تفاعلية، وانضمام بمسح رمز QR',
          'تجربة كاملة بالعربية والإنجليزية، مصممة للجوال أولًا',
        ],
        chips: ['ثنائي وثلاثي الأبعاد', 'زمن حقيقي', 'الصف الدراسي'],
        url: MAYDAN_URL,
        urlLabel: 'maydan.ghawadi.com',
        cta: 'استكشف ميدان',
        previewLabel: 'معاينة توضيحية لتطبيق ميدان للاختبارات الصفية',
      },
    ],
    maydanMock: {
      live: 'مباشر',
      room: 'الغرفة 7K2Q',
      teamA: 'الصقور',
      teamB: 'الذئاب',
      questionLabel: 'السؤال 07',
      question: 'أي كوكب يُعرف بالكوكب الأحمر؟',
      options: ['عطارد', 'الزهرة', 'المريخ', 'المشتري'],
      super: 'الطاقة',
      superReady: 'الطاقة ممتلئة',
      director: 'شاشة المخرج',
      mode: 'سباق السماء · 3D',
      modes: '11 نمط لعب أصليًا',
      bilingual: 'ثنائي اللغة · AR / EN',
    },
  },
  stats: {
    label: 'غوادي في أرقام',
    items: [
      { value: 2, pad: 2, suffix: '', label: 'منتجات أطلقناها' },
      { value: 3, pad: 2, suffix: '', label: 'تخصصات أساسية' },
      { value: 2, pad: 2, suffix: '', label: 'لغتان نتقنهما بطلاقة' },
      { value: 100, pad: 0, suffix: '%', label: 'مصممة حول أهدافك' },
    ],
  },
  process: {
    label: '04 — كيف نعمل',
    title: 'كل منتج عظيم يُروى في *أربعة فصول.*',
    description:
      'منهجية واضحة وتشاركية تبقيك في مقعد المخرج — ونحن نتكفّل بصنعة التفاصيل.',
    actWord: 'الفصل',
    ofWord: 'من',
    deliverablesLabel: 'على المسرح',
    acts: [
      {
        id: 'discover',
        number: '01',
        kicker: 'الاستكشاف',
        title: 'نرسم خريطة الطريق.',
        description:
          'نُصغي ونسأل ونرسم خريطة الطريق — مستخدميك، عملياتك، والنتائج التي تهمّك أكثر من غيرها.',
        deliverables: ['جلسة استكشاف', 'تحديد المتطلبات', 'خارطة طريق المنتج'],
        labels: ['المستخدمون', 'الأهداف', 'سير العمل', 'المتطلبات'],
      },
      {
        id: 'design',
        number: '02',
        kicker: 'التصميم',
        title: 'نصوغ التجربة.',
        description:
          'تتحوّل الأبحاث إلى هياكل أولية، ثم إلى نماذج تفاعلية، ثم إلى واجهات تبدو مناسبة تمامًا.',
        deliverables: ['أبحاث تجربة المستخدم', 'هياكل أولية', 'نماذج تفاعلية', 'تصميم الواجهات'],
        labels: ['هيكل أولي', 'نموذج تفاعلي', 'واجهة نهائية'],
      },
      {
        id: 'build',
        number: '03',
        kicker: 'البناء',
        title: 'نهندس المنتج.',
        description:
          'يلتقي التصميم بالهندسة. نبني في دورات مركّزة، مع فحوصات جودة وعروض تجريبية في كل خطوة.',
        deliverables: ['تطبيقات ويب وجوال', 'منصات مخصصة', 'ضبط الجودة والاختبار'],
        labels: ['الكود', 'البناء', 'الاختبارات'],
        status: 'اجتازت جميع الفحوصات',
      },
      {
        id: 'launch',
        number: '04',
        kicker: 'الإطلاق والتطوير',
        title: 'نُطلق ونتعلّم ونحسّن.',
        description:
          'نُطلق ونراقب ونحسّن — ليبقى منتجك أكثر حدّة وتألقًا بعد الإطلاق.',
        deliverables: ['النشر', 'المتابعة', 'التحسين المستمر'],
        labels: ['إطلاق', 'تعلّم', 'تحسين'],
        status: 'أُطلق ويتطوّر',
      },
    ],
  },
  contact: {
    label: '05 — لنبدأ الحديث',
    title: 'لديك فكرة جريئة؟ *لنمنحها الحياة.*',
    subtitle:
      'أخبرنا بما تبنيه، وسنساعدك في اختيار الطريق الأذكى للمضي قدمًا. ولدعم المنتجات، فريقنا على بُعد رسالة واحدة.',
    project: {
      label: 'ابدأ مشروعًا',
      title: 'أخبرنا بما تبنيه.',
      description:
        'منصة جديدة، تطبيق، نظام مخصص أو واجهة عصرية — شاركنا الرؤية وسنأخذها من هناك.',
      email: CONTACT_EMAIL,
      send: 'أرسل بريدًا',
      copy: 'نسخ',
      copied: 'تم النسخ!',
      mailSubject: 'استفسار عن مشروع — غوادي',
    },
    support: {
      label: 'دعم المنتجات',
      title: 'هل تحتاج مساعدة في أحد منتجاتنا؟',
      description:
        'فريق الدعم جاهز لمساعدتك في كل ما يتعلق بمنتجاتنا — من الوصول إلى الأسئلة التقنية.',
      topicsLabel: 'يمكننا مساعدتك في',
      topics: ['الحساب والوصول', 'الأسئلة التقنية', 'إرشاد الميزات'],
      email: SUPPORT_EMAIL,
      send: 'تواصل مع الدعم',
      copy: 'نسخ',
      copied: 'تم النسخ!',
      mailSubject: 'طلب دعم — منتجات غوادي',
    },
    topicsLabel: 'أو ابدأ بموضوع جاهز',
    topics: [
      { label: 'تطبيق ويب أو جوال', subject: 'استفسار مشروع — تطبيق ويب أو جوال' },
      { label: 'برمجيات مخصصة · ERP / CRM', subject: 'استفسار مشروع — برمجيات مخصصة (ERP / CRM)' },
      { label: 'تصميم UI/UX', subject: 'استفسار مشروع — تصميم UI/UX' },
    ],
    topicGreeting:
      'مرحبًا فريق غوادي،\n\nأودّ التحدث عن مشروع.\n\nما نبنيه:\nالإطار الزمني:\n\nشكرًا!',
  },
  footer: {
    blurb:
      'شركة تقنية تصنع البرمجيات والتطبيقات والتجارب الرقمية التي تدفع الأشخاص والأعمال إلى الأمام.',
    explore: 'استكشف',
    services: 'الخدمات',
    connect: 'تواصل',
    serviceLinks: ['تطبيقات الويب والجوال', 'البرمجيات المخصصة', 'تصميم UI/UX'],
    rights: '© 2026 غوادي. جميع الحقوق محفوظة.',
    credit: 'صُنع بعناية. وهُندس بإتقان.',
    backToTop: 'العودة إلى الأعلى',
  },
  a11y: {
    opensInNewTab: 'يفتح في تبويب جديد',
    languageSwitch: 'تبديل اللغة',
  },
};

export const dictionaries: Record<Lang, Copy> = { en, ar };
