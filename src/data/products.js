export const CATEGORIES = [
  {
    id: 'skincare',
    name: 'Skincare',
    count: '8 Formulas',
    image: '/assets/cat_skincare.jpg',
    filter: 'All',
  },
  {
    id: 'makeup',
    name: 'Makeup',
    count: '6 Formulas',
    image: '/assets/cat_makeup.jpg',
    filter: 'Lips',
  },
  {
    id: 'haircare',
    name: 'Haircare',
    count: '4 Formulas',
    image: '/assets/cat_haircare.jpg',
    filter: 'All',
  },
  {
    id: 'suncare',
    name: 'Sun Care',
    count: '3 Formulas',
    image: '/assets/cat_suncare.jpg',
    filter: 'Creams',
  },
  {
    id: 'giftsets',
    name: 'Gift Sets',
    count: '5 Curated Trios',
    image: '/assets/cat_giftsets.jpg',
    filter: 'Sets',
  },
]

export const PRODUCTS = [
  {
    id: 'gentle-cleanser',
    name: 'Gentle Cleanser',
    subtitle: 'Chamomile & Aloe Vera',
    category: 'Creams',
    badge: 'Bestseller',
    badgeTone: 'primary',
    rating: 5,
    reviews: 128,
    price: 42,
    size: '120 ml',
    image: '/assets/bs_cleanser.jpg',
    description:
      'A pH-balanced cream cleanser that lifts impurities without stripping essential barrier lipids.',
  },
  {
    id: 'ruby-renewal-serum',
    name: 'Ruby Renewal Serum',
    subtitle: '5% Niacinamide & Hibiscus',
    category: 'Serums',
    badge: 'Bestseller',
    badgeTone: 'primary',
    rating: 5,
    reviews: 284,
    price: 96,
    size: '30 ml',
    image: '/assets/bs_serum.jpg',
    description:
      'Concentrated ruby hibiscus antioxidants and niacinamide to brighten, calm, and refine skin texture overnight.',
  },
  {
    id: 'velvet-barrier-cream',
    name: 'Velvet Barrier Cream',
    subtitle: 'Ceramides & Squalane',
    category: 'Creams',
    badge: 'New',
    badgeTone: 'dark',
    rating: 5,
    reviews: 192,
    price: 78,
    size: '50 ml',
    image: '/assets/bs_cream.jpg',
    description:
      'Deep 48-hour hydration seal engineered with biomimetic ceramides and plant-derived squalane.',
  },
  {
    id: 'crimson-matte-lip',
    name: 'Crimson Matte Lip',
    subtitle: 'Shea Butter & Peptides',
    category: 'Lips',
    badge: 'New',
    badgeTone: 'dark',
    rating: 5,
    reviews: 96,
    price: 36,
    size: '3.5 g',
    image: '/assets/bs_lipstick.jpg',
    description:
      'High-pigment velvet crimson color infused with conditioning peptides for zero-dryness wear.',
  },
  {
    id: 'evening-ritual-set',
    name: 'The Evening Ritual',
    subtitle: '3-Step Night Regimen',
    category: 'Sets',
    badge: 'Save 20%',
    badgeTone: 'primary',
    rating: 5,
    reviews: 164,
    price: 185,
    oldPrice: 230,
    size: 'Full Trio',
    image: '/assets/evening-ritual.jpg',
    description:
      'Complete three-step ritual pairing Gentle Cleanser, Ruby Renewal Serum, and Velvet Barrier Cream.',
  },
]

export const KEY_ACTIVES = [
  {
    id: 'ruby-hibiscus',
    pill: '2% Extract',
    name: 'Ruby Hibiscus',
    swatch: 'ruby',
    description:
      'Cold-pressed botanical antioxidants that brighten dull skin tone and support natural collagen renewal.',
  },
  {
    id: 'bio-peptides',
    pill: '5% Complex',
    name: 'Bio-Peptides',
    swatch: 'pearl',
    description:
      'Targeted amino chains engineered to visibly firm elasticity and soften fine lines overnight.',
  },
  {
    id: 'squalane-ceramides',
    pill: '3% Blend',
    name: 'Squalane + Ceramides',
    swatch: 'obsidian',
    description:
      'Biomimetic lipids that replenish compromised moisture barriers without heaviness or residue.',
  },
]

export const REVIEWS = [
  {
    id: 'r1',
    quote:
      'My skin barrier felt calmer overnight and the glow by week two was unmistakable.',
    name: 'Priya Nair',
    product: 'Ruby Renewal Serum',
  },
  {
    id: 'r2',
    quote:
      'The Velvet Barrier Cream delivers serious hydration with zero heaviness under SPF.',
    name: 'Elena Kapoor',
    product: 'Velvet Barrier Cream',
  },
  {
    id: 'r3',
    quote:
      'Refined luxury with real clinical results. The Evening Ritual replaced five bottles on my shelf.',
    name: 'Ananya Mehta',
    product: 'The Evening Ritual',
  },
]

export const JOURNAL_ARTICLES = [
  {
    id: 'j1',
    tag: 'Ingredients',
    title: 'The Science of Ruby Hibiscus Antioxidants',
    readTime: '4 min read',
    image: '/assets/promo-flatlay.jpg',
  },
  {
    id: 'j2',
    tag: 'Rituals',
    title: 'Building a Calm 3-Step Evening Routine',
    readTime: '5 min read',
    image: '/assets/cat_bodycare.jpg',
  },
  {
    id: 'j3',
    tag: 'Science',
    title: 'Inside Our 28-Day Barrier Repair Study',
    readTime: '6 min read',
    image: '/assets/evening-ritual.jpg',
  },
]

export const PRESS_MARKS = ['VOGUE', 'ALLURE', 'ELLE', "HARPER'S BAZAAR", 'GQ']

export const FILTER_TABS = ['All', 'Serums', 'Creams', 'Lips', 'Sets']
