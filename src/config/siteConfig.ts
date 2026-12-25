/**
 * ============================================================================
 *  ملف الإعدادات الموحد — مطعم سماط (Simat Restaurant · Doha, Qatar)
 * ============================================================================
 */

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
}

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ItemOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  multiSelect?: boolean;
  options: ItemOption[];
}

export interface CatalogItem {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  image: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'Talabat' | 'Direct';
  avatarInitials: string;
}

export interface BusinessHour {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    englishName: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    monogram: string;
    currencySymbol: string;
    currencyPosition: 'prefix' | 'suffix';
    announcement: string;
    isAnnouncementEnabled: boolean;
  };
  theme: ThemeConfig;
  contact: {
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'استلام من الفرع' | 'توصيل' | 'حجز طاولة'>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightedWord: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    ratingScore: string;
    ratingCount: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  trustStrip: Array<{ title: string; subtitle: string; icon: 'flame' | 'clock' | 'sparkles' | 'shield' }>;
  categories: Category[];
  items: CatalogItem[];
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    averageRating: string;
    totalReviews: string;
    ctaLabel: string;
    items: Review[];
  };
  location: {
    eyebrow: string;
    title: string;
    addressLine1: string;
    addressLine2: string;
    neighborhood: string;
    landmark: string;
    parkingNote: string;
    mapQueryUrl: string;
    coordinatesLabel: string;
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
    hours: BusinessHour[];
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'مطعم سماط',
    englishName: 'Simat Restaurant',
    shortName: 'سماط',
    tagline: 'مأكولات خليجية وبحرية أصيلة · الدوحة',
    subTagline: 'مجبوس هامور، سمك صافي مشوي، أطباق بحرية خليجية وصيادية أصيلة.',
    monogram: 'س',
    currencySymbol: 'ر.ق',
    currencyPosition: 'suffix',
    announcement: 'ضيافة الغداء القطري: خصم خاص على صينية سماط البحرية عند الحجز عبر الواتساب',
    isAnnouncementEnabled: true,
  },

  theme: {
    primary: '#1C1A18',
    primaryHover: '#11100E',
    primaryForeground: '#FFFFFF',
    accent: '#C8963E',
    accentSoft: '#F9F2E3',
    background: '#F8F6F1',
    surface: '#FFFFFF',
    surfaceAlt: '#EFECE5',
    text: '#1A1816',
    textMuted: '#645D54',
    border: '#E3DDD2',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: '97466664448',
    displayPhone: '+974 6666 4448',
    email: 'reservations@simat.qa',
    instagramHandle: '@simat.qa',
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage:
      'السلام عليكم مطعم سماط، أرغب في حجز طاولة أو الطلب من المنيو.',
    orderHeading: 'طلب جديد — مطعم سماط (الدوحة)',
    orderModes: ['استلام من الفرع', 'توصيل', 'حجز طاولة'],
  },

  hero: {
    eyebrow: 'الدوحة، قطر · يومياً من 12:00 ظهراً – 12:30 صباحاً',
    headline: 'أصالة المذاق الخليجي',
    highlightedWord: 'وخيرات البحر في الدوحة.',
    description:
      'مجبوس الهامور القطري، سمك الصافي والكنعد المشوي على الفحم، وأطباق الروبيان والصيادية ببهاراتنا الخليجية الأصيلة — اطلب أو احجز طاولتك فوراً عبر الواتساب.',
    primaryCta: 'تصفح المنيو',
    secondaryCta: 'احجز عبر الواتساب',
    heroImage: '/images/hero.jpg',
    heroImageAlt: 'سفرة مطعم سماط للأطباق الخليجية والمأكولات البحرية في الدوحة',
    ratingScore: '4.9',
    ratingCount: '980+ تقييم',
    floatingCardTitle: 'طازج من خليج الدوحة',
    floatingCardSubtitle: 'هامور، صافي، كنعد وروبيان طازج يصل يومياً',
    stats: [
      { value: '20 د', label: 'متوسط التجهيز' },
      { value: '100%', label: 'أسماك خليجية طازجة' },
      { value: '4.9★', label: 'تقييم الضيوف في الدوحة' },
    ],
  },

  trustStrip: [
    {
      title: 'صيد الخليج اليومي',
      subtitle: 'توريد صباحي من سوق السمك',
      icon: 'sparkles',
    },
    {
      title: 'طبخ خليجي أصيل',
      subtitle: 'بهارات قطرية ومحمرة على أصولها',
      icon: 'flame',
    },
    {
      title: 'حجز وطلب فوري',
      subtitle: 'عبر الواتساب خلال ثوانٍ',
      icon: 'clock',
    },
    {
      title: 'مجالس وجلسات عائلية',
      subtitle: 'ضيافة قطرية وخصوصية كاملة',
      icon: 'shield',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'جميع الأطباق',
      description: 'كافة الأطباق الخليجية والبحرية والمقبلات',
    },
    {
      id: 'gulf-mains',
      label: 'الأطباق الخليجية',
      description: 'مجبوس هامور، صيادية، ومرقة روبيان قطرية',
    },
    {
      id: 'platters',
      label: 'الصواني المشكلة',
      description: 'صواني سماط البحرية للعائلات والولائم',
    },
    {
      id: 'grilled-fish',
      label: 'الأسماك المشوية',
      description: 'صافي، هامور، وسيباس مشوي على الفحم',
    },
    {
      id: 'shrimp',
      label: 'الروبيان والمقبلات',
      description: 'روبيان مشوي، كاليماري وسلطات',
    },
    {
      id: 'drinks',
      label: 'المشروبات والضيافة',
      description: 'كرك بالزعفران وعصائر طازجة',
    },
  ],

  items: [
    {
      id: 'simat-hamour-machboos',
      name: 'مجبوس هامور قطري فاخر',
      shortDescription: 'أرز بسمتي بالزعفران والهيل والليمون الأسود مع فيليه هامور مقرمش وحشو بصل.',
      description:
        'طبقنا الأشهر في الدوحة: أرز بسمتي مطهو بمرق الهامور الغني والزعفران واللومي والبهارات القطرية، يُقدّم مع قطعة هامور طازجة محمرة، حشو البصل والزبيب، والدقوس المنزلي الحار.',
      price: 115,
      categoryId: 'gulf-mains',
      image: '/images/sayadeya-rice.jpg',
      badge: 'توقيع سماط',
      featured: true,
      popular: true,
      tags: ['خليجي أصيل', 'الأكثر طلباً'],
      prepTime: '20 دقيقة',
      caloriesOrDuration: 'يكفي شخص واحد',
      optionGroups: [
        {
          id: 'fish-prep',
          title: 'تجهيز الهامور',
          required: true,
          options: [
            { id: 'fried', label: 'هامور محمر تقليدي', priceDelta: 0 },
            { id: 'grilled', label: 'هامور مشوي على الفحم', priceDelta: 5 },
          ],
        },
        {
          id: 'extras',
          title: 'إضافات الضيافة',
          multiSelect: true,
          options: [
            { id: 'extra-hashu', label: 'حشو بصل وزبيب إضافي', priceDelta: 10 },
            { id: 'daqqous', label: 'دقوس ومعبوج قطري خاص', priceDelta: 8 },
          ],
        },
      ],
    },
    {
      id: 'simat-gulf-platter',
      name: 'صينية سماط البحرية الخليجية',
      shortDescription: 'تشكيلة فاخرة من الهامور المشوي، روبيان جامبو، كاليماري، مع أرز الصيادية.',
      description:
        'صينية مثالية للمشاركة: تضم سمك هامور مشوي بخلطة التمر الهندي، روبيان جامبو بتتبيلة الزعفران والثوم، حلقات كاليماري، وأرز صيادية بالبصل المكرمل مع الطحينة والدقوس.',
      price: 210,
      compareAtPrice: 245,
      categoryId: 'platters',
      image: '/images/seafood-platter.jpg',
      badge: 'الأكثر مبيعاً',
      featured: true,
      popular: true,
      tags: ['للمشاركة', 'طازج يومياً'],
      prepTime: '25 دقيقة',
      caloriesOrDuration: 'يكفي 2–3 أشخاص',
      optionGroups: [
        {
          id: 'size',
          title: 'حجم الصينية',
          required: true,
          options: [
            { id: 'medium', label: 'ثنائية (2–3 أشخاص)', priceDelta: 0 },
            { id: 'majlis', label: 'صينية المجلس (4–5 أشخاص)', priceDelta: 130 },
          ],
        },
      ],
    },
    {
      id: 'gulf-grilled-shrimp',
      name: 'روبيان جامبو مشوي بالبهارات الخليجية',
      shortDescription: 'روبيان جامبو مشوي مع زبدة الثوم، الكزبرة، والليمون الأسود والزعفران.',
      description:
        'روبيان خليجي طازج مفتوح الظهر، مشوي على النار مع زبدة الأعشاب والزعفران والبهارات الدافئة، يُقدّم مع الليمون المشوي وصلصة الطحينة بالليمون.',
      price: 125,
      categoryId: 'shrimp',
      image: '/images/grilled-shrimp.jpg',
      badge: 'نكهة خاصة',
      featured: true,
      popular: true,
      tags: ['خالي من الجلوتين', 'مشوي'],
      prepTime: '15 دقيقة',
      caloriesOrDuration: '520 سعرة',
      optionGroups: [
        {
          id: 'spice',
          title: 'مستوى البهارات',
          required: true,
          options: [
            { id: 'classic', label: 'خلطة الزعفران والليمون', priceDelta: 0 },
            { id: 'spicy', label: 'خلطة خليجية حارة', priceDelta: 0 },
          ],
        },
      ],
    },
    {
      id: 'charcoal-safi-fish',
      name: 'هامور مشوي على الفحم',
      shortDescription: 'سمك هامور خليجي طازج مشوي على الجمر بتتبيلة الكزبرة والليمون والثوم.',
      description:
        'الهامور القطري الطازج يُشوى على الفحم ليحافظ على نكهته الأصيلة ويُقدّم مع الليمون والجرجير والدقوس والخبز الساخن.',
      price: 118,
      categoryId: 'grilled-fish',
      image: '/images/grilled-fish.jpg',
      tags: ['مشوي على الفحم', 'خليجي أصيل'],
      prepTime: '18 دقيقة',
      caloriesOrDuration: 'فيليه أو سمكة كاملة',
      optionGroups: [
        {
          id: 'rice-side',
          title: 'إضافة أرز',
          options: [
            { id: 'none', label: 'بدون أرز', priceDelta: 0 },
            { id: 'machboos-rice', label: 'أرز مجبوس بالزعفران', priceDelta: 24 },
            { id: 'sayadeya', label: 'أرز صيادية', priceDelta: 26 },
          ],
        },
      ],
    },
    {
      id: 'shrimp-biryani',
      name: 'برياني روبيان بالزعفران',
      shortDescription: 'أرز بسمتي مبهر بالزعفران والهيل والنعناع مع روبيان جامبو وبصل مقرمش.',
      description:
        'برياني خليجي فاخر مطهو على البخار مع الروبيان الطازج وماء الورد والزعفران واللوز المحمص، يُقدّم مع سلطة الروب بالخيار.',
      price: 96,
      categoryId: 'gulf-mains',
      image: '/images/sayadeya-rice.jpg',
      badge: 'مفضل الضيوف',
      tags: ['خليجي أصيل', 'مشبع'],
      prepTime: '18 دقيقة',
      caloriesOrDuration: '680 سعرة',
    },
    {
      id: 'arabic-mezze-platter',
      name: 'مقبلات عربية مشكلة',
      shortDescription: 'حمص بالطحينة، متبل باذنجان مشوي، تبولة، ورق عنب وخبز تنور ساخن.',
      description:
        'تشكيلة مقبلات عربية تقليدية محضّرة يومياً من أجود المكونات، مثالية لبداية الغداء أو العشاء.',
      price: 48,
      categoryId: 'shrimp',
      image: '/images/hero.jpg',
      tags: ['مقبلات', 'نباتي'],
      prepTime: '10 دقائق',
      caloriesOrDuration: 'تقديم للمشاركة',
    },
    {
      id: 'qatari-shrimp-marqa',
      name: 'مرقة روبيان قطرية مع أرز أبيض',
      shortDescription: 'مرقة روبيان تقليدية بالطماطم واللومي والكزبرة تُقدّم مع أرز بسمتي أبيض.',
      description:
        'وصفة منزلية دافئة من الروبيان المطبوخ في صلصة الطماطم واللومي العماني والثوم والكزبرة، تُقدّم مع أرز بسمتي بالهيل.',
      price: 92,
      categoryId: 'gulf-mains',
      image: '/images/grilled-shrimp.jpg',
      badge: 'تراثي',
      tags: ['خليجي أصيل', 'ساخن'],
      prepTime: '18 دقيقة',
      caloriesOrDuration: '590 سعرة',
    },
    {
      id: 'crispy-calamari-doha',
      name: 'حلقات كاليماري مقرمشة مع صوص الطحينة',
      shortDescription: 'حبار طازج مقرمش ببهار الليمون يُقدّم مع صوص الترتار والطحينة.',
      description:
        'مقبلات بحرية ساخنة ومقرمشة محضّرة يومياً، مثالية لبداية الغداء أو العشاء.',
      price: 52,
      categoryId: 'shrimp',
      image: '/images/seafood-platter.jpg',
      tags: ['مقبلات', 'مقرمش'],
      prepTime: '10 دقائق',
      caloriesOrDuration: '380 سعرة',
    },
    {
      id: 'saffron-karak-mint',
      name: 'ليمون بالنعناع أو كرك سماط بالزعفران',
      shortDescription: 'اختر عصير الليمون بالنعناع المنعش أو إبريق كرك سماط بالهيل والزعفران.',
      description:
        'مشروبات الضيافة المحضّرة طازجاً لمرافقة وجبتك أو الاستمتاع بها بعد الغداء.',
      price: 24,
      categoryId: 'drinks',
      image: '/images/hero.jpg',
      tags: ['ضيافة', 'طازج'],
      prepTime: '5 دقائق',
      caloriesOrDuration: 'تقديم فردي',
      optionGroups: [
        {
          id: 'drink-choice',
          title: 'اختيار المشروب',
          required: true,
          options: [
            { id: 'lemon-mint', label: 'عصير ليمون بالنعناع المثلج', priceDelta: 0 },
            { id: 'saffron-karak', label: 'كرك سماط بالزعفران والهيل', priceDelta: 2 },
          ],
        },
      ],
    },
  ],

  reviewsSection: {
    eyebrow: 'آراء ضيوفنا في الدوحة',
    title: 'تقييم 4.9 نجوم من أكثر من 980 ضيفاً',
    subtitle:
      'نفتخر بتقديم الضيافة القطرية الأصيلة والمأكولات البحرية الطازجة لضيوفنا في الدوحة.',
    averageRating: '4.9',
    totalReviews: '980',
    ctaLabel: 'احجز طاولتك الآن',
    items: [
      {
        id: 'r1',
        author: 'جاسم الكواري',
        role: 'ضيف دائم · الدوحة',
        rating: 5,
        date: 'قبل يومين',
        text: 'مجبوس الهامور في سماط يذكّرك بطبخ البيت الأصيل. حجزت مجلس العائلة عبر الواتساب قبل وصولنا وكان كل شيء جاهزاً وساخناً.',
        orderedItem: 'مجبوس هامور قطري فاخر',
        platform: 'Google',
        avatarInitials: 'ج ك',
      },
      {
        id: 'r2',
        author: 'مريم السليطي',
        role: 'تقييم موثق',
        rating: 5,
        date: 'قبل أسبوع',
        text: 'صينية سماط البحرية ممتازة جداً للمشاركة، الصافي والروبيان طازجان والخدمة راقية وهادئة في مشيرب.',
        orderedItem: 'صينية سماط البحرية الخليجية',
        platform: 'Google',
        avatarInitials: 'م س',
      },
      {
        id: 'r3',
        author: 'حمد المهندي',
        role: 'مرشد محلي',
        rating: 5,
        date: 'قبل أسبوعين',
        text: 'النظافة والاهتمام بالتفاصيل رائعة، والطلب عبر الواتساب يوفر وقتاً كبيراً عند الاستلام من الفرع.',
        orderedItem: 'روبيان جامبو مشوي بالبهارات الخليجية',
        platform: 'Instagram',
        avatarInitials: 'ح م',
      },
    ],
  },

  location: {
    eyebrow: 'موقعنا في الدوحة',
    title: 'تفضل بزيارتنا في مشيرب قلب الدوحة',
    addressLine1: 'شارع الكهرباء، مشيرب قلب الدوحة',
    addressLine2: 'الدوحة، دولة قطر',
    neighborhood: 'مشيرب قلب الدوحة',
    landmark: 'بالقرب من براحة مشيرب وسوق واقف',
    parkingNote: 'مواقف سفلية مجانية في مشيرب + خدمة صف السيارات',
    mapQueryUrl: 'https://maps.google.com/?q=Msheireb+Downtown+Doha+Qatar',
    coordinatesLabel: '25.2854° N · 51.5264° E',
    openLabel: 'مفتوح الآن',
    closedLabel: 'مغلق الآن',
    serviceRadius: 'توصيل ساخن لجميع مناطق الدوحة، الوكرة واللؤلؤة',
    hours: [
      { day: 'السبت', shortDay: 'سبت', hours: '12:00 ظهراً – 12:30 صباحاً' },
      { day: 'الأحد', shortDay: 'أحد', hours: '12:00 ظهراً – 12:00 منتصف الليل' },
      { day: 'الإثنين', shortDay: 'إثنين', hours: '12:00 ظهراً – 12:00 منتصف الليل' },
      { day: 'الثلاثاء', shortDay: 'ثلاثاء', hours: '12:00 ظهراً – 12:00 منتصف الليل' },
      { day: 'الأربعاء', shortDay: 'أربعاء', hours: '12:00 ظهراً – 12:30 صباحاً' },
      { day: 'الخميس', shortDay: 'خميس', hours: '12:00 ظهراً – 1:30 صباحاً' },
      { day: 'الجمعة', shortDay: 'جمعة', hours: '1:00 ظهراً – 1:30 صباحاً' },
    ],
  },

  footer: {
    blurb:
      'مطعم سماط — وجهتكم في الدوحة للاستمتاع بأشهى المأكولات الخليجية والأسماك الطازجة مع حجز وطلب فوري عبر الواتساب.',
    copyrightOwner: 'مطعم سماط · Simat Restaurant Doha',
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
