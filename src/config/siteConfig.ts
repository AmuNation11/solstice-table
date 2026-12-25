/**
 * ============================================================================
 *  SINGLE-FILE BRAND & CONTENT CONFIGURATION
 * ============================================================================
 *  Edit THIS file alone to rebrand the entire landing page & digital catalog.
 *  Changes to `brand.name`, `theme` hex colors, `contact.whatsappNumber`,
 *  `categories`, `items`, `reviews`, and `location` propagate everywhere.
 *
 *  Works seamlessly for cafés, restaurants, bakeries, salons, spas,
 *  clinics, fitness studios, or boutique retail shops.
 * ============================================================================
 */

export interface ThemeConfig {
  /** Main brand color (buttons, active tabs, badges, dark surfaces) */
  primary: string;
  /** Darker/pressed shade for primary hover states */
  primaryHover: string;
  /** Foreground text color displayed on top of `primary` */
  primaryForeground: string;
  /** Secondary highlight color (ratings, sale tags, subtle callouts) */
  accent: string;
  /** Soft tint of accent for subtle pills & highlights */
  accentSoft: string;
  /** Page canvas background */
  background: string;
  /** Card & modal background */
  surface: string;
  /** Secondary warm surface (chips, footer bands, inputs) */
  surfaceAlt: string;
  /** Primary body & heading ink */
  text: string;
  /** Secondary/muted descriptions & metadata */
  textMuted: string;
  /** Subtle borders & dividers */
  border: string;
  /** WhatsApp CTA brand color */
  whatsapp: string;
  /** WhatsApp CTA hover color */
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
  tags: string[]; // e.g., ['Vegetarian', 'Signature', 'New', 'Gluten-Free']
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
  emoji?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'Yelp' | 'Direct';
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
    /** International digits only, no "+" or spaces (e.g., "15551234567") */
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'Pickup' | 'Delivery' | 'Dine-In'>;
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
    hours: BusinessHour[];
    /** Current open status copy shown on badges */
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

/**
 * ----------------------------------------------------------------------------
 *  QUICK COLOR PRESETS (copy any block into `theme` below to instantly restyle)
 * ----------------------------------------------------------------------------
 *  Botanical Bistro (default): primary #1A3C34, accent #C85A32, bg #FAF7F2
 *  Velvet Espresso Café:       primary #2C1E18, accent #B87B3B, bg #FBF8F4
 *  Coastal Med Kitchen:        primary #16425B, accent #D96B43, bg #F6F8F9
 *  Boutique Wellness Spa:      primary #3F4A3C, accent #B5836B, bg #F9F6F3
 *  Modern Dental / Studio:     primary #111827, accent #0F766E, bg #F8FAFC
 * ----------------------------------------------------------------------------
 */

export const siteConfig: SiteConfig = {
  brand: {
    name: 'Solstice Table',
    shortName: 'Solstice',
    tagline: 'Artisan Kitchen & Coffee Bar',
    subTagline: 'Seasonal plates, laminated pastries & single-origin pours crafted fresh daily.',
    monogram: 'ST',
    currencySymbol: '$',
    currencyPosition: 'prefix',
    announcement: 'Morning pastry box: 20% off pre-orders placed via WhatsApp before 11 AM',
    isAnnouncementEnabled: true,
  },

  theme: {
    primary: '#1A3C34',
    primaryHover: '#132C26',
    primaryForeground: '#FFFFFF',
    accent: '#C85A32',
    accentSoft: '#F8EAE4',
    background: '#FAF7F2',
    surface: '#FFFFFF',
    surfaceAlt: '#F1ECE3',
    text: '#1B1815',
    textMuted: '#655D54',
    border: '#E4DDD2',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: '15552345678',
    displayPhone: '+1 (555) 234-5678',
    email: 'hello@solsticetable.example',
    instagramHandle: '@solsticetable',
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage:
      'Hi Solstice Table! I would like to reserve a table or ask about today’s menu.',
    orderHeading: 'New Order — Solstice Table',
    orderModes: ['Pickup', 'Delivery', 'Dine-In'],
  },

  hero: {
    eyebrow: 'Open Daily · 7:30 AM – 9:00 PM',
    headline: 'Slow mornings,',
    highlightedWord: 'unforgettable plates.',
    description:
      'Hand-shaped sourdough, chef-led seasonal bowls, and spiced specialty coffee — order ahead or book your table in seconds on WhatsApp.',
    primaryCta: 'Explore the Menu',
    secondaryCta: 'Book on WhatsApp',
    heroImage: '/images/hero.jpg',
    heroImageAlt: 'Sunlit spread of artisan shakshuka, sourdough tartine, and latte art on travertine',
    ratingScore: '4.9',
    ratingCount: '840+ reviews',
    floatingCardTitle: 'Fresh out of the oven',
    floatingCardSubtitle: 'Pistachio croissants baked at 7:30 AM & 11:00 AM',
    stats: [
      { value: '15 min', label: 'Avg. pickup prep' },
      { value: '100%', label: 'Organic local flour' },
      { value: '4.9★', label: 'Guest satisfaction' },
    ],
  },

  trustStrip: [
    {
      title: 'Baked every morning',
      subtitle: '48-hour fermented dough',
      icon: 'flame',
    },
    {
      title: 'Express pickup',
      subtitle: 'Ready in 12–18 minutes',
      icon: 'clock',
    },
    {
      title: 'WhatsApp concierge',
      subtitle: 'Zero app fees or logins',
      icon: 'sparkles',
    },
    {
      title: 'Dietary friendly',
      subtitle: 'Vegan & GF options daily',
      icon: 'shield',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'All Items',
      description: 'Every signature plate, pastry, and specialty pour',
    },
    {
      id: 'brunch',
      label: 'All-Day Brunch',
      description: 'Savory skillets & sourdough tartines',
    },
    {
      id: 'bowls',
      label: 'Harvest Bowls',
      description: 'Seasonal mains packed with vibrant flavor',
    },
    {
      id: 'bakery',
      label: 'Artisan Bakery',
      description: 'Laminated viennoiserie & sweet bakes',
    },
    {
      id: 'coffee',
      label: 'Coffee & Elixirs',
      description: 'Single-origin espresso & house botanicals',
    },
    {
      id: 'catering',
      label: 'Boxes & Table Sets',
      description: 'Curated bundles for gatherings & gifting',
    },
  ],

  items: [
    {
      id: 'truffle-mushroom-tartine',
      name: 'Wild Mushroom & Truffle Tartine',
      shortDescription: 'Roasted chanterelles, whipped ricotta, thyme & aged olive oil on country sourdough.',
      description:
        'Thick-cut hearth sourdough toasted until golden, generously spread with lemon-whipped sheep milk ricotta, topped with charred wild mushrooms, black truffle drizzle, crispy sage, and flaky sea salt.',
      price: 16.5,
      categoryId: 'brunch',
      image: '/images/featured-truffle-tartine.jpg',
      badge: 'Chef Signature',
      featured: true,
      popular: true,
      tags: ['Vegetarian', 'Signature'],
      prepTime: '12 min',
      caloriesOrDuration: '520 kcal',
      optionGroups: [
        {
          id: 'bread',
          title: 'Bread Choice',
          required: true,
          options: [
            { id: 'sourdough', label: 'Country Sourdough', priceDelta: 0 },
            { id: 'seeded-gf', label: 'Seeded Gluten-Free Loaf', priceDelta: 2.5 },
          ],
        },
        {
          id: 'extras',
          title: 'Add Extras',
          multiSelect: true,
          options: [
            { id: 'poached-egg', label: 'Organic Poached Egg', priceDelta: 3 },
            { id: 'avocado', label: 'Charred Avocado Half', priceDelta: 3.5 },
            { id: 'burrata', label: 'Fresh Pugliese Burrata', priceDelta: 5 },
          ],
        },
      ],
    },
    {
      id: 'pistachio-rose-croissant',
      name: 'Roasted Pistachio Cream Croissant',
      shortDescription: '27-layer butter croissant filled with velvet Sicilian pistachio cream & crushed nuts.',
      description:
        'Hand-laminated French butter croissant baked to a deep caramelized crunch and piped to order with house-ground roasted pistachio diplomat cream, a whisper of orange blossom, and toasted Bronte pistachios.',
      price: 7.5,
      compareAtPrice: 8.5,
      categoryId: 'bakery',
      image: '/images/featured-pistachio-croissant.jpg',
      badge: 'Most Ordered',
      featured: true,
      popular: true,
      tags: ['Vegetarian', 'Baked Daily'],
      prepTime: 'Ready now',
      caloriesOrDuration: '410 kcal',
      optionGroups: [
        {
          id: 'box',
          title: 'Serving Size',
          required: true,
          options: [
            { id: 'single', label: 'Single Pastry', priceDelta: 0 },
            { id: 'pair', label: 'Gift Box of 2', priceDelta: 6.5 },
            { id: 'box-4', label: 'Morning Box of 4', priceDelta: 18.5 },
          ],
        },
        {
          id: 'warm',
          title: 'Finish',
          options: [
            { id: 'warmed', label: 'Lightly Warmed', priceDelta: 0 },
            { id: 'room-temp', label: 'Boxed Room Temperature', priceDelta: 0 },
          ],
        },
      ],
    },
    {
      id: 'harissa-salmon-bowl',
      name: 'Spiced Salmon Harvest Bowl',
      shortDescription: 'Crispy harissa-glazed salmon, charred avocado, heirloom carrots, quinoa & lemon tahini.',
      description:
        'Wild-caught salmon seared with smoky rose harissa over tri-color quinoa, maple-roasted heirloom carrots, pickled shallots, cucumber ribbons, fresh herbs, toasted pepitas, and silky Meyer lemon tahini.',
      price: 21.0,
      categoryId: 'bowls',
      image: '/images/featured-signature-bowl.jpg',
      badge: 'High Protein',
      featured: true,
      popular: true,
      tags: ['Gluten-Free', 'Signature'],
      prepTime: '15 min',
      caloriesOrDuration: '640 kcal',
      optionGroups: [
        {
          id: 'base',
          title: 'Base Choice',
          required: true,
          options: [
            { id: 'quinoa', label: 'Tri-Color Quinoa', priceDelta: 0 },
            { id: 'farro', label: 'Warm Herb Farro', priceDelta: 0 },
            { id: 'greens', label: 'Crisp Market Greens', priceDelta: 0 },
          ],
        },
        {
          id: 'addons',
          title: 'Boost Your Bowl',
          multiSelect: true,
          options: [
            { id: 'extra-salmon', label: 'Double Salmon Fillet', priceDelta: 8 },
            { id: 'halloumi', label: 'Grilled Halloumi', priceDelta: 4.5 },
            { id: 'extra-tahini', label: 'Extra Lemon Tahini Side', priceDelta: 1.5 },
          ],
        },
      ],
    },
    {
      id: 'skillet-shakshuka',
      name: 'Cast-Iron Ember Shakshuka',
      shortDescription: 'Slow-simmered spiced tomato & pepper skillet, poached eggs, feta & grilled sourdough.',
      description:
        'Our signature weekend favorite served every single day: heirloom San Marzano tomatoes simmered with roasted bell peppers, smoked paprika, and cumin, topped with two pasture-raised eggs, sheep feta, cilantro, and charred country bread.',
      price: 18.0,
      categoryId: 'brunch',
      image: '/images/featured-shakshuka.jpg',
      badge: 'House Favorite',
      featured: false,
      popular: true,
      tags: ['Vegetarian', 'Signature'],
      prepTime: '16 min',
      caloriesOrDuration: '580 kcal',
      optionGroups: [
        {
          id: 'spice',
          title: 'Spice Level',
          required: true,
          options: [
            { id: 'mild', label: 'Mild & Aromatic', priceDelta: 0 },
            { id: 'medium', label: 'Warm Harissa Kick', priceDelta: 0 },
            { id: 'bold', label: 'Chef’s Fiery Chili Oil', priceDelta: 1 },
          ],
        },
        {
          id: 'sides',
          title: 'Pair With',
          multiSelect: true,
          options: [
            { id: 'merguez', label: 'Artisan Lamb Merguez', priceDelta: 5.5 },
            { id: 'extra-bread', label: 'Extra Grilled Sourdough', priceDelta: 3 },
          ],
        },
      ],
    },
    {
      id: 'honey-cardamom-latte',
      name: 'Iced Honey Cardamom Latte',
      shortDescription: 'Double ristretto poured over raw wildflower honey, green cardamom & velvety milk.',
      description:
        'Small-batch Ethiopian espresso shaken lightly with crushed green cardamom syrup and raw local wildflower honey over crystal clear ice. Smooth, floral, and balanced — available hot or iced.',
      price: 6.5,
      categoryId: 'coffee',
      image: '/images/featured-iced-latte.jpg',
      badge: 'Bestseller',
      featured: false,
      popular: true,
      tags: ['Vegetarian', 'Gluten-Free'],
      prepTime: '5 min',
      caloriesOrDuration: '170 kcal',
      optionGroups: [
        {
          id: 'temp',
          title: 'Temperature',
          required: true,
          options: [
            { id: 'iced', label: 'Iced (14 oz)', priceDelta: 0 },
            { id: 'hot', label: 'Hot Ceramic (10 oz)', priceDelta: 0 },
          ],
        },
        {
          id: 'milk',
          title: 'Milk Option',
          required: true,
          options: [
            { id: 'whole', label: 'Organic Whole Milk', priceDelta: 0 },
            { id: 'oat', label: 'Barista Oat Milk', priceDelta: 1 },
            { id: 'almond', label: 'Unsweetened Almond Milk', priceDelta: 1 },
          ],
        },
      ],
    },
    {
      id: 'golden-brunch-box',
      name: 'Solstice Weekend Brunch Box',
      shortDescription: 'Serves 4 · 4 artisan croissants, 2 tartines, seasonal fruit bowl & carafe of iced latte.',
      description:
        'Host effortlessly with our signature curated table box. Includes four flaky pistachio & butter croissants, two halved wild mushroom tartines, seasonal market berries, whipped cultured butter, fig jam, and a chilled liter carafe of honey cardamom latte.',
      price: 58.0,
      compareAtPrice: 72.0,
      categoryId: 'catering',
      image: '/images/golden-brunch-box.jpg',
      badge: 'Save 20%',
      featured: false,
      popular: false,
      tags: ['Vegetarian', 'Shareable'],
      prepTime: '25 min',
      caloriesOrDuration: 'Serves 4',
      optionGroups: [
        {
          id: 'beverage',
          title: 'Carafe Selection',
          required: true,
          options: [
            { id: 'cardamom-latte', label: 'Iced Honey Cardamom Latte (1L)', priceDelta: 0 },
            { id: 'cold-brew', label: 'Single-Origin Cold Brew (1L)', priceDelta: 0 },
            { id: 'citrus-spritz', label: 'Blood Orange Botanical Spritz (1L)', priceDelta: 2 },
          ],
        },
      ],
    },
    {
      id: 'roasted-veggie-bowl',
      name: 'Golden Tahini Mezze Bowl',
      shortDescription: 'Crispy herbed falafel, charred sweet potato, hummus, pickled turnip & pomegranate.',
      description:
        '100% plant-based Mediterranean comfort bowl layered with warm quinoa, saffron-roasted squash, whipped garlic hummus, cucumber-mint salad, crunchy chickpea falafel, and ruby pomegranate jewels.',
      price: 17.5,
      categoryId: 'bowls',
      image: '/images/roasted-veggie-bowl.jpg',
      tags: ['Vegan', 'Gluten-Free'],
      prepTime: '14 min',
      caloriesOrDuration: '560 kcal',
      optionGroups: [
        {
          id: 'dressing',
          title: 'Dressing',
          required: true,
          options: [
            { id: 'tahini', label: 'Meyer Lemon Tahini', priceDelta: 0 },
            { id: 'herb-zhoug', label: 'Green Herb Zhoug (Spicy)', priceDelta: 0 },
          ],
        },
      ],
    },
    {
      id: 'morning-pastry-trio',
      name: 'Baker’s Morning Trio',
      shortDescription: 'Chef’s daily selection of three warm laminated pastries boxed with house berry jam.',
      description:
        'Always includes one roasted pistachio croissant plus two rotating seasonal viennoiseries fresh from the stone deck oven — ideal for studio meetings, family breakfasts, or thoughtful thank-you gifts.',
      price: 19.0,
      compareAtPrice: 22.5,
      categoryId: 'bakery',
      image: '/images/featured-pistachio-croissant.jpg',
      tags: ['Vegetarian', 'Baked Daily'],
      prepTime: 'Ready now',
      caloriesOrDuration: '3 pastries',
    },
    {
      id: 'citrus-tonic-espresso',
      name: 'Orange Blossom Espresso Tonic',
      shortDescription: 'Bright single-origin espresso layered over botanical tonic, fresh orange & rosemary.',
      description:
        'Crisp, sparkling, and invigorating. Pulled bright with Ethiopian heirloom beans and poured gently over botanical tonic water, expressed Valencia orange peel, and a bruised rosemary sprig.',
      price: 7.0,
      categoryId: 'coffee',
      image: '/images/citrus-tonic-espresso.jpg',
      tags: ['Vegan', 'Gluten-Free', 'New'],
      prepTime: '4 min',
      caloriesOrDuration: '85 kcal',
    },
  ],

  reviewsSection: {
    eyebrow: 'Loved by locals',
    title: '4.9 stars across 840+ morning rituals',
    subtitle:
      'From weekday espresso stops to unhurried Sunday brunches — here is what our guests say after visiting.',
    averageRating: '4.9',
    totalReviews: '842',
    ctaLabel: 'Book Your Table',
    items: [
      {
        id: 'r1',
        author: 'Maya Alvarez',
        role: 'Verified Local Guide',
        rating: 5,
        date: '2 days ago',
        text: 'The pistachio croissant alone is worth the drive across town. Ordering ahead on WhatsApp took ten seconds and my coffee was still piping hot when I walked in.',
        orderedItem: 'Roasted Pistachio Cream Croissant',
        platform: 'Google',
        avatarInitials: 'MA',
      },
      {
        id: 'r2',
        author: 'Daniel Park',
        role: 'Regular Guest',
        rating: 5,
        date: '1 week ago',
        text: 'Calm, sunlit interior and the best shakshuka in the neighborhood. Staff remembered our dietary notes immediately and brought out fresh sourdough straight from the oven.',
        orderedItem: 'Cast-Iron Ember Shakshuka',
        platform: 'Instagram',
        avatarInitials: 'DP',
      },
      {
        id: 'r3',
        author: 'Hannah Okafor',
        role: 'Studio Producer',
        rating: 5,
        date: '2 weeks ago',
        text: 'We ordered two Solstice Weekend Brunch Boxes for a client shoot and everyone stopped to take photos before eating. Packaging is gorgeous and everything tastes restaurant-fresh.',
        orderedItem: 'Solstice Weekend Brunch Box',
        platform: 'Google',
        avatarInitials: 'HO',
      },
    ],
  },

  location: {
    eyebrow: 'Visit or pick up',
    title: 'Find us in the Maplewood Arts District',
    addressLine1: '428 Mercer Courtyard, Suite B',
    addressLine2: 'Maplewood, Portland, OR 97209',
    neighborhood: 'Maplewood Courtyard',
    landmark: 'Across from Botanical Books, corner patio entrance',
    parkingNote: 'Free 20-min pickup zone right outside + bike racks',
    mapQueryUrl: 'https://maps.google.com/?q=428+Mercer+Courtyard+Portland+OR',
    coordinatesLabel: '45.5231° N · 122.6765° W',
    openLabel: 'Open now',
    closedLabel: 'Closed now',
    serviceRadius: 'Same-hour local delivery within 4 miles',
    hours: [
      { day: 'Monday', shortDay: 'Mon', hours: '7:30 AM – 6:00 PM' },
      { day: 'Tuesday', shortDay: 'Tue', hours: '7:30 AM – 6:00 PM' },
      { day: 'Wednesday', shortDay: 'Wed', hours: '7:30 AM – 6:00 PM' },
      { day: 'Thursday', shortDay: 'Thu', hours: '7:30 AM – 9:00 PM' },
      { day: 'Friday', shortDay: 'Fri', hours: '7:30 AM – 9:00 PM' },
      { day: 'Saturday', shortDay: 'Sat', hours: '8:00 AM – 9:00 PM' },
      { day: 'Sunday', shortDay: 'Sun', hours: '8:00 AM – 5:00 PM' },
    ],
  },

  footer: {
    blurb:
      'Small-batch bakery, seasonal kitchen, and specialty coffee bar designed for unhurried mornings and effortless WhatsApp ordering.',
    copyrightOwner: 'Solstice Table',
  },
};

/** Format any price using the brand's currency settings in siteConfig. */
export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
