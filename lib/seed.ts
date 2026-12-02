import type { D1 } from "./db";

type Spec = [string, string];

type SeedProduct = {
  slug: string;
  sku: string;
  cat: string;
  brand: string;
  price: number;
  stock: number;
  lead?: number;
  moq?: number;
  pack?: number;
  unit?: string;
  drawing: string;
  featured?: boolean;
  specs: Spec[];
  fa: [string, string, string];
  en: [string, string];
  ar: [string, string];
};

const SPEC_LABELS: Record<string, [string, string, string]> = {
  bore: ["قطر داخلی", "Bore", "القطر الداخلي"],
  od: ["قطر خارجی", "Outer diameter", "القطر الخارجي"],
  width: ["عرض", "Width", "العرض"],
  load: ["ظرفیت بار دینامیک", "Dynamic load", "الحمل الديناميكي"],
  rpm: ["حداکثر دور", "Max speed", "أقصى سرعة"],
  seal: ["نوع آب‌بندی", "Sealing", "نوع الإحكام"],
  thread: ["رزوه", "Thread", "السن"],
  length: ["طول", "Length", "الطول"],
  grade: ["کلاس استحکام", "Property class", "درجة الصلابة"],
  material: ["جنس", "Material", "المادة"],
  coating: ["پوشش", "Coating", "الطلاء"],
  size: ["سایز", "Size", "المقاس"],
  pressure: ["فشار نامی", "Nominal pressure", "الضغط الاسمي"],
  connection: ["نوع اتصال", "Connection", "نوع التوصيل"],
  temperature: ["حداکثر دما", "Max temperature", "أقصى حرارة"],
  type: ["نوع", "Type", "النوع"],
  ratio: ["نسبت تبدیل", "Ratio", "نسبة التحويل"],
  torque: ["گشتاور", "Torque", "العزم"],
  power: ["توان", "Power", "القدرة"],
  voltage: ["ولتاژ", "Voltage", "الجهد"],
  frame: ["فریم", "Frame", "الهيكل"],
  protection: ["درجه حفاظت", "Protection", "درجة الحماية"],
  efficiency: ["کلاس راندمان", "Efficiency class", "فئة الكفاءة"],
  range: ["بازه اندازه‌گیری", "Measuring range", "نطاق القياس"],
  output: ["خروجی", "Output", "الخرج"],
  supply: ["تغذیه", "Supply", "التغذية"],
  diameter: ["قطر", "Diameter", "القطر"],
  shank: ["نوع دنباله", "Shank", "الساق"],
  stroke: ["کورس", "Stroke", "الشوط"],
  mount: ["نوع نصب", "Mounting", "نوع التثبيت"],
  flow: ["دبی", "Flow", "التدفق"],
};

const CATEGORIES = [
  {
    slug: "bearings",
    drawing: "bearing",
    sort: 1,
    fa: ["بلبرینگ و رولبرینگ", "بلبرینگ شیار عمیق، رولبرینگ استوانه‌ای، مخروطی و کف‌گرد برای بارهای شعاعی و محوری."],
    en: ["Bearings", "Deep groove ball bearings, cylindrical, tapered and spherical roller bearings for radial and axial loads."],
    ar: ["المحامل", "محامل كروية أخدودية وأسطوانية ومخروطية للأحمال الشعاعية والمحورية."],
  },
  {
    slug: "fasteners",
    drawing: "bolt",
    sort: 2,
    fa: ["پیچ و مهره صنعتی", "بست‌های کلاس ۸.۸ و ۱۲.۹، فولاد زنگ‌نزن A2 و A4، واشر و رزوه‌میل."],
    en: ["Industrial fasteners", "Class 8.8 and 12.9 bolts, A2 and A4 stainless, washers and threaded rod."],
    ar: ["المثبتات الصناعية", "براغي فئة ٨.٨ و١٢.٩ وفولاذ A2 وA4 وحلقات وقضبان ملولبة."],
  },
  {
    slug: "valves",
    drawing: "valve",
    sort: 3,
    fa: ["شیرآلات صنعتی", "شیر توپی، کشویی، سوزنی و یک‌طرفه با اتصال رزوه‌ای و فلنجی برای خطوط آب، گاز و سیالات شیمیایی."],
    en: ["Industrial valves", "Ball, gate, needle and check valves with threaded and flanged connections for water, gas and chemicals."],
    ar: ["الصمامات الصناعية", "صمامات كروية وبوابة وإبرية واتجاهية بتوصيل ملولب وفلنجي."],
  },
  {
    slug: "transmission",
    drawing: "gear",
    sort: 4,
    fa: ["انتقال قدرت", "تسمه و پولی، زنجیر و چرخ‌زنجیر، بوش مخروطی و کوپلینگ برای خطوط انتقال نیرو."],
    en: ["Power transmission", "Belts and pulleys, chains and sprockets, taper bushes and couplings."],
    ar: ["نقل الحركة", "أحزمة وبكرات وسلاسل وتِرْسات وبطانات مخروطية وقارنات."],
  },
  {
    slug: "motors",
    drawing: "motor",
    sort: 5,
    fa: ["الکتروموتور", "موتور سه‌فاز و تک‌فاز، ترمزی و دور متغیر با راندمان IE3 برای کار پیوسته صنعتی."],
    en: ["Electric motors", "Three-phase and single-phase motors, brake and variable-speed types, IE3 efficiency for continuous duty."],
    ar: ["المحركات الكهربائية", "محركات ثلاثية وأحادية الطور ومحركات فرملة بمردود IE3 للعمل المستمر."],
  },
  {
    slug: "sensors",
    drawing: "sensor",
    sort: 6,
    fa: ["سنسور و ابزار دقیق", "سنسور مجاورت، نوری، فشار و دما با خروجی آنالوگ و دیجیتال برای اتوماسیون خط."],
    en: ["Sensors and instrumentation", "Inductive, photoelectric, pressure and temperature instruments with analog and digital outputs."],
    ar: ["الحساسات وأجهزة القياس", "حساسات تقارب وضوئية وضغط وحرارة بمخارج تناظرية ورقمية."],
  },
  {
    slug: "cutting-tools",
    drawing: "tool",
    sort: 7,
    fa: ["ابزار برش", "اینزرت، فرز انگشتی، مته کارباید و تیغه برش برای تراشکاری و فرزکاری CNC."],
    en: ["Cutting tools", "Inserts, end mills, carbide drills and parting blades for CNC turning and milling."],
    ar: ["أدوات القطع", "لقم ومساحيق تفريز ومثاقب كربيدية وشفرات قطع للخراطة والتفريز."],
  },
  {
    slug: "hydraulics",
    drawing: "cylinder",
    sort: 8,
    fa: ["هیدرولیک و پنوماتیک", "سیلندر، شیر جهت‌دهنده، شلنگ فشار قوی و اتصال سریع برای مدارهای روغن و هوا."],
    en: ["Hydraulics and pneumatics", "Cylinders, directional valves, high-pressure hose and quick couplings."],
    ar: ["الهيدروليك والنيوماتيك", "أسطوانات وصمامات اتجاهية وخراطيم ضغط عالٍ ووصلات سريعة."],
  },
];

const BRANDS: Array<[string, string, string]> = [
  ["skf", "SKF", "Sweden"],
  ["fag", "FAG", "Germany"],
  ["nsk", "NSK", "Japan"],
  ["wurth", "Würth", "Germany"],
  ["bossard", "Bossard", "Switzerland"],
  ["swagelok", "Swagelok", "United States"],
  ["kitz", "KITZ", "Japan"],
  ["gates", "Gates", "United States"],
  ["fenner", "Fenner", "United Kingdom"],
  ["abb", "ABB", "Switzerland"],
  ["siemens", "Siemens", "Germany"],
  ["weg", "WEG", "Brazil"],
  ["pepperl", "Pepperl+Fuchs", "Germany"],
  ["eundh", "Endress+Hauser", "Germany"],
  ["sandvik", "Sandvik Coromant", "Sweden"],
  ["kennametal", "Kennametal", "United States"],
  ["rexroth", "Bosch Rexroth", "Germany"],
  ["parker", "Parker Hannifin", "United States"],
];

