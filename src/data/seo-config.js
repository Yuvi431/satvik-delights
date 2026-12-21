export const SITE_URL = 'https://satvikdelights.com';
export const SITE_NAME = 'Satvik Delights - Events & Caterer';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/royal-thali.jpg`;

// Map internal view IDs to clean SEO-friendly URLs
export const PAGE_ROUTES = {
  home: '/',
  'about-page': '/about',
  'services-page': '/services',
  contact: '/contact',
  wedding: '/wedding-catering',
  corporate: '/corporate-catering',
  birthday: '/birthday-catering',
  private: '/private-catering',
  buffet: '/buffet-catering',
  'live-counters': '/live-food-counters',
  decor: '/event-decoration',
  outdoor: '/outdoor-catering',
  'private-dinner': '/private-dinner',
  planning: '/event-planning',
  reception: '/reception-catering',
  engagement: '/engagement-catering',
  anniversary: '/anniversary-events',
  festival: '/festival-catering',
  'blog-1': '/blog/pure-veg-wedding-menu',
  'blog-2': '/blog/live-food-counters',
  'blog-3': '/blog/non-alcoholic-welcome-drinks',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  cookies: '/cookie-policy',
};

const absImg = (path) => {
  if (!path) return DEFAULT_OG_IMAGE;
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
};

export const SEO_PAGES = {
  '/': {
    title: 'Satvik Delights | Pure Veg Catering & Events Jaipur',
    description:
      'Pure vegetarian, alcohol-free wedding catering, live food counters, mocktails, and event planning in Janta Colony, Jaipur. Jain & Satvik menus available.',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    robots: 'index, follow',
    breadcrumb: null,
  },
  '/about': {
    title: 'About Satvik Delights | Pure Veg Catering Heritage in Jaipur',
    description:
      'Meet the founders Banwari Yadav, Aman Yadav, and culinary team behind Satvik Delights. Over 15 years of pure vegetarian Indian catering and hospitality in Jaipur.',
    image: absImg('/images/royal-thali.jpg'),
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'About Us', url: '/about' }],
  },
  '/services': {
    title: 'Catering & Event Services in Jaipur | Satvik Delights',
    description:
      'Pure vegetarian wedding catering, corporate buffets, birthday parties, live chaat stalls, floral mandap decor, and lawn catering across Jaipur.',
    image: absImg('/images/buffet-setup.jpg'),
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }],
  },
  '/contact': {
    title: 'Contact & WhatsApp Enquiry | Satvik Delights Jaipur',
    description:
      'Send your pure vegetarian catering or event enquiry directly on WhatsApp (+91 94133 45428 or +91 80790 85977). Visit Janta Colony, Jaipur.',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }],
  },
  '/wedding-catering': {
    title: 'Pure Veg Wedding Catering in Jaipur | Satvik Delights',
    description:
      'Royal pure vegetarian wedding catering in Jaipur cooked with pure cow desi ghee. Live chaat counters, Kesar Pista Thandai, Jain menus, and warm Indian hospitality.',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Pure Vegetarian Wedding Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Wedding Catering', url: '/wedding-catering' },
    ],
  },
  '/corporate-catering': {
    title: 'Corporate Catering in Jaipur | Pure Veg Buffets & High Tea',
    description:
      'Punctual pure vegetarian corporate catering in Jaipur for conferences, office meets, executive lunches, kulhad chai high-tea, and annual gatherings.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Corporate Event Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Corporate Catering', url: '/corporate-catering' },
    ],
  },
  '/birthday-catering': {
    title: 'Birthday Party Catering in Jaipur | Veg Live Stalls & Mocktails',
    description:
      'Joyful pure vegetarian birthday party catering in Jaipur with live pav bhaji, pizza, veg noodles, chaat stalls, milkshakes, 0% alcohol mocktails, and eggless cakes.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Birthday Party Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Birthday Catering', url: '/birthday-catering' },
    ],
  },
  '/private-catering': {
    title: 'Private Family Event Catering in Jaipur | Home Dinners & Pujas',
    description:
      'Halwai-style pure vegetarian home catering for small family dinners, reunions, and auspicious gatherings in Jaipur with complete setup and post-event cleanup.',
    image: absImg('/images/royal-thali.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Private Family Event Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Private Catering', url: '/private-catering' },
    ],
  },
  '/buffet-catering': {
    title: 'Royal Pure Veg Buffet Catering in Jaipur | Satvik Delights',
    description:
      'Traditional pure vegetarian buffet setups in Jaipur featuring brass and copper warmers, live tandoor breads, seasonal sabzis, Dal Makhani, and mithai spreads.',
    image: absImg('/images/buffet-setup.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Royal Buffet Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Buffet Catering', url: '/buffet-catering' },
    ],
  },
  '/live-food-counters': {
    title: 'Live Food Counters & Chaat Stalls Jaipur | Satvik Delights',
    description:
      'Live vegetarian food counters in Jaipur: Delhi Pani Puri, Dahi Puri, Pav Bhaji, Paper Masala Dosa, hot Jalebi-Rabdi, and Mango Kulfi.',
    image: absImg('/images/live-pav-bhaji.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Live Food Counters & Chaat Stalls',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Live Food Counters', url: '/live-food-counters' },
    ],
  },
  '/event-decoration': {
    title: 'Wedding Mandap & Event Decoration in Jaipur | Satvik Delights',
    description:
      'Fresh floral mandap setups, rangoli welcomes, fairy light backdrops, and stage styling for weddings, pujas, and celebrations in Jaipur.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Mandap & Event Decoration',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Event Decoration', url: '/event-decoration' },
    ],
  },
  '/outdoor-catering': {
    title: 'Outdoor, Lawn & Farmhouse Catering in Jaipur | Satvik Delights',
    description:
      'Full mobile pure vegetarian kitchen setups, live tandoors, and chilled non-alcoholic beverage counters for garden lawns, forts, and farmhouses across Rajasthan.',
    image: absImg('/images/royal-feast-brass.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Outdoor & Lawn Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Outdoor Catering', url: '/outdoor-catering' },
    ],
  },
  '/private-dinner': {
    title: 'Griha Pravesh & Puja Feast Catering in Jaipur | Satvik Delights',
    description:
      'Pure cow desi ghee Satvik and Jain catering (without onion and garlic) for Griha Pravesh, Havans, and Satyanarayan Pujas in Jaipur.',
    image: absImg('/images/royal-thali.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Griha Pravesh & Puja Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Griha Pravesh & Puja', url: '/private-dinner' },
    ],
  },
  '/event-planning': {
    title: 'Complete Event Planning in Jaipur | Satvik Delights',
    description:
      'End-to-end event coordination in Jaipur covering pure vegetarian catering, non-alcoholic drink lounges, floral decor, lighting, and warm guest hospitality.',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Complete Event Management',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Event Planning', url: '/event-planning' },
    ],
  },
  '/reception-catering': {
    title: 'Wedding Reception Catering in Jaipur | Non-Alcoholic Welcome Drinks',
    description:
      'Evening wedding reception catering in Jaipur with Kesar Pista Thandai, fresh fruit mocktails, sizzling Paneer Tikka, and royal pure veg dinner buffets.',
    image: absImg('/images/mango-welcome.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Reception Catering & Welcome Lounges',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Reception Catering', url: '/reception-catering' },
    ],
  },
  '/engagement-catering': {
    title: 'Roka & Engagement Catering in Jaipur | Satvik Delights',
    description:
      'Celebrate Roka and Ring Ceremonies with floral backdrops, traditional mithai displays, live chaat stalls, mocktails, and royal pure vegetarian dining.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Roka & Ring Ceremony Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Engagement Catering', url: '/engagement-catering' },
    ],
  },
  '/anniversary-events': {
    title: 'Anniversary Party Catering in Jaipur | Satvik Delights',
    description:
      'Memorable silver, golden, and annual anniversary celebrations in Jaipur with pure vegetarian feasts, eggless cakes, floral stages, and respectful hospitality.',
    image: absImg('/images/veg-curry-handis.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Anniversary Event Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Anniversary Events', url: '/anniversary-events' },
    ],
  },
  '/festival-catering': {
    title: 'Festival & Community Puja Catering in Jaipur | Satvik Delights',
    description:
      'Pure Satvik and Jain catering for Diwali, Navratri Dandiya, Holi, and Ganesh Utsav in Jaipur with festive thandai, live sweets, and rangoli decor.',
    image: absImg('/images/rangoli-decor.jpg'),
    type: 'website',
    robots: 'index, follow',
    serviceName: 'Festival & Puja Catering',
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Festival Catering', url: '/festival-catering' },
    ],
  },
  '/blog/pure-veg-wedding-menu': {
    title: 'Plan the Perfect Pure Veg Wedding Menu | Satvik Delights',
    description:
      'Guide to building a royal pure vegetarian wedding menu with welcome drinks, live chaat stalls, paneer & dal mains, and desi ghee sweets.',
    image: absImg('/images/royal-thali.jpg'),
    type: 'article',
    robots: 'index, follow',
    article: {
      headline: 'How to Plan the Perfect Pure Veg Wedding Menu',
      datePublished: '2026-07-02',
      image: absImg('/images/royal-thali.jpg'),
    },
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Insights', url: '/#blog' },
      { name: 'Pure Veg Wedding Menu Guide', url: '/blog/pure-veg-wedding-menu' },
    ],
  },
  '/blog/live-food-counters': {
    title: 'Top 5 Live Food Counters Every Wedding Guest Loves | Satvik Delights',
    description:
      'From Delhi Pani Puri and Dahi Puri to Tandoori Paneer Tikka, Pav Bhaji, and hot Desi Ghee Jalebi-Rabdi — discover the most popular vegetarian live counters.',
    image: absImg('/images/pani-puri.jpg'),
    type: 'article',
    robots: 'index, follow',
    article: {
      headline: 'Top 5 Live Counters Every Wedding Guest Loves',
      datePublished: '2026-06-24',
      image: absImg('/images/pani-puri.jpg'),
    },
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Insights', url: '/#blog' },
      { name: 'Top 5 Live Counters', url: '/blog/live-food-counters' },
    ],
  },
  '/blog/non-alcoholic-welcome-drinks': {
    title: 'Best Non-Alcoholic Welcome Drinks for Weddings | Satvik Delights',
    description:
      'Alcohol-free welcome drink ideas for Indian weddings: Kesar Pista Thandai, Rose Sharbat, Mango Mint Coolers, chilled Malai Lassi, shakes, and Kulhad Masala Chai.',
    image: absImg('/images/kesar-thandai.jpg'),
    type: 'article',
    robots: 'index, follow',
    article: {
      headline: 'Best Non-Alcoholic Welcome Drinks for Weddings',
      datePublished: '2026-05-18',
      image: absImg('/images/kesar-thandai.jpg'),
    },
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Insights', url: '/#blog' },
      { name: 'Non-Alcoholic Welcome Drinks', url: '/blog/non-alcoholic-welcome-drinks' },
    ],
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Satvik Delights Events & Caterer',
    description: 'Read how Satvik Delights handles event enquiry and contact information respectfully and securely.',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy' }],
  },
  '/terms-and-conditions': {
    title: 'Terms of Service | Satvik Delights Events & Caterer',
    description: 'Clear catering booking terms, pure vegetarian standards, menu finalization, and venue guidelines for Satvik Delights in Jaipur.',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms-and-conditions' }],
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Satvik Delights Events & Caterer',
    description: 'Learn how Satvik Delights uses minimal local storage to remember your cookie consent choice.',
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    robots: 'index, follow',
    breadcrumb: [{ name: 'Home', url: '/' }, { name: 'Cookie Policy', url: '/cookie-policy' }],
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | Satvik Delights Events & Caterer',
  description: 'The page you requested could not be found. Return to Satvik Delights for pure vegetarian catering and event planning in Jaipur.',
  image: DEFAULT_OG_IMAGE,
  type: 'website',
  robots: 'noindex, follow',
};