const PRODUCTS: SeedProduct[] = [
  {
    slug: "skf-6205-2rs1",
    sku: "SKF-6205-2RS1",
    cat: "bearings",
    brand: "skf",
    price: 780000,
    stock: 240,
    lead: 1,
    pack: 10,
    drawing: "bearing",
    featured: true,
    specs: [
      ["bore", "25 mm"],
      ["od", "52 mm"],
      ["width", "15 mm"],
      ["load", "14.0 kN"],
      ["rpm", "9,000 rpm"],
      ["seal", "2RS1 — دو طرف لاستیکی"],
    ],
    fa: [
      "بلبرینگ شیار عمیق SKF 6205-2RS1",
      "بلبرینگ تک‌ردیفه با آب‌بندی لاستیکی دو طرف، پرکاربردترین سایز در الکتروموتور و پمپ‌های کوچک.",
      "این بلبرینگ برای بارهای شعاعی متوسط و دورهای تا ۹۰۰۰ دور در دقیقه طراحی شده است. آب‌بندی 2RS1 از ورود گردوغبار و رطوبت جلوگیری می‌کند و برای محیط‌های کارگاهی مناسب است.",
    ],
    en: [
      "SKF 6205-2RS1 deep groove ball bearing",
      "Single row bearing with double rubber seals, the most common size in small motors and pumps.",
    ],
    ar: ["محمل كروي أخدودي عميق SKF 6205-2RS1", "محمل أحادي الصف بإحكام مطاطي مزدوج للمحركات والمضخات الصغيرة."],
  },
  {
    slug: "skf-6308-2z",
    sku: "SKF-6308-2Z",
    cat: "bearings",
    brand: "skf",
    price: 1450000,
    stock: 86,
    lead: 2,
    pack: 5,
    drawing: "bearing",
    specs: [
      ["bore", "40 mm"],
      ["od", "90 mm"],
      ["width", "23 mm"],
      ["load", "42.3 kN"],
      ["rpm", "7,500 rpm"],
      ["seal", "2Z — دو طرف فلزی"],
    ],
    fa: [
      "بلبرینگ شیار عمیق SKF 6308-2Z",
      "بلبرینگ با حفاظ فلزی دو طرف برای دورهای بالاتر و اصطکاک کمتر.",
      "حفاظ فلزی 2Z گشتاور کمتری نسبت به آب‌بندی لاستیکی ایجاد می‌کند و برای فن، پمپ سیرکولاسیون و گیربکس‌های سبک انتخاب رایجی است.",
    ],
    en: ["SKF 6308-2Z deep groove ball bearing", "Shielded bearing for higher speeds and lower friction than a rubber-sealed unit."],
    ar: ["محمل كروي SKF 6308-2Z", "محمل بدرع معدني مزدوج لسرعات أعلى واحتكاك أقل."],
  },
  {
    slug: "fag-nu206e",
    sku: "FAG-NU206-E-XL",
    cat: "bearings",
    brand: "fag",
    price: 1980000,
    stock: 34,
    lead: 3,
    drawing: "bearing",
    specs: [
      ["bore", "30 mm"],
      ["od", "62 mm"],
      ["width", "16 mm"],
      ["load", "44 kN"],
      ["rpm", "12,000 rpm"],
      ["type", "رولبرینگ استوانه‌ای"],
    ],
    fa: [
      "رولبرینگ استوانه‌ای FAG NU206-E-XL",
      "رولبرینگ با ظرفیت بار شعاعی بالا و امکان جابه‌جایی محوری در جهت محور.",
      "طراحی NU206-E برای شفت‌هایی مناسب است که انبساط حرارتی دارند؛ رول‌های استوانه‌ای بار شعاعی سنگین را با اصطکاک کم تحمل می‌کنند.",
    ],
    en: ["FAG NU206-E-XL cylindrical roller bearing", "High radial capacity with axial displacement in the shaft direction."],
    ar: ["محمل أسطواني FAG NU206-E-XL", "سعة شعاعية عالية مع إزاحة محورية في اتجاه العمود."],
  },
  {
    slug: "nsk-32010x",
    sku: "NSK-32010X",
    cat: "bearings",
    brand: "nsk",
    price: 2340000,
    stock: 18,
    lead: 5,
    drawing: "bearing",
    specs: [
      ["bore", "50 mm"],
      ["od", "80 mm"],
      ["width", "20 mm"],
      ["load", "63 kN"],
      ["rpm", "4,500 rpm"],
      ["type", "رولبرینگ مخروطی"],
    ],
    fa: [
      "رولبرینگ مخروطی NSK 32010X",
      "جفت رولبرینگ مخروطی برای بار ترکیبی شعاعی و محوری در چرخ‌دنده و هاب.",
      "زاویه مخروط این سری بار محوری قابل توجهی را تحمل می‌کند و در گیربکس‌های صنعتی و محور چرخ خودرو کاربرد دارد.",
    ],
    en: ["NSK 32010X tapered roller bearing", "Tapered pair for combined radial and axial loads in gearboxes and hubs."],
    ar: ["محمل مخروطي NSK 32010X", "زوج مخروطي للأحمال الشعاعية والمحورية في علب التروس."],
  },
  {
    slug: "skf-22215e",
    sku: "SKF-22215-E",
    cat: "bearings",
    brand: "skf",
    price: 5860000,
    stock: 0,
    lead: 14,
    pack: 1,
    drawing: "bearing",
    specs: [
      ["bore", "75 mm"],
      ["od", "130 mm"],
      ["width", "31 mm"],
      ["load", "212 kN"],
      ["rpm", "3,000 rpm"],
      ["type", "رولبرینگ کف‌گرد"],
    ],
    fa: [
      "رولبرینگ کف‌گرد SKF 22215 E",
      "رولبرینگ خودتنظیم برای بارهای سنگین و ناهم‌محوری شفت.",
      "این سری تا ۲.۵ درجه انحراف زاویه‌ای را جبران می‌کند و در نوار نقاله، سنگ‌شکن و تجهیزات معدنی استفاده می‌شود.",
    ],
    en: ["SKF 22215 E spherical roller bearing", "Self-aligning bearing for heavy loads and shaft misalignment."],
    ar: ["محمل أسطواني كروي SKF 22215 E", "محمل ذاتي الاستقامة للأحمال الثقيلة وانحراف العمود."],
  },
  {
    slug: "wurth-hex-bolt-m10x40",
    sku: "WUR-HEX-M10X40-88",
    cat: "fasteners",
    brand: "wurth",
    price: 18500,
    stock: 12000,
    lead: 1,
    moq: 100,
    pack: 100,
    unit: "عدد",
    drawing: "bolt",
    featured: true,
    specs: [
      ["thread", "M10 × 1.5"],
      ["length", "40 mm"],
      ["grade", "8.8"],
      ["material", "فولاد کربنی"],
      ["coating", "گالوانیزه سفید"],
    ],
    fa: [
      "پیچ شش‌گوش M10×40 کلاس 8.8",
      "پیچ تمام‌رزوه شش‌گوش گالوانیزه برای اتصالات سازه‌ای سبک و قالب‌بندی.",
      "کلاس 8.8 برای اتصالات عمومی ماشین‌سازی کافی است. پوشش گالوانیزه سفید مقاومت متوسطی در محیط داخلی ایجاد می‌کند.",
    ],
    en: ["Hex bolt M10x40 class 8.8", "Fully threaded zinc plated hex bolt for light structural and fixture work."],
    ar: ["برغي سداسي M10×40 فئة 8.8", "برغي مجلفن كامل السن للتركيبات الهيكلية الخفيفة."],
  },
  {
    slug: "wurth-socket-m6x25",
    sku: "WUR-SHCS-M6X25-129",
    cat: "fasteners",
    brand: "wurth",
    price: 9800,
    stock: 24000,
    lead: 1,
    moq: 100,
    pack: 100,
    unit: "عدد",
    drawing: "bolt",
    specs: [
      ["thread", "M6 × 1.0"],
      ["length", "25 mm"],
      ["grade", "12.9"],
      ["material", "فولاد آلیاژی"],
      ["coating", "فосфат"],
    ],
    fa: [
      "پیچ آلن سراستوانه M6×25 کلاس 12.9",
      "پیچ پرمقاومت با سر استوانه و آچار آلن برای اتصال قالب و ابزار.",
      "کلاس 12.9 برای اتصالاتی است که پیش‌بار زیاد لازم دارند. پوشش فسفاته برای قطعات داخلی ماشین و قالب مناسب است.",
    ],
    en: ["Socket head cap screw M6x25 class 12.9", "High-strength screw for tooling and die assembly with high preload."],
    ar: ["برغي ألن M6×25 فئة 12.9", "برغي عالي المتانة لتجميع القوالب بأحمال مسبقة عالية."],
  },
  {
    slug: "bossard-nut-m12-a2",
    sku: "BOS-NUT-M12-A2",
    cat: "fasteners",
    brand: "bossard",
    price: 12400,
    stock: 8600,
    lead: 2,
    moq: 200,
    pack: 200,
    unit: "عدد",
    drawing: "bolt",
    specs: [
      ["thread", "M12 × 1.75"],
      ["grade", "A2-70"],
      ["material", "فولاد زنگ‌نزن 304"],
      ["coating", "بدون پوشش"],
    ],
    fa: [
      "مهره شش‌گوش M12 فولاد زنگ‌نزن A2",
      "مهره استاندارد DIN 934 در جنس A2 برای محیط‌های مرطوب و غذایی.",
      "فولاد A2 (304) برای خطوط شست‌وشو، صنایع غذایی و تجهیزات بیرونی مناسب است و زنگ سطحی نمی‌زند.",
    ],
    en: ["Hex nut M12 stainless A2", "DIN 934 nut in A2 stainless for wet and food-grade environments."],
    ar: ["صامولة سداسية M12 فولاذ A2", "صامولة DIN 934 للبيئات الرطبة والغذائية."],
  },
  {
    slug: "wurth-washer-m10",
    sku: "WUR-WASH-M10-DIN125",
    cat: "fasteners",
    brand: "wurth",
    price: 1850,
    stock: 48000,
    lead: 1,
    moq: 500,
    pack: 500,
    unit: "عدد",
    drawing: "bolt",
    specs: [
      ["size", "M10"],
      ["material", "فولاد کربنی"],
      ["coating", "گالوانیزه"],
      ["type", "DIN 125"],
    ],
    fa: [
      "واشر تخت M10 استاندارد DIN 125",
      "واشر تخت گالوانیزه برای توزیع فشار زیر مهره و پیچ.",
      "برای اتصالات عمومی ورق و پروفیل استفاده می‌شود. ضخامت ۲ میلی‌متر و قطر خارجی ۲۰ میلی‌متر دارد.",
    ],
    en: ["Flat washer M10 DIN 125", "Zinc plated flat washer for load distribution under nuts and bolt heads."],
    ar: ["حلقة مسطحة M10 DIN 125", "حلقة مجلفنة لتوزيع الحمل تحت الصواميل."],
  },
  {
    slug: "bossard-rod-m16",
    sku: "BOS-ROD-M16-8.8",
    cat: "fasteners",
    brand: "bossard",
    price: 148000,
    stock: 640,
    lead: 3,
    moq: 10,
    pack: 10,
    unit: "شاخه",
    drawing: "bolt",
    specs: [
      ["thread", "M16 × 2.0"],
      ["length", "1,000 mm"],
      ["grade", "8.8"],
      ["material", "فولاد کربنی"],
      ["coating", "گالوانیزه"],
    ],
    fa: [
      "رزوه‌میل M16 طول یک متر کلاس 8.8",
      "رزوه‌میل تمام‌رزوه گالوانیزه برای آویز لوله و مهاربندی.",
      "برای ساخت آویز تأسیسات و اتصالات قابل تنظیم کاربرد دارد و با مهره و واشر همان سایز بسته می‌شود.",
    ],
    en: ["Threaded rod M16 x 1 m class 8.8", "Zinc plated rod for pipe hangers and bracing."],
    ar: ["قضيب ملولب M16 بطول متر", "قضيب مجلفن لتعليق الأنابيب والتثبيت."],
  },
  {
    slug: "kitz-ball-valve-1in",
    sku: "KITZ-BV-1.0-SS",
    cat: "valves",
    brand: "kitz",
    price: 2850000,
    stock: 42,
    lead: 2,
    drawing: "valve",
    featured: true,
    specs: [
      ["size", "1 اینچ"],
      ["pressure", "1000 WOG"],
      ["material", "فولاد زنگ‌نزن 316"],
      ["connection", "رزوه‌ای NPT"],
      ["temperature", "180 °C"],
    ],
    fa: [
      "شیر توپی یک اینچ فولاد زنگ‌نزن",
      "شیر توپی دو تکه با بدنه 316 و صندلی PTFE برای آب، هوا و سیالات شیمیایی رقیق.",
      "سازه دو تکه امکان تعویض صندلی را می‌دهد. فشار کاری ۱۰۰۰ PSI و اتصال رزوه‌ای NPT است.",
    ],
    en: ["One inch stainless ball valve", "Two-piece 316 body with PTFE seat for water, air and dilute chemicals."],
    ar: ["صمام كروي ١ بوصة ستانلس", "جسم من قطعتين 316 ومقعد PTFE للمياه والهواء."],
  },
  {
    slug: "kitz-gate-valve-2in",
    sku: "KITZ-GV-2.0-CI",
    cat: "valves",
    brand: "kitz",
    price: 4300000,
    stock: 12,
    lead: 4,
    drawing: "valve",
    specs: [
      ["size", "2 اینچ"],
      ["pressure", "PN16"],
      ["material", "چدن GG25"],
      ["connection", "فلنجی DIN"],
      ["temperature", "120 °C"],
    ],
    fa: [
      "شیر کشویی دو اینچ فلنجی PN16",
      "شیر کشویی چدنی با فلنج DIN برای خطوط آب و بخار کم‌فشار.",
      "برای قطع و وصل کامل جریان طراحی شده و افت فشار کمی دارد. در خطوط آب ساختمان و آبیاری صنعتی رایج است.",
    ],
    en: ["Two inch flanged gate valve PN16", "Cast iron gate valve with DIN flanges for water and low-pressure steam."],
    ar: ["صمام بوابة ٢ بوصة فلنجي PN16", "صمام من حديد زهر لخطوط المياه والبخار."],
  },
  {
    slug: "swagelok-needle-1-4",
    sku: "SWK-NV-4-316",
    cat: "valves",
    brand: "swagelok",
    price: 6900000,
    stock: 8,
    lead: 7,
    drawing: "valve",
    specs: [
      ["size", "1/4 اینچ"],
      ["pressure", "5000 PSI"],
      ["material", "فولاد زنگ‌نزن 316"],
      ["connection", "Swagelok Tube Fitting"],
      ["temperature", "200 °C"],
    ],
    fa: [
      "شیر سوزنی یک‌چهارم اینچ 316",
      "شیر سوزنی دقت بالا برای تنظیم جریان گاز و سیال در تجهیزات آزمایشگاهی و ابزار دقیق.",
      "نشیمن‌گاه مخروطی امکان تنظیم ریز جریان را می‌دهد. اتصال از نوع فیتینگ دو حلقه‌ای بدون نیاز به جوش است.",
    ],
    en: ["Quarter inch needle valve 316", "Precision needle valve for fine gas and liquid flow control in instrumentation."],
    ar: ["صمام إبري ربع بوصة 316", "صمام دقيق للتحكم في تدفق الغاز والسوائل."],
  },
  {
    slug: "kitz-butterfly-4in",
    sku: "KITZ-BFV-4.0-WF",
    cat: "valves",
    brand: "kitz",
    price: 7450000,
    stock: 6,
    lead: 9,
    drawing: "valve",
    specs: [
      ["size", "4 اینچ"],
      ["pressure", "PN16"],
      ["material", "چدن داکتیل"],
      ["connection", "وایفر بین فلنجی"],
      ["temperature", "110 °C"],
    ],
    fa: [
      "شیر پروانه‌ای چهار اینچ وایفر",
      "شیر پروانه‌ای با بدنه داکتیل و دیسک EPDM برای خطوط آب خنک‌کننده.",
      "ساختار وایفر فضای کمتری روی خط اشغال می‌کند و برای خطوط بزرگ با فشار متوسط مناسب است.",
    ],
    en: ["Four inch wafer butterfly valve", "Ductile iron wafer valve with EPDM disc for cooling water lines."],
    ar: ["صمام فراشة ٤ بوصة ويفر", "جسم دكتايل وقرص EPDM لخطوط مياه التبريد."],
  },
  {
    slug: "swagelok-check-1-2",
    sku: "SWK-CV-8-316",
    cat: "valves",
    brand: "swagelok",
    price: 5200000,
    stock: 15,
    lead: 6,
    drawing: "valve",
    specs: [
      ["size", "1/2 اینچ"],
      ["pressure", "3000 PSI"],
      ["material", "فولاد زنگ‌نزن 316"],
      ["connection", "فیتینگ دو حلقه‌ای"],
      ["type", "یک‌طرفه فنری"],
    ],
    fa: [
      "شیر یک‌طرفه نیم‌اینچ 316",
      "شیر یک‌طرفه فنری برای جلوگیری از برگشت جریان در خطوط پمپاژ.",
      "فنر کالیبره‌شده فشار باز شدن پایینی دارد و برای خطوط ابزار دقیق و نمونه‌گیری مناسب است.",
    ],
    en: ["Half inch check valve 316", "Spring-loaded check valve preventing reverse flow in pump lines."],
    ar: ["صمام اتجاهي نصف بوصة 316", "صمام بزنبرك لمنع الرجوع في خطوط الضخ."],
  },
  {
    slug: "gates-htd-8m-1200",
    sku: "GATES-8M-1200-30",
    cat: "transmission",
    brand: "gates",
    price: 3150000,
    stock: 24,
    lead: 4,
    drawing: "gear",
    featured: true,
    specs: [
      ["type", "تسمه تایمینگ HTD"],
      ["length", "1200 mm"],
      ["width", "30 mm"],
      ["pitch", "8 mm"],
    ],
    fa: [
      "تسمه تایمینگ HTD 8M طول ۱۲۰۰ عرض ۳۰",
      "تسمه دندانه‌ای برای انتقال قدرت بدون لغزش در دورهای متوسط.",
      "دندانه HTD گشتاور بالاتری از تسمه ذوزنقه‌ای منتقل می‌کند. برای ماشین‌آلات بسته‌بندی و CNC مناسب است.",
    ],
    en: ["HTD timing belt 8M 1200 x 30", "Toothed belt for slip-free power transmission at medium speeds."],
    ar: ["حزام توقيت HTD 8M 1200×30", "حزام مسنن لنقل الحركة بدون انزلاق."],
  },
  {
    slug: "gates-spb-2360",
    sku: "GATES-SPB-2360",
    cat: "transmission",
    brand: "gates",
    price: 890000,
    stock: 120,
    lead: 2,
    drawing: "gear",
    specs: [
      ["type", "تسمه شیاری SPB"],
      ["length", "2360 mm"],
      ["width", "16.3 mm"],
      ["pitch", "14 mm"],
    ],
    fa: [
      "تسمه شیاری SPB 2360",
      "تسمه V شکل برای انتقال قدرت در پولی‌های شیاری صنعتی.",
      "برای کمپرسور، فن و پمپ‌های متوسط استفاده می‌شود. جنس لاستیکی با الیاف مقاوم کشش دارد.",
    ],
    en: ["SPB 2360 V-belt", "V-belt for grooved industrial pulleys on compressors, fans and pumps."],
    ar: ["حزام V مقاس SPB 2360", "حزام لنقل الحركة في البكرات المحززة."],
  },
  {
    slug: "fenner-bush-2517-40",
    sku: "FEN-TB-2517-40",
    cat: "transmission",
    brand: "fenner",
    price: 1120000,
    stock: 60,
    lead: 3,
    drawing: "gear",
    specs: [
      ["type", "بوش مخروطی 2517"],
      ["bore", "40 mm"],
      ["material", "چدن"],
      ["torque", "565 Nm"],
    ],
    fa: [
      "بوش مخروطی 2517 سوراخ ۴۰",
      "بوش مخروطی برای اتصال پولی و چرخ‌دنده به شفت بدون خار.",
      "نصب و بازکردن آن ساده است و گشتاور تا ۵۶۵ نیوتون‌متر را منتقل می‌کند.",
    ],
    en: ["Taper bush 2517 bore 40", "Taper lock bush mounting pulleys and sprockets without a keyway."],
    ar: ["بطانة مخروطية 2517 تجويف ٤٠", "لتثبيت البكرات على العمود دون خرم."],
  },
  {
    slug: "fenner-pulley-spb-200",
    sku: "FEN-PUL-SPB-3-200",
    cat: "transmission",
    brand: "fenner",
    price: 8900000,
    stock: 4,
    lead: 10,
    drawing: "gear",
    specs: [
      ["type", "پولی شیاری سه‌شیاره SPB"],
      ["diameter", "200 mm"],
      ["material", "چدن GG25"],
      ["bore", "برای بوش 2517"],
    ],
    fa: [
      "پولی شیاری سه‌شیاره SPB قطر ۲۰۰",
      "پولی چدنی سه‌شیاره متعادل‌شده برای انتقال قدرت سنگین.",
      "سطح شیارها ماشین‌کاری شده و برای تسمه SPB تنظیم است. با بوش مخروطی 2517 روی شفت بسته می‌شود.",
    ],
    en: ["Three-groove SPB pulley 200 mm", "Balanced cast iron pulley for heavy power transmission."],
    ar: ["بكرة ثلاثية المجاري SPB 200 مم", "بكرة من حديد زهر متوازنة للنقل الثقيل."],
  },
  {
    slug: "gates-sprocket-08b-19t",
    sku: "GATES-SPR-08B-19T",
    cat: "transmission",
    brand: "gates",
    price: 1650000,
    stock: 30,
    lead: 5,
    drawing: "gear",
    specs: [
      ["type", "چرخ‌زنجیر 08B-1"],
      ["teeth", "19 دندانه"],
      ["pitch", "12.7 mm"],
      ["material", "فولاد C45"],
    ],
    fa: [
      "چرخ‌زنجیر 08B یک‌ردیفه ۱۹ دندانه",
      "چرخ‌زنجیر فولادی برای انتقال قدرت با زنجیر استاندارد ۰۸B.",
      "برای نوار نقاله و ماشین‌های بسته‌بندی مناسب است و با بوش یا خار روی شفت ثابت می‌شود.",
    ],
    en: ["Sprocket 08B-1 19 teeth", "Steel sprocket for standard 08B chain drives."],
    ar: ["ترس 08B-1 بـ19 سنّاً", "ترس فولاذي لنقل الحركة بسلسلة قياسية."],
  },
  {
    slug: "abb-motor-1-5kw-1500",
    sku: "ABB-M3BP-90LA4",
    cat: "motors",
    brand: "abb",
    price: 24500000,
    stock: 9,
    lead: 5,
    drawing: "motor",
    featured: true,
    specs: [
      ["power", "1.5 kW"],
      ["voltage", "380 V — سه‌فاز"],
      ["rpm", "1,450 rpm"],
      ["frame", "90L"],
      ["protection", "IP55"],
      ["efficiency", "IE3"],
    ],
    fa: [
      "الکتروموتور سه‌فاز ABB توان ۱.۵ کیلووات",
      "موتور سه‌فاز ۴ قطبی با فریم 90L، حفاظت IP55 و راندمان IE3.",
      "برای پمپ، فن و نوار نقاله سبک مناسب است. پایه B3 و جعبه ترمینال قابل چرخش دارد.",
    ],
    en: ["ABB three-phase motor 1.5 kW", "Four-pole motor, frame 90L, IP55 protection and IE3 efficiency."],
    ar: ["محرك ثلاثي الطور ABB قدرة ١.٥ كيلوواط", "محرك رباعي الأقطاب هيكل 90L وحماية IP55 ومردود IE3."],
  },
  {
    slug: "weg-motor-5-5kw-3000",
    sku: "WEG-W22-112M-2",
    cat: "motors",
    brand: "weg",
    price: 58000000,
    stock: 4,
    lead: 8,
    drawing: "motor",
    specs: [
      ["power", "5.5 kW"],
      ["voltage", "380 V — سه‌فاز"],
      ["rpm", "2,930 rpm"],
      ["frame", "112M"],
      ["protection", "IP55"],
      ["efficiency", "IE3"],
    ],
    fa: [
      "الکتروموتور سه‌فاز WEG توان ۵.۵ کیلووات",
      "موتور دو قطبی دور بالا برای پمپ‌های آتش‌نشانی و فن‌های صنعتی.",
      "بدنه چدنی و روتور مسی دارد. برای کار پیوسته با بار ثابت طراحی شده است.",
    ],
    en: ["WEG three-phase motor 5.5 kW", "Two-pole high-speed motor for fire pumps and industrial fans."],
    ar: ["محرك WEG ثلاثي الطور ٥.٥ كيلوواط", "محرك ثنائي الأقطاب عالي السرعة لمضخات الحريق."],
  },
  {
    slug: "siemens-motor-0-75kw",
    sku: "SIE-1LE0-80M4",
    cat: "motors",
    brand: "siemens",
    price: 16800000,
    stock: 14,
    lead: 4,
    drawing: "motor",
    specs: [
      ["power", "0.75 kW"],
      ["voltage", "380 V — سه‌فاز"],
      ["rpm", "1,420 rpm"],
      ["frame", "80M"],
      ["protection", "IP55"],
      ["efficiency", "IE3"],
    ],
    fa: [
      "الکتروموتور سه‌فاز زیمنس ۰.۷۵ کیلووات",
      "موتور کم‌مصرف برای نوار نقاله کوچک و میکسر آزمایشگاهی.",
      "کلاس راندمان IE3 مصرف انرژی را نسبت به موتورهای قدیمی حدود ۱۰ درصد کاهش می‌دهد.",
    ],
    en: ["Siemens three-phase motor 0.75 kW", "High-efficiency motor for small conveyors and lab mixers."],
    ar: ["محرك سيمنز ٠.٧٥ كيلوواط", "محرك عالي الكفاءة للناقلات الصغيرة والخلاطات."],
  },
  {
    slug: "abb-brake-motor-2-2kw",
    sku: "ABB-M3BP-100L-2-BR",
    cat: "motors",
    brand: "abb",
    price: 0,
    stock: 0,
    lead: 21,
    drawing: "motor",
    specs: [
      ["power", "2.2 kW"],
      ["voltage", "380 V — سه‌فاز"],
      ["rpm", "2,900 rpm"],
      ["frame", "100L"],
      ["protection", "IP55"],
      ["type", "موتور ترمزی"],
    ],
    fa: [
      "الکتروموتور ترمزی ABB توان ۲.۲ کیلووات",
      "موتور با ترمز الکترومغناطیسی برای بالابر و تجهیزات با توقف ایمن.",
      "ترمز با فنر بسته می‌شود و در قطع برق نیز درگیر می‌ماند. زمان تأمین از کارخانه حدود سه هفته است.",
    ],
    en: ["ABB brake motor 2.2 kW", "Motor with electromagnetic brake for hoists and safe-stop equipment."],
    ar: ["محرك فرملة ABB ٢.٢ كيلوواط", "محرك بفرامل كهرومغناطيسية للمعدات التي تتطلب توقفاً آمناً."],
  },
  {
    slug: "weg-motor-single-0-37kw",
    sku: "WEG-W22-63-4-S",
    cat: "motors",
    brand: "weg",
    price: 9300000,
    stock: 22,
    lead: 4,
    drawing: "motor",
    specs: [
      ["power", "0.37 kW"],
      ["voltage", "220 V — تک‌فاز"],
      ["rpm", "1,400 rpm"],
      ["frame", "63"],
      ["protection", "IP55"],
      ["efficiency", "IE2"],
    ],
    fa: [
      "الکتروموتور تک‌فاز ۰.۳۷ کیلووات",
      "موتور تک‌فاز با خازن راه‌انداز برای کارگاه‌های بدون برق سه‌فاز.",
      "برای پمپ خانگی و فن کوچک مناسب است و با برق ۲۲۰ ولت کار می‌کند.",
    ],
    en: ["Single-phase motor 0.37 kW", "Capacitor-start motor for workshops without three-phase supply."],
    ar: ["محرك أحادي الطور ٠.٣٧ كيلوواط", "محرك بمكثف بدء للورش دون كهرباء ثلاثية."],
  },
  {
    slug: "pepperl-inductive-m18",
    sku: "P+F-NBB8-18GM50",
    cat: "sensors",
    brand: "pepperl",
    price: 4650000,
    stock: 35,
    lead: 3,
    drawing: "sensor",
    featured: true,
    specs: [
      ["type", "سنسور مجاورت القایی"],
      ["range", "8 mm — قابل تنظیم نیست"],
      ["output", "PNP — NO"],
      ["supply", "10 تا 30 V DC"],
      ["protection", "IP67"],
      ["diameter", "M18"],
    ],
    fa: [
      "سنسور مجاورت القایی M18 خروجی PNP",
      "سنسور بدون تماس برای شناسایی قطعات فلزی در خط اتوماسیون.",
      "فاصله سوئیچ ۸ میلی‌متر و خروجی PNP نرمال‌باز است. بدنه برنجی آب‌بندی IP67 دارد و در محیط روغنی کار می‌کند.",
    ],
    en: ["M18 inductive proximity sensor PNP", "Non-contact sensor for detecting metal parts on automated lines."],
    ar: ["حساس تقارب حثي M18 بخرج PNP", "حساس بدون تلامس لكشف القطع المعدنية على خطوط الأتمتة."],
  },
  {
    slug: "pepperl-photoelectric-2m",
    sku: "P+F-OBE10M-18GM60",
    cat: "sensors",
    brand: "pepperl",
    price: 6200000,
    stock: 18,
    lead: 4,
    drawing: "sensor",
    specs: [
      ["type", "سنسور نوری بازتابی"],
      ["range", "0 تا 2 متر"],
      ["output", "PNP — NO/NC"],
      ["supply", "10 تا 30 V DC"],
      ["protection", "IP67"],
    ],
    fa: [
      "سنسور نوری بازتابی با برد ۲ متر",
      "سنسور نوری برای شمارش و تشخیص حضور در نوار نقاله و بسته‌بندی.",
      "حساسیت و حالت روشن/تاریک با پتانسیومتر روی بدنه تنظیم می‌شود. لنز قابل تمیزکاری است.",
    ],
    en: ["Photoelectric retro-reflective sensor, 2 m", "Optical sensor for counting and presence detection on conveyors."],
    ar: ["حساس ضوئي انعكاسي بمدى ٢ متر", "حساس للعد والكشف على الناقلات."],
  },
  {
    slug: "eundh-pressure-0-10",
    sku: "E+H-PMP71-10BAR",
    cat: "sensors",
    brand: "eundh",
    price: 38500000,
    stock: 6,
    lead: 12,
    drawing: "sensor",
    specs: [
      ["type", "ترانسمیتر فشار"],
      ["range", "0 تا 10 bar"],
      ["output", "4 تا 20 mA"],
      ["supply", "12 تا 36 V DC"],
      ["connection", "G1/2 رزوه‌ای"],
      ["protection", "IP66"],
    ],
    fa: [
      "ترانسمیتر فشار ۰ تا ۱۰ بار",
      "ترانسمیتر فشار با سلول سرامیکی برای خطوط آب و سیالات عمومی.",
      "خروجی جریان ۴ تا ۲۰ میلی‌آمپر دارد و با PLC مستقیم خوانده می‌شود. دقت ۰.۵ درصد بازه است.",
    ],
    en: ["Pressure transmitter 0-10 bar", "Ceramic cell transmitter with 4-20 mA output for water lines."],
    ar: ["مِرسال ضغط ٠-١٠ بار", "خرج تيار ٤-٢٠ مللي أمبير لخطوط المياه."],
  },
  {
    slug: "eundh-temp-pt100",
    sku: "E+H-TMT82-PT100",
    cat: "sensors",
    brand: "eundh",
    price: 29700000,
    stock: 9,
    lead: 10,
    drawing: "sensor",
    specs: [
      ["type", "ترانسمیتر دما PT100"],
      ["range", "0 تا 400 °C"],
      ["output", "4 تا 20 mA — HART"],
      ["supply", "12 تا 45 V DC"],
      ["protection", "IP67"],
    ],
    fa: [
      "ترانسمیتر دمای PT100",
      "ترانسمیتر دما برای نصب روی سنسور مقاومتی و انتقال به سیستم کنترل.",
      "پروتکل HART امکان تنظیم بازه را از اتاق کنترل می‌دهد. جعبه آلومینیومی ضدآب دارد.",
    ],
    en: ["PT100 temperature transmitter", "Head-mounted transmitter converting RTD signal to 4-20 mA with HART."],
    ar: ["مِرسال حرارة PT100", "يحوّل إشارة المقاومة إلى ٤-٢٠ مللي أمبير مع HART."],
  },
  {
    slug: "pepperl-capacitive-level",
    sku: "P+F-CBB4-12GM60",
    cat: "sensors",
    brand: "pepperl",
    price: 12400000,
    stock: 11,
    lead: 6,
    drawing: "sensor",
    specs: [
      ["type", "سنسور سطح خازنی"],
      ["range", "4 mm"],
      ["output", "PNP — NO"],
      ["supply", "10 تا 30 V DC"],
      ["protection", "IP67"],
    ],
    fa: [
      "سنسور سطح خازنی M12",
      "سنسور خازنی برای تشخیص سطح مایعات و مواد دانه‌ای در مخزن.",
      "برخلاف سنسور القایی، مواد غیرفلزی را هم تشخیص می‌دهد. حساسیت با پیچ تنظیم روی بدنه تغییر می‌کند.",
    ],
    en: ["Capacitive level sensor M12", "Detects liquid and granular levels, including non-metallic media."],
    ar: ["حساس مستوى سعوي M12", "يكشف مستويات السوائل والمواد الحبيبية."],
  },
  {
    slug: "sandvik-insert-cnmg120408",
    sku: "SAN-CNMG-120408-PM",
    cat: "cutting-tools",
    brand: "sandvik",
    price: 1480000,
    stock: 300,
    lead: 2,
    moq: 10,
    pack: 10,
    unit: "عدد",
    drawing: "tool",
    featured: true,
    specs: [
      ["type", "اینزرت تراشکاری CNMG"],
      ["size", "120408"],
      ["material", "کارباید با پوشش CVD"],
      ["grade", "P25 — فولاد"],
    ],
    fa: [
      "اینزرت تراشکاری CNMG 120408",
      "اینزرت چهارگوشه با پوشش CVD برای تراشکاری فولاد و چدن.",
      "هندسه PM برای براده‌برداری متوسط و فینیش مناسب است. هر اینزرت چهار لبه قابل استفاده دارد.",
    ],
    en: ["CNMG 120408 turning insert", "CVD-coated insert with four usable edges for steel turning."],
    ar: ["لقمة خراطة CNMG 120408", "لقمة مطلیة CVD بأربع حواف لخراطة الفولاذ."],
  },
  {
    slug: "sandvik-endmill-10mm",
    sku: "SAN-1P240-1000",
    cat: "cutting-tools",
    brand: "sandvik",
    price: 3950000,
    stock: 26,
    lead: 3,
    drawing: "tool",
    specs: [
      ["type", "فرز انگشتی کارباید"],
      ["diameter", "10 mm"],
      ["flutes", "4 لبه"],
      ["shank", "استوانه 10 mm"],
      ["coating", "TiAlN"],
    ],
    fa: [
      "فرز انگشتی کارباید قطر ۱۰ میلی‌متر",
      "فرز چهارلبه تمام‌کارباید برای فولاد و فولاد زنگ‌نزن.",
      "پوشش TiAlN مقاومت حرارتی خوبی می‌دهد. طول برش ۲۵ میلی‌متر است و در فرزکاری پاکت کاربرد دارد.",
    ],
    en: ["Carbide end mill 10 mm", "Four-flute solid carbide end mill for steel and stainless."],
    ar: ["مسحوق تفريز كربيدي ١٠ مم", "مثقاب تفريز كربيدي صلب بأربع حواف للفولاذ."],
  },
  {
    slug: "kennametal-drill-8-5",
    sku: "KEN-B051A08500",
    cat: "cutting-tools",
    brand: "kennametal",
    price: 2780000,
    stock: 44,
    lead: 3,
    drawing: "tool",
    specs: [
      ["type", "مته کارباید"],
      ["diameter", "8.5 mm"],
      ["shank", "استوانه 10 mm"],
      ["coating", "AlTiN"],
      ["coolant", "خنک‌کاری داخلی"],
    ],
    fa: [
      "مته کارباید ۸.۵ میلی‌متر",
      "مته سوراخ‌کاری دقیق با کانال خنک‌کاری داخلی برای فولاد و چدن.",
      "زاویه راس ۱۴۰ درجه دارد و برای سوراخ‌های پیش از قلاویزکاری مناسب است.",
    ],
    en: ["Carbide drill 8.5 mm", "Precision drill with internal coolant for steel and cast iron."],
    ar: ["مثقاب كربيدي ٨.٥ مم", "مثقاب دقيق بقنوات تبريد داخلية للفولاذ."],
  },
  {
    slug: "kennametal-facemill-63",
    sku: "KEN-4DKT-63",
    cat: "cutting-tools",
    brand: "kennametal",
    price: 14600000,
    stock: 5,
    lead: 9,
    drawing: "tool",
    specs: [
      ["type", "فرز پیشانی ۵ اینزرت"],
      ["diameter", "63 mm"],
      ["shank", "سوراخ 22 mm"],
      ["coating", "PVD"],
      ["max speed", "6,000 rpm"],
    ],
    fa: [
      "فرز پیشانی قطر ۶۳ با پنج اینزرت",
      "تیغه فرز پیشانی برای برداشت سریع سطح در فرزکاری قالب.",
      "بدنه فولادی متعادل با تنظیم دقیق اینزرت دارد. برای ماشین‌های CNC با توان متوسط مناسب است.",
    ],
    en: ["Face mill 63 mm, five inserts", "High removal face mill for die and mould machining."],
    ar: ["رأس تفريز ٦٣ مم بخمس لقم", "لإزالة معدنية عالية في تصنيع القوالب."],
  },
  {
    slug: "sandvik-parting-32",
    sku: "SAN-QF-32-3",
    cat: "cutting-tools",
    brand: "sandvik",
    price: 2150000,
    stock: 19,
    lead: 4,
    drawing: "tool",
    specs: [
      ["type", "تیغه برش (قطعی)"],
      ["width", "3 mm"],
      ["height", "32 mm"],
      ["material", "فولاد ابزار"],
    ],
    fa: [
      "تیغه برش ۳۲ در ۳ میلی‌متر",
      "تیغه قطع‌کن برای برش لوله و شفت روی دستگاه تراش.",
      "ارتفاع ۳۲ میلی‌متر با گیره استاندارد بسته می‌شود. برای برش‌های تا قطر ۶۰ میلی‌متر مناسب است.",
    ],
    en: ["Parting blade 32 x 3 mm", "Cut-off blade for turning pipes and shafts up to 60 mm."],
    ar: ["شفرة قطع ٣٢×٣ مم", "شفرة لقطع الأنابيب والأعمدة على المخارط."],
  },
  {
    slug: "rexroth-cylinder-50-200",
    sku: "REX-CDS2-50-200",
    cat: "hydraulics",
    brand: "rexroth",
    price: 28900000,
    stock: 4,
    lead: 8,
    drawing: "cylinder",
    featured: true,
    specs: [
      ["bore", "50 mm"],
      ["stroke", "200 mm"],
      ["pressure", "160 bar"],
      ["mount", "پایه‌های MP5"],
      ["flow", "تا 30 l/min"],
    ],
    fa: [
      "سیلندر هیدرولیک ۵۰ در ۲۰۰",
      "سیلندر روغنی با بدنه کشیده‌شده و آب‌بندی PTFE برای پرس و گیره.",
      "قطر پیستون ۵۰ و کورس ۲۰۰ میلی‌متر است. فشار کاری تا ۱۶۰ بار و نصب از نوع پایه‌دار MP5.",
    ],
    en: ["Hydraulic cylinder 50 x 200", "Tie-rod cylinder with PTFE seals for presses and clamps up to 160 bar."],
    ar: ["أسطوانة هيدروليكية ٥٠×٢٠٠", "أسطوانة بأختام PTFE للضغط حتى ١٦٠ بار."],
  },
  {
    slug: "parker-hose-100r2-1-2",
    sku: "PAR-100R2-08",
    cat: "hydraulics",
    brand: "parker",
    price: 640000,
    stock: 400,
    lead: 2,
    moq: 10,
    unit: "متر",
    drawing: "cylinder",
    specs: [
      ["type", "شلنگ هیدرولیک SAE 100R2"],
      ["size", "1/2 اینچ"],
      ["pressure", "275 bar"],
      ["temperature", "100 °C"],
      ["material", "لاستیک نیتریل با تقویت سیمی"],
    ],
    fa: [
      "شلنگ هیدرولیک دو الیاف SAE 100R2",
      "شلنگ فشار متوسط با دو لایه مفتول فولادی برای مدارهای روغن.",
      "فشار کاری ۲۷۵ بار و دمای مجاز تا ۱۰۰ درجه است. به صورت متری و با اتصالات سریع تحویل می‌شود.",
    ],
    en: ["SAE 100R2 hydraulic hose 1/2 inch", "Two-wire braided hose rated 275 bar for oil circuits."],
    ar: ["خرطوم هيدروليكي SAE 100R2 نصف بوصة", "خرطوم بطبقتين سلكيتين حتى ٢٧٥ بار."],
  },
  {
    slug: "rexroth-valve-4we6",
    sku: "REX-4WE6-D6X",
    cat: "hydraulics",
    brand: "rexroth",
    price: 18200000,
    stock: 7,
    lead: 10,
    drawing: "cylinder",
    specs: [
      ["type", "شیر جهت‌دهنده 4/3"],
      ["size", "NG6 — CETOP 3"],
      ["pressure", "315 bar"],
      ["flow", "تا 80 l/min"],
      ["supply", "24 V DC"],
    ],
    fa: [
      "شیر جهت‌دهنده ۴/۳ سایز ۶ با سولنوئید ۲۴ ولت",
      "شیر برقی برای کنترل جهت حرکت سیلندر در مدار هیدرولیک.",
      "نصب روی بلوک با استاندارد CETOP 3 انجام می‌شود. فنر برگشت و سولنوئید ۲۴ ولت دارد.",
    ],
    en: ["Directional valve 4/3 NG6", "Solenoid valve for cylinder direction control, CETOP 3 mounting."],
    ar: ["صمام اتجاهي 4/3 NG6", "صمام كهربائي للتحكم باتجاه الأسطوانة."],
  },
  {
    slug: "parker-coupling-1-2",
    sku: "PAR-QC-08-S",
    cat: "hydraulics",
    brand: "parker",
    price: 1950000,
    stock: 55,
    lead: 3,
    drawing: "cylinder",
    specs: [
      ["type", "اتصال سریع هیدرولیک"],
      ["size", "1/2 اینچ"],
      ["pressure", "350 bar"],
      ["material", "فولاد پوشش‌دار"],
      ["connection", "رزوه‌ای BSP"],
    ],
    fa: [
      "اتصال سریع هیدرولیک نیم‌اینچ",
      "کوپلینگ سریع با سوپاپ یک‌طرفه برای اتصال و جداسازی شلنگ تحت فشار.",
      "نشتی را هنگام جداسازی محدود می‌کند. بدنه فولادی با پوشش ضدزنگ است.",
    ],
    en: ["Hydraulic quick coupling 1/2 inch", "Coupling with poppet valve for connecting hoses under pressure."],
    ar: ["وصلة سريعة هيدروليكية نصف بوصة", "وصلة بصمام لمنع التسرب عند الفصل."],
  },
  {
    slug: "rexroth-relief-dbds10",
    sku: "REX-DBDS10-P-315",
    cat: "hydraulics",
    brand: "rexroth",
    price: 12800000,
    stock: 0,
    lead: 18,
    drawing: "cylinder",
    specs: [
      ["type", "شیر فشار شکن مستقیم"],
      ["size", "NG10"],
      ["pressure", "315 bar"],
      ["flow", "تا 60 l/min"],
      ["connection", "کارتریجی"],
    ],
    fa: [
      "شیر فشار شکن DBDS سایز ۱۰",
      "شیر محدودکننده فشار کارتریجی برای حفاظت مدار در برابر فشار اضافی.",
      "فشار تنظیم با پیچ روی بدنه تغییر می‌کند. برای پمپ‌های دبی متوسط مناسب است.",
    ],
    en: ["DBDS10 pressure relief valve", "Cartridge relief valve protecting the circuit from overpressure."],
    ar: ["صمام تنفيس ضغط DBDS10", "صمام خرطوشي لحماية الدائرة من الضغط الزائد."],
  },
];

const ARTICLES = [
  {
    slug: "bearing-selection-by-load-and-speed",
    tag: "bearings",
    author: "واحد فنی khaleq",
    published_at: "2026-09-14",
    reading_minutes: 6,
    fa: {
      title: "انتخاب بلبرینگ بر اساس بار و دور کاری",
      excerpt: "اشتباه رایج در انتخاب بلبرینگ، نگاه کردن به قطر شفت به‌تنهایی است. سه پارامتر بار، دور و محیط کار باید با هم دیده شوند.",
      body: [
        "اولین قدم، تعیین نوع بار است. اگر بار عمدتاً شعاعی است و دور متوسط، بلبرینگ شیار عمیق انتخاب درستی است. برای بارهای شعاعی سنگین با شفت بزرگ، رولبرینگ استوانه‌ای ظرفیت بیشتری می‌دهد و در عین حال اجازه انبساط محوری می‌دهد.",
        "پارامتر دوم دور کاری است. عدد دور مجاز در کاتالوگ برای بار و روان‌کاری استاندارد است؛ در محیط گرم یا با آب‌بندی لاستیکی باید ضریب کاهش اعمال شود. برای مثال بلبرینگ 6205-2RS1 با آب‌بندی لاستیکی دور مجاز کمتری از نسخه باز دارد.",
        "پارامتر سوم محیط است. گردوغبار، رطوبت و شست‌وشوی روزانه تعیین می‌کند آب‌بندی لاستیکی لازم است یا حفاظ فلزی کافی است. در خطوط غذایی، بلبرینگ فولاد زنگ‌نزن با روان‌کار مجاز خوراکی انتخاب می‌شود.",
      ].join("\n\n"),
    },
    en: {
      title: "Selecting a bearing by load, speed and environment",
      excerpt: "The common mistake is choosing by shaft diameter alone. Load, speed and environment have to be read together.",
      body: [
        "Start with the load direction. A deep groove ball bearing suits moderate radial loads at moderate speed. For heavy radial loads on a large shaft, a cylindrical roller bearing gives more capacity and allows axial expansion.",
        "Then check the speed. The catalogue rating assumes standard load and lubrication; apply a reduction factor for hot environments or rubber seals. A sealed 6205-2RS1 runs slower than the open version of the same size.",
        "Finally, read the environment. Dust, moisture and daily washdown decide whether a rubber seal is required and whether food-grade grease is mandatory.",
      ].join("\n\n"),
    },
    ar: {
      title: "اختيار المحمل حسب الحمل والسرعة",
      excerpt: "الخطأ الشائع هو الاختيار حسب قطر العمود فقط. يجب قراءة الحمل والسرعة والبيئة معاً.",
      body: [
        "ابدأ باتجاه الحمل. المحمل الكروي الأخدودي مناسب للأحمال الشعاعية المتوسطة، والمحمل الأسطواني يعطي سعة أكبر مع السماح بالتمدد المحوري.",
        "ثم راجع السرعة: القيم في الكتالوج تفترض تزييتاً قياسياً، ويجب تطبيق معامل تخفيض في البيئات الحارة أو مع الإحكام المطاطي.",
        "أخيراً اقرأ البيئة: الغبار والرطوبة والغسل اليومي تحدد نوع الإحكام ونوع الشحم المطلوب.",
      ].join("\n\n"),
    },
  },
  {
    slug: "bolt-torque-and-preload",
    tag: "fasteners",
    author: "واحد فنی khaleq",
    published_at: "2026-08-02",
    reading_minutes: 5,
    fa: {
      title: "گشتاور بستن پیچ: از جدول تا واقعیت کارگاه",
      excerpt: "جدول گشتاور نقطه شروع است، نه پاسخ نهایی. اصطکاک رزوه و سطح زیر سر پیچ تعیین می‌کند چه پیش‌باری واقعاً ایجاد می‌شود.",
      body: [
        "گشتاور اعمالی سه کار انجام می‌دهد: کشش پیچ، غلبه بر اصطکاک رزوه و غلبه بر اصطکاک سطح زیر سر. در پیچ‌های خشک، تا ۵۰ درصد گشتاور صرف اصطکاک می‌شود و به پیش‌بار تبدیل نمی‌شود.",
        "به همین دلیل جدول‌های گشتاور برای حالت روغن‌کاری‌شده و خشک متفاوت‌اند. اگر پیچ گالوانیزه را با گشتاور جدول پیچ روغنی ببندید، احتمال پارگی رزوه یا خوردگی تنشی افزایش می‌یابد.",
        "برای اتصالات حساس، روش کشش مستقیم یا اندازه‌گیری طول پیچ دقیق‌تر از آچار گشتاور است. در اتصالات تکراری، گشتاور را با نمونه‌گیری دوره‌ای کنترل کنید.",
      ].join("\n\n"),
    },
    en: {
      title: "Bolt torque: from the table to the workshop floor",
      excerpt: "A torque table is a starting point. Thread and under-head friction decide the preload actually achieved.",
      body: [
        "Applied torque does three things: stretches the bolt, overcomes thread friction and overcomes under-head friction. On dry fasteners up to half the torque is lost to friction.",
        "That is why tables differ for lubricated and dry conditions. Tightening a zinc plated bolt to a lubricated-table value risks thread stripping or stress corrosion.",
        "For critical joints, direct tensioning or bolt elongation measurement is more accurate than a torque wrench. On repeat assemblies, audit torque by sampling.",
      ].join("\n\n"),
    },
    ar: {
      title: "عزم شد البراغي: من الجدول إلى الورشة",
      excerpt: "جدول العزم نقطة بداية، والاحتكاك يحدد الشد الفعلي.",
      body: [
        "العزم المطبق يوزع بين شد البرغي واحتكاك السن واحتكاك ما تحت الرأس، ويمكن أن يضيع نصفه في الاحتكاك الجاف.",
        "لذلك تختلف الجداول بين الحالة الجافة والمزيتة، واستخدام قيمة مزيتة على برغي مجلفن يهدد السن.",
        "للوصلات الحرجة، القياس المباشر للاستطالة أدق من مفتاح العزم.",
      ].join("\n\n"),
    },
  },
  {
    slug: "inductive-sensor-installation",
    tag: "sensors",
    author: "واحد فنی khaleq",
    published_at: "2026-06-21",
    reading_minutes: 4,
    fa: {
      title: "نصب سنسور القایی: چهار خطای پرهزینه",
      excerpt: "فاصله نصب، جنس هدف، تداخل سنسورهای مجاور و مسیر کابل چهار عاملی هستند که بیشترین خطای تشخیص را می‌سازند.",
      body: [
        "فاصله سوئیچ نامی برای هدف فولادی استاندارد اندازه‌گیری شده است. برای آلومینیوم و برنج باید ضریب کاهش اعمال شود؛ در غیر این صورت سنسور دیر یا هرگز عمل نمی‌کند.",
        "سنسورهای مجاور باید حداقل به اندازه دو برابر قطر بدنه از هم فاصله داشته باشند. نصب چسبیده باعث تداخل میدان مغناطیسی و عمل کاذب می‌شود.",
        "کابل سنسور را از کنار کابل موتور و اینورتر عبور ندهید. القای نویز روی خروجی PNP باعث پالس‌های اشتباه در ورودی PLC می‌شود؛ در این شرایط کابل شیلددار و اتصال شیلد به زمین توصیه می‌شود.",
        "در پایان، فاصله نصب را با نشانگر LED روی سنسور تنظیم و روی خط تولید تست کنید، نه روی میز کار.",
      ].join("\n\n"),
    },
    en: {
      title: "Installing an inductive sensor: four costly mistakes",
      excerpt: "Mounting distance, target material, adjacent sensor interference and cable routing cause most false triggers.",
      body: [
        "The nominal switching distance is rated on a standard steel target. Apply a reduction factor for aluminium and brass, otherwise the sensor triggers late or not at all.",
        "Keep adjacent sensors at least two body diameters apart; mounting them flush creates field interference and false triggering.",
        "Do not route the sensor cable next to motor or inverter cables. Induced noise on a PNP output produces false pulses at the PLC input; use shielded cable and bond the shield.",
        "Finally, set the mounting distance using the sensor LED and test on the line, not on the bench.",
      ].join("\n\n"),
    },
    ar: {
      title: "تركيب الحساس الحثي: أربعة أخطاء مكلفة",
      excerpt: "مسافة التركيب ومادة الهدف والتداخل وتوجيه الكابل أسباب معظم الإنذارات الخاطئة.",
      body: [
        "مسافة السويتش الاسمية مقاسة على هدف فولاذي، ويجب تطبيق معامل تخفيض للألمنيوم والنحاس الأصفر.",
        "اترك بين الحساسات المتجاورة ضعف قطر الجسم على الأقل لتفادي تداخل المجال.",
        "لا تمرر كابل الحساس بجوار كابلات المحركات والعواكس، واستخدم كابلاً محمياً مؤرضاً.",
      ].join("\n\n"),
    },
  },
];

const PAGES: Array<{
  slug: string;
  fa: [string, string];
  en: [string, string];
  ar: [string, string];
}> = [
  {
    slug: "about",
    fa: [
      "درباره ما",
      "khaleq تأمین‌کننده قطعات مکانیک، برق صنعتی و ابزار دقیق برای واحدهای تولیدی، پیمانکاران و تیم‌های نگهداری و تعمیرات است.\n\nسفارش‌ها از تهران ارسال می‌شوند و اقلام پرگردش روزانه بیرون می‌روند. برای کالاهای خاص، تأمین مستقیم از نمایندگی برند انجام می‌شود.\n\nسیاست ما ساده است: مشخصات فنی دقیق، موجودی واقعی و زمان تأمین قابل اتکا. اگر کالایی در کاتالوگ نیست، تیم فنی امکان تأمین آن را بررسی می‌کند.",
    ],
    en: [
      "About us",
      "Khaleq supplies mechanical parts, industrial electricals and instrumentation to manufacturers, contractors and maintenance teams.\n\nOrders ship from Tehran, with daily dispatch on fast-moving items. Special parts are sourced directly through brand representatives.\n\nOur policy is simple: accurate specifications, real stock and a reliable lead time. If a part is not in the catalog, the technical team assesses whether it can be sourced.",
    ],
    ar: [
      "من نحن",
      "تورّد khaleq قطع الميكانيكا والكهرباء الصناعية وأجهزة القياس للمصانع والمقاولين وفرق الصيانة.\n\nتُشحن الطلبات من طهران مع شحن يومي للأصناف سريعة الحركة، وتُورَّد القطع الخاصة عبر وكلاء العلامات.\n\nسياستنا: مواصفات دقيقة ومخزون حقيقي ومدة توريد موثوقة.",
    ],
  },
  {
    slug: "contact",
    fa: [
      "تماس با ما",
      "تلفن و واتساپ: +98 912 014 3697\nایمیل: khaleq.sa@gmail.com\nتلگرام: @Khaleq_salehi\n\nارسال سفارش‌ها از تهران به سراسر کشور انجام می‌شود.\n\nساعت پاسخگویی: شنبه تا چهارشنبه ۸ تا ۱۷، پنجشنبه ۸ تا ۱۳.\n\nبرای استعلام فنی، شماره کد کالا و تعداد را در پیام بنویسید تا سریع‌تر پاسخ بگیرید.",
    ],
    en: [
      "Contact",
      "Phone and WhatsApp: +98 912 014 3697\nEmail: khaleq.sa@gmail.com\nTelegram: @Khaleq_salehi\n\nOrders ship from Tehran across the country.\n\nHours: Saturday to Wednesday 8am to 5pm, Thursday 8am to 1pm.\n\nFor technical enquiries include the part number and quantity in your message.",
    ],
    ar: [
      "اتصل بنا",
      "الهاتف وواتساب: +98 912 014 3697\nالبريد: khaleq.sa@gmail.com\nتيليجرام: @Khaleq_salehi\n\nتُشحن الطلبات من طهران إلى جميع المدن.\n\nساعات العمل: السبت إلى الأربعاء ٨ إلى ٥.",
    ],
  },
  {
    slug: "faq",
    fa: [
      "پرسش‌های متداول",
      "آیا می‌توانم بدون ثبت‌نام سفارش بدهم؟\nبله. سفارش مهمان ثبت می‌شود و پیش‌فاکتور به ایمیل شما ارسال می‌شود.\n\nموجودی چطور به‌روز می‌شود؟\nموجودی روی صفحه هر کالا نمایش داده می‌شود و پس از هر ورود و خروج انبار به‌روزرسانی می‌شود.\n\nکالای بدون قیمت را چطور سفارش بدهم؟\nاز دکمه استعلام قیمت در صفحه کالا استفاده کنید؛ کارشناس فنی قیمت و زمان تأمین را اعلام می‌کند.\n\nحداقل سفارش چقدر است؟\nبرای هر کالا در جدول مشخصات ذکر شده است. بسته‌بندی برخی اقلام مضرب مشخصی دارد.\n\nارسال به شهرستان چطور انجام می‌شود؟\nبا باربری یا پست پیشتاز، بسته به وزن و ارزش کالا. هزینه در پیش‌فاکتور مشخص می‌شود.",
    ],
    en: [
      "FAQ",
      "Can I order without an account?\nYes. Guest checkout is available and the proforma is emailed to you.\n\nHow current is the stock figure?\nStock is shown on every item page and updated after each warehouse movement.\n\nHow do I order an item without a price?\nUse the request-a-price button on the item page and a specialist replies with price and lead time.\n\nWhat is the minimum order?\nIt is listed in the specification table for each part; some items ship in fixed pack multiples.\n\nHow are shipments outside Tehran handled?\nBy freight or express post, depending on weight and value. The cost appears on the proforma.",
    ],
    ar: [
      "أسئلة متكررة",
      "هل يمكن الطلب دون حساب؟\nنعم، الطلب كضيف متاح وتُرسل الفاتورة إلى بريدك.\n\nكيف يُحدَّث المخزون؟\nيظهر المخزون في صفحة كل قطعة ويُحدَّث بعد كل حركة مخزنية.\n\nكيف أطلب قطعة بدون سعر؟\nاستخدم زر طلب السعر في صفحة القطعة.\n\nما الحد الأدنى للطلب؟\nمذكور في جدول المواصفات لكل قطعة.",
    ],
  },
  {
    slug: "shipping",
    fa: [
      "ارسال و تحویل",
      "سفارش‌های ثبت‌شده تا ساعت ۱۳ در روزهای کاری، در همان روز از انبار خارج می‌شوند؛ سفارش‌های بعد از این ساعت روز کاری بعد ارسال می‌شوند.\n\nتحویل در تهران با پیک و در شهرستان با باربری یا پست پیشتاز انجام می‌شود. هزینه ارسال بر اساس وزن، حجم و مقصد در پیش‌فاکتور محاسبه می‌شود.\n\nبرای سفارش‌های بالای ۵۰ میلیون تومان، ارسال در تهران رایگان است.\n\nمسئولیت بسته‌بندی مناسب اقلام حساس (بلبرینگ، ابزار برش و ابزار دقیق) با ما است. در صورت آسیب در حمل، تا ۴۸ ساعت پس از تحویل اطلاع دهید.",
    ],
    en: [
      "Shipping and delivery",
      "Orders placed before 1pm on working days leave the warehouse the same day; later orders ship the next working day.\n\nTehran deliveries go by courier, other cities by freight or express post. Shipping cost is calculated on weight, volume and destination and shown on the proforma.\n\nOrders above 50 million Toman ship free within Tehran.\n\nSensitive items such as bearings, cutting tools and instruments are packed by us. Report transit damage within 48 hours of delivery.",
    ],
    ar: [
      "الشحن والتسليم",
      "الطلبات المسجلة قبل الساعة ١ ظهراً تُشحن في نفس اليوم، وما بعدها في يوم العمل التالي.\n\nيتم التسليم في طهران بالبريد السريع، وفي المدن الأخرى بالشحن أو البريد الممتاز، وتُحسب التكلفة حسب الوزن والوجهة.\n\nالشحن مجاني داخل طهران للطلبات فوق ٥٠ مليون تومان.",
    ],
  },
  {
    slug: "terms",
    fa: [
      "شرایط و قوانین",
      "ثبت سفارش در khaleq به معنی پذیرش شرایط زیر است.\n\nقیمت‌ها به تومان و بدون مالیات بر ارزش افزوده نمایش داده می‌شوند؛ مالیات در پیش‌فاکتور اضافه می‌شود. قیمت کالاهای وارداتی تابع نرخ ارز روز است و تا زمان صدور پیش‌فاکتور قطعی نیست.\n\nموجودی و زمان تأمین پس از ثبت سفارش توسط کارشناس تأیید می‌شود. در صورت نبود موجودی، سفارش با هماهنگی خریدار به‌روزرسانی یا لغو می‌شود.\n\nکالای استاندارد تا ۷ روز پس از تحویل، در صورت باز نشدن بسته‌بندی، قابل مرجوعی است. اقلام سفارشی و برش‌خورده مرجوعی ندارند.\n\nگارانتی کالا تابع گارانتی برند است و khaleq واسطه تأمین است.",
    ],
    en: [
      "Terms",
      "Placing an order means accepting these terms.\n\nPrices are shown in Toman excluding VAT, which is added on the proforma. Imported part prices follow the daily exchange rate and are confirmed on the proforma.\n\nStock and lead time are confirmed by a specialist after ordering; if an item is unavailable the order is updated or cancelled with the buyer.\n\nStandard items can be returned within 7 days if the packaging is unopened. Cut and custom items are non-returnable.\n\nWarranty follows the brand warranty; Khaleq acts as the supply channel.",
    ],
    ar: [
      "الشروط",
      "تسجيل الطلب يعني قبول هذه الشروط.\n\nالأسعار بالتومان دون ضريبة القيمة المضافة التي تُضاف في الفاتورة. أسعار القطع المستوردة تتبع سعر الصرف اليومي.\n\nيُؤكد المخزون ومدة التوريد بعد الطلب من قبل مختص.\n\nالقطع القياسية قابلة للإرجاع خلال ٧ أيام إذا كانت العبوة مغلقة.",
    ],
  },
  {
    slug: "privacy",
    fa: [
      "حریم خصوصی",
      "اطلاعاتی که در فرم سفارش یا استعلام وارد می‌کنید فقط برای پردازش همان درخواست و ارتباط با شما استفاده می‌شود.\n\nاطلاعات تماس با هیچ شرکت ثالثی برای بازاریابی به اشتراک گذاشته نمی‌شود. خبرنامه فقط با رضایت شما ارسال می‌شود و لغو آن با یک کلیک ممکن است.\n\nداده سفارش‌ها برای پیگیری گارانتی و سابقه خرید نگهداری می‌شود. برای حذف اطلاعات خود با ایمیل khaleq.sa@gmail.com تماس بگیرید.",
    ],
    en: [
      "Privacy",
      "Details you enter in an order or quote form are used only to process that request and contact you.\n\nContact data is not shared with third parties for marketing. The newsletter is opt-in and unsubscribing takes one click.\n\nOrder data is retained for warranty and purchase history. To have your data removed, email khaleq.sa@gmail.com.",
    ],
    ar: [
      "الخصوصية",
      "تُستخدم البيانات التي تدخلها في نموذج الطلب لمعالجة طلبك والتواصل معك فقط.\n\nلا تُشارك بيانات الاتصال مع أي طرف ثالث للتسويق، والنشرة اختيارية.\n\nلحذف بياناتك راسل khaleq.sa@gmail.com.",
    ],
  },
];

function specsJson(specs: Spec[]): string {
  return JSON.stringify(
    specs.map(([key, value]) => {
      const labels = SPEC_LABELS[key] ?? [key, key, key];
      return { fa: labels[0], en: labels[1], ar: labels[2], v: value };
    }),
  );
}

export async function seedDatabase(db: D1): Promise<void> {
  const now = new Date().toISOString();
  const inserts: Array<{ query: string; params: unknown[] }> = [];

  CATEGORIES.forEach((category, index) => {
    const id = index + 1;
    inserts.push({
      query: "INSERT INTO categories (id, slug, sort_order, drawing) VALUES (?, ?, ?, ?)",
      params: [id, category.slug, category.sort, category.drawing],
    });
    (["fa", "en", "ar"] as const).forEach((locale) => {
      const row = category[locale];
      inserts.push({
        query:
          "INSERT INTO category_i18n (category_id, locale, name, blurb, meta_title, meta_description) VALUES (?, ?, ?, ?, ?, ?)",
        params: [id, locale, row[0], row[1], row[0], row[1]],
      });
    });
  });

  BRANDS.forEach((brand, index) => {
    inserts.push({
      query: "INSERT INTO brands (id, slug, name, country) VALUES (?, ?, ?, ?)",
      params: [index + 1, brand[0], brand[1], brand[2]],
    });
  });

  const categoryIds = new Map(CATEGORIES.map((category, index) => [category.slug, index + 1]));
  const brandIds = new Map(BRANDS.map((brand, index) => [brand[0], index + 1]));

  PRODUCTS.forEach((product, index) => {
    const id = index + 1;
    inserts.push({
      query:
        "INSERT INTO products (id, slug, sku, category_id, brand_id, price, stock, lead_days, moq, pack_size, unit, drawing, specs_json, featured, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      params: [
        id,
        product.slug,
        product.sku,
        categoryIds.get(product.cat) ?? 1,
        brandIds.get(product.brand) ?? null,
        product.price,
        product.stock,
        product.lead ?? 0,
        product.moq ?? 1,
        product.pack ?? 1,
        product.unit ?? "عدد",
        product.drawing,
        specsJson(product.specs),
        product.featured ? 1 : 0,
        now,
      ],
    });

    inserts.push({
      query:
        "INSERT INTO product_i18n (product_id, locale, name, summary, description, meta_title, meta_description) VALUES (?, 'fa', ?, ?, ?, ?, ?)",
      params: [id, product.fa[0], product.fa[1], product.fa[2], product.fa[0], product.fa[1]],
    });
    inserts.push({
      query:
        "INSERT INTO product_i18n (product_id, locale, name, summary, description, meta_title, meta_description) VALUES (?, 'en', ?, ?, ?, ?, ?)",
      params: [id, product.en[0], product.en[1], product.en[1], product.en[0], product.en[1]],
    });
    inserts.push({
      query:
        "INSERT INTO product_i18n (product_id, locale, name, summary, description, meta_title, meta_description) VALUES (?, 'ar', ?, ?, ?, ?, ?)",
      params: [id, product.ar[0], product.ar[1], product.ar[1], product.ar[0], product.ar[1]],
    });
  });

  ARTICLES.forEach((article, index) => {
    const id = index + 1;
    inserts.push({
      query:
        "INSERT INTO articles (id, slug, author, published_at, reading_minutes, tag, published) VALUES (?, ?, ?, ?, ?, ?, 1)",
      params: [id, article.slug, article.author, article.published_at, article.reading_minutes, article.tag],
    });
    (["fa", "en", "ar"] as const).forEach((locale) => {
      const row = article[locale];
      inserts.push({
        query:
          "INSERT INTO article_i18n (article_id, locale, title, excerpt, body, meta_title, meta_description) VALUES (?, ?, ?, ?, ?, ?, ?)",
        params: [id, locale, row.title, row.excerpt, row.body, row.title, row.excerpt],
      });
    });
  });

  PAGES.forEach((page) => {
    (["fa", "en", "ar"] as const).forEach((locale) => {
      const row = page[locale];
      inserts.push({
        query:
          "INSERT INTO pages (slug, locale, title, body, meta_title, meta_description) VALUES (?, ?, ?, ?, ?, ?)",
        params: [page.slug, locale, row[0], row[1], row[0], row[1].split("\n")[0] ?? ""],
      });
    });
  });

  await runSeedBatch(db, inserts);
}

async function runSeedBatch(
  db: D1,
  entries: Array<{ query: string; params: unknown[] }>,
): Promise<void> {
  const chunkSize = 40;
  for (let index = 0; index < entries.length; index += chunkSize) {
    const chunk = entries.slice(index, index + chunkSize);
    await db.batch(chunk.map((entry) => db.prepare(entry.query).bind(...entry.params)));
  }
}
