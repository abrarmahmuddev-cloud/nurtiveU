export type DisciplineKey = 'marketing' | 'branding' | 'website';

export interface ProjectCase {
  id: string;
  index: string;
  client: string;
  domain: string;
  discipline: string;
  pillar: DisciplineKey;
  year: string;
  metric: string;
  metricAccent: 'lime' | 'violet' | 'mint';
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  results: { label: string; value: string }[];
  image?: string;
  video?: { mp4: string; webm?: string; poster?: string; captions?: string };
  liveUrl?: string;
  attribution?: string;
  visualTheme: {
    gradient: string;
    accentHex: string;
    layoutTag: string;
  };
}

export interface ServicePillar {
  key: DisciplineKey;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  bullets: string[];
}

export interface CapabilityTag {
  id: string;
  label: string;
  pillars: DisciplineKey[];
  detail: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  specialties: string[];
  accent: 'lime' | 'violet' | 'mint';
}

export interface TestimonialItem {
  brand: string;
  person: string;
  engagement: string;
  services: string[];
  quote: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  monthlyPrice: string;
  sprintPrice: string;
  cadenceLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const HERO_METRICS = [
  { value: '3.4×', label: 'Average ROAS across live clients', color: '#c8e87b' },
  { value: '50+', label: 'Brands nurtured since 2021', color: '#a296f8' },
  { value: '21 days', label: 'Average time to first launch', color: '#eff1ff' },
];

export const CLIENT_LOGOS = [
  'Solace & Co.',
  'Kindred Goods',
  'Hearth & Home',
  'Loopline Studio',
  'Verdant Supply',
  'Palette Union',
];

export const PORTFOLIO_PROJECTS: ProjectCase[] = [
  {
    id: 'lucky-electronics', index: '01', client: 'Lucky Electronics', domain: 'luckyelectronicsbd.com', discipline: 'Electronics & Gadgets', pillar: 'website', year: '', metric: 'Electronics & Gadgets', metricAccent: 'lime',
    headline: 'A bilingual e-commerce platform for electronics, gadgets and tech accessories.',
    summary: 'A bilingual e-commerce platform for electronics, gadgets and tech accessories.', challenge: '', approach: '',
    deliverables: ['Bilingual Interface', 'Product Catalog', 'Category Navigation', 'Shopping Cart'],
    results: [{ label: 'Bilingual Interface', value: '?' }, { label: 'Product Catalog', value: '?' }, { label: 'Category Navigation', value: '?' }],
    image: '/images/projects/lucky-electronics.jpg', liveUrl: 'https://luckyelectronicsbd.com/',
    visualTheme: { gradient: 'linear-gradient(135deg, #101936 0%, #030527 100%)', accentHex: '#c8e87b', layoutTag: 'Electronics & Gadgets' },
  },
  {
    id: 'roast-and-melt', index: '02', client: 'Roast & Melt', domain: 'roastmelt.com', discipline: 'Food & FMCG', pillar: 'website', year: '', metric: 'Food & FMCG', metricAccent: 'violet',
    headline: 'An e-commerce storefront for handcrafted peanut butter, natural foods and homemade products.',
    summary: 'An e-commerce storefront for handcrafted peanut butter, natural foods and homemade products.', challenge: '', approach: '',
    deliverables: ['Product Showcase', 'Product Variants', 'Shopping Cart', 'Direct Purchase Options'],
    results: [{ label: 'Product Showcase', value: '?' }, { label: 'Product Variants', value: '?' }, { label: 'Shopping Cart', value: '?' }],
    image: '/images/projects/roast-and-melt.jpg', liveUrl: 'https://roastmelt.com/', video: { mp4: '/videos/work/roast-and-melt.mp4' },
    visualTheme: { gradient: 'linear-gradient(135deg, #141245 0%, #030527 100%)', accentHex: '#a296f8', layoutTag: 'Food & FMCG' },
  },
  {
    id: 'kgr-shop', index: '03', client: 'KGR Shop', domain: 'kgrshopbd.com', discipline: 'Cookware & Kitchen Appliances', pillar: 'website', year: '', metric: 'Cookware & Kitchen Appliances', metricAccent: 'mint',
    headline: 'A bilingual online shopping platform for curated cookware, culinary equipment and smart kitchen appliances.',
    summary: 'A bilingual online shopping platform for curated cookware, culinary equipment and smart kitchen appliances.', challenge: '', approach: '',
    deliverables: ['Bilingual Interface', 'Category Filters', 'Product Catalog', 'Shopping Cart'],
    results: [{ label: 'Bilingual Interface', value: '?' }, { label: 'Category Filters', value: '?' }, { label: 'Product Catalog', value: '?' }],
    image: '/images/projects/kgr-shop.jpg', liveUrl: 'https://kgrshopbd.com/', video: { mp4: '/videos/work/kgr-shop.mp4' },
    visualTheme: { gradient: 'linear-gradient(135deg, #0c1347 0%, #030527 100%)', accentHex: '#d2ccff', layoutTag: 'Cookware & Kitchen Appliances' },
  },
  {
    id: 'brozzo', index: '04', client: 'Brozzo', domain: 'brozzo.net', discipline: 'Men?s Fashion & Lifestyle', pillar: 'website', year: '', metric: 'Men?s Fashion & Lifestyle', metricAccent: 'lime',
    headline: 'An online fashion and lifestyle storefront showcasing watches, clothing and accessories.',
    summary: 'An online fashion and lifestyle storefront showcasing watches, clothing and accessories.', challenge: '', approach: '',
    deliverables: ['Product Search', 'Collections', 'Order Tracking', 'WhatsApp Integration'],
    results: [{ label: 'Product Search', value: '?' }, { label: 'Collections', value: '?' }, { label: 'Order Tracking', value: '?' }],
    image: '/images/projects/brozzo.jpg', liveUrl: 'https://brozzo.net/', attribution: 'Agency attribution pending client confirmation',
    visualTheme: { gradient: 'linear-gradient(135deg, #131c30 0%, #030527 100%)', accentHex: '#c8e87b', layoutTag: 'Men?s Fashion & Lifestyle' },
  },
  {
    id: 'mouraz', index: '05', client: 'Mouraz', domain: 'mouraz.shop', discipline: 'Women?s Modest Fashion', pillar: 'website', year: '', metric: 'Women?s Modest Fashion', metricAccent: 'violet',
    headline: 'A fashion e-commerce platform featuring co-ord sets, kaftans, kurtis and modest clothing collections.',
    summary: 'A fashion e-commerce platform featuring co-ord sets, kaftans, kurtis and modest clothing collections.', challenge: '', approach: '',
    deliverables: ['Collection Navigation', 'Product Search', 'New Arrivals', 'Order Tracking'],
    results: [{ label: 'Collection Navigation', value: '?' }, { label: 'Product Search', value: '?' }, { label: 'New Arrivals', value: '?' }],
    image: '/images/projects/mouraz.jpg', liveUrl: 'https://mouraz.shop/', attribution: 'Agency attribution pending client confirmation',
    visualTheme: { gradient: 'linear-gradient(135deg, #0d144a 0%, #030527 100%)', accentHex: '#d2ccff', layoutTag: 'Women?s Modest Fashion' },
  },
  {
    id: 'sample-project', index: '06', client: 'Palette Union ? Sample Project', domain: '', discipline: 'Sample Project', pillar: 'marketing', year: '', metric: 'Sample project', metricAccent: 'violet',
    headline: 'Temporary sample portfolio entry.', summary: 'This existing project is retained temporarily as a sample.', challenge: '', approach: '', deliverables: [], results: [],
    image: '/src/assets/images/work_palette_union_1796321582201.jpg', liveUrl: '',
    visualTheme: { gradient: 'linear-gradient(135deg, #141245 0%, #030527 100%)', accentHex: '#a296f8', layoutTag: 'Sample Project' },
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    key: 'marketing',
    title: 'Marketing',
    subtitle: 'Demand that compounds',
    description:
      'Demand and performance work that compounds — built on positioning that is already sharp, not bolted on after the fact.',
    accentHex: '#c8e87b',
    bullets: [
      'Paid & organic acquisition',
      'Lifecycle & retention',
      'Content & channel strategy',
      'Analytics & reporting',
    ],
  },
  {
    key: 'branding',
    title: 'Branding',
    subtitle: 'Systems built to hold up',
    description:
      'Identity systems, naming, and voice — built to stay distinctive across every surface a customer meets you on.',
    accentHex: '#a296f8',
    bullets: [
      'Visual identity & guidelines',
      'Naming & verbal identity',
      'Packaging & collateral',
      'Campaign art direction',
    ],
  },
  {
    key: 'website',
    title: 'Website',
    subtitle: 'Fast, conversion-minded code',
    description:
      'Fast, conversion-minded sites and product surfaces — designed, engineered, and shipped by one cohesive team.',
    accentHex: '#d2ccff',
    bullets: [
      'Marketing & product sites',
      'Design systems & CMS',
      'Performance & technical SEO',
      'Landing page experimentation',
    ],
  },
];

export const CAPABILITY_TAGS: CapabilityTag[] = [
  {
    id: 'paid-acq',
    label: 'Paid Acquisition',
    pillars: ['marketing'],
    detail: 'Structured creative testing across Meta, Google, and LinkedIn tied directly to contribution margin.',
  },
  {
    id: 'lifecycle',
    label: 'Lifecycle & Retention',
    pillars: ['marketing'],
    detail: 'Automated onboarding, post-purchase flows, and segmentation that turn first buyers into repeat advocates.',
  },
  {
    id: 'seo-content',
    label: 'Content & SEO Strategy',
    pillars: ['marketing', 'website'],
    detail: 'Search-led editorial hubs paired with clean semantic markup that earn compounding organic demand.',
  },
  {
    id: 'analytics',
    label: 'Analytics & Attribution',
    pillars: ['marketing', 'website'],
    detail: 'Clean event instrumentation and weekly cohort scorecards so every creative decision has proof.',
  },
  {
    id: 'positioning',
    label: 'Brand Positioning',
    pillars: ['branding', 'marketing'],
    detail: 'Category framing and messaging hierarchy that make your differentiation obvious in five seconds.',
  },
  {
    id: 'visual-id',
    label: 'Visual Identity',
    pillars: ['branding'],
    detail: 'Logo marks, typography pairings, color tokens, and art direction codified into practical guidelines.',
  },
  {
    id: 'naming-voice',
    label: 'Naming & Verbal Identity',
    pillars: ['branding', 'marketing'],
    detail: 'Distinctive brand names, taglines, and tone-of-voice playbooks built for real headlines and ads.',
  },
  {
    id: 'packaging',
    label: 'Packaging & Collateral',
    pillars: ['branding'],
    detail: 'Print-ready dielines, unboxing journeys, pitch decks, and trade materials that feel unmistakable.',
  },
  {
    id: 'landing-pages',
    label: 'Conversion Landing Pages',
    pillars: ['website', 'marketing'],
    detail: 'Dedicated campaign pages engineered to match ad intent and lift checkout or booking conversion.',
  },
  {
    id: 'design-systems',
    label: 'Design Systems & UI',
    pillars: ['website', 'branding'],
    detail: 'Reusable component libraries in Figma and React so new pages ship in days instead of months.',
  },
  {
    id: 'web-eng',
    label: 'Custom Web Engineering',
    pillars: ['website'],
    detail: 'Accessible, responsive React and modern headless builds tuned for sub-second load speeds.',
  },
  {
    id: 'cms',
    label: 'CMS & Content Ops',
    pillars: ['website'],
    detail: 'Structured editing workflows that let your internal team publish campaigns without breaking layout.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'baseem',
    initials: 'BW',
    name: 'Baseem Wazid',
    role: 'Founder & Strategy',
    focus: 'Positioning, commercial architecture & category growth',
    bio: 'Leads every client discovery sprint, aligning brand positioning with measurable acquisition economics before a pixel is drawn.',
    specialties: ['Category Strategy', 'Growth Economics', 'Messaging'],
    accent: 'lime',
  },
  {
    id: 'nusrat',
    initials: 'NJ',
    name: 'Nusrat Jahan',
    role: 'Creative Director',
    focus: 'Visual systems, art direction & editorial craft',
    bio: 'Shapes identity systems and campaign direction across digital and tactile surfaces so brands stay cohesive as they scale.',
    specialties: ['Art Direction', 'Identity Systems', 'Editorial Design'],
    accent: 'violet',
  },
  {
    id: 'tomas',
    initials: 'TR',
    name: 'Tomas Reyes',
    role: 'Growth Lead',
    focus: 'Acquisition, retention loops & attribution',
    bio: 'Builds full-funnel demand engines, combining paid creative testing with lifecycle retention and transparent reporting.',
    specialties: ['Paid Acquisition', 'Lifecycle Flows', 'Channel Analytics'],
    accent: 'lime',
  },
  {
    id: 'priya',
    initials: 'PC',
    name: 'Priya Chowdhury',
    role: 'Web Lead',
    focus: 'Frontend architecture, speed & conversion UX',
    bio: 'Turns brand systems into fast, accessible websites and interactive product surfaces engineered for Core Web Vitals.',
    specialties: ['React Engineering', 'Performance', 'Technical SEO'],
    accent: 'mint',
  },
  {
    id: 'leo',
    initials: 'LF',
    name: 'Leo Farrow',
    role: 'Brand Designer',
    focus: 'Typography, packaging & design systems',
    bio: 'Crafts bespoke typography pairings, tactile packaging, and modular UI tokens that scale effortlessly across teams.',
    specialties: ['Typography', 'Packaging', 'UI Systems'],
    accent: 'violet',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  { brand: 'Roast & Melt', person: 'Md. Imran', engagement: 'Brand Development & Growth Partner', services: ['Brand Launch', 'Branding', 'Website', 'Marketing', 'CRM', 'Growth Strategy'], quote: 'Nurtive helped us turn a homemade product idea into a brand with a clear identity. From branding and website development to marketing and customer management, they helped us build the foundation we needed to grow. What stood out was their understanding of our vision and how they translated it into every part of the brand.' },
  { brand: 'KGR Shop', person: 'Ashraful Kawser', engagement: 'Brand & Marketing Partner', services: ['Brand Launch', 'Branding', 'Website', 'Marketing', 'CRM', 'Growth Strategy'], quote: 'Working with Nurtive gave our business a more structured approach to branding and marketing. They looked beyond individual campaigns and helped us bring our brand identity, digital presence, and customer communication together. It made managing and presenting our business feel much more consistent.' },
  { brand: 'Lucky Electronics', person: 'Mazadul Alam', engagement: 'Website Development Client', services: ['Website Development'], quote: 'We needed an e-commerce website that could make our products easier to explore and give customers a smoother shopping experience. Nurtive understood what we needed and translated it into a functional website with a clear structure. The overall experience was straightforward and professional.' },
  { brand: 'Mouraz', person: 'Arefin Pranto', engagement: 'Website Development Client', services: ['Website Development'], quote: 'Nurtive understood the direction we wanted for our website and brought that vision to life. The design, structure, and overall presentation came together in a way that made our digital presence feel more professional. Communication throughout the process was clear and organized.' },
  { brand: 'Wednesday', person: 'Ariful Akash', engagement: 'Brand & Marketing Partner', services: ['Branding', 'Website Development', 'Marketing'], quote: 'Nurtive brought our branding, website, and marketing together under one clear direction. Instead of treating each service as a separate task, they approached everything with a bigger picture in mind. That consistency helped us build a more recognizable and cohesive brand presence.' },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Week 1',
    description:
      'Audit the business, the category, and the current brand — pinpointing exactly where growth is stuck and why.',
    deliverable: 'Category & funnel diagnostic',
  },
  {
    step: '02',
    title: 'Define',
    duration: 'Week 2',
    description:
      'Lock in positioning, core messaging, and measurable success metrics before a single pixel is designed.',
    deliverable: 'Positioning & architecture brief',
  },
  {
    step: '03',
    title: 'Design & Build',
    duration: 'Weeks 3–5',
    description:
      'Identity, website, and launch campaigns come together in parallel and are reviewed together as one unified system.',
    deliverable: 'Brand kit, live site & launch assets',
  },
  {
    step: '04',
    title: 'Launch & Grow',
    duration: 'Ongoing',
    description:
      'Ship with clean instrumentation, then stay on as a growth partner — reading live cohort data and iterating monthly.',
    deliverable: 'Monthly sprints & performance loops',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'foundation',
    name: 'Brand & Web Care',
    badge: 'Ongoing maintenance & CRO',
    monthlyPrice: '$950',
    sprintPrice: '$3,800',
    cadenceLabel: 'per month · pause anytime',
    description:
      'Keep your site fast, fresh, and continuously converting with senior design, copy, and frontend updates on tap.',
    features: [
      'Up to 4 design or web requests per month',
      'Performance, accessibility & SEO upkeep',
      'Conversion landing page refreshes',
      '48-hour average turnaround on updates',
      'Direct Slack & board access to our web lead',
      'Pause or cancel anytime with zero lock-in',
    ],
    ctaLabel: 'Select Care Plan',
    featured: false,
  },
  {
    id: 'growth-partner',
    name: 'Full Growth Partner',
    badge: 'Marketing + Branding + Website',
    monthlyPrice: '$3,400',
    sprintPrice: '$8,500',
    cadenceLabel: 'per month · dedicated senior pod',
    description:
      'Your complete marketing, branding, and engineering team under one roof — shipping continuously without agency handoff drag.',
    features: [
      'Everything in Brand & Web Care, plus:',
      'Unlimited requests (one active priority at a time)',
      'Full identity systems, packaging & campaign art',
      'Custom React / CMS builds & interactive experiences',
      'Paid acquisition creative & lifecycle retention flows',
      'Bi-weekly growth reviews tied to live revenue metrics',
    ],
    ctaLabel: 'Start Growth Partnership',
    featured: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: "What's it like to work with Nurtive?",
    answer:
      'You get one senior team across strategy, design, and build — never a rotating cast of junior account managers. Weekly check-ins keep everything visible, and every deliverable is reviewed together before it ships.',
  },
  {
    id: 'faq-2',
    question: 'How is pricing structured?',
    answer:
      'Most engagements start either as a fixed-scope Launch Sprint (branding or website) or directly on our Full Growth Partner retainer. Every scope, timeline, and investment is agreed in writing before you commit.',
  },
  {
    id: 'faq-3',
    question: 'How long does a typical engagement take?',
    answer:
      'First launch assets ship in an average of 21 days. A full brand identity typically runs 3–5 weeks, a custom website runs 4–8 weeks depending on complexity, and ongoing growth retainers run month to month.',
  },
  {
    id: 'faq-4',
    question: 'How does the subscription pause feature work?',
    answer:
      'If your roadmap slows down after a major launch, you can pause your monthly retainer at any point and bank your remaining days until you are ready to queue the next sprint.',
  },
  {
    id: 'faq-5',
    question: 'Who owns the final assets and source code?',
    answer:
      'You do, 100%, upon completion — design files, brand guidelines, component libraries, and production code. Nothing stays locked behind proprietary retainers.',
  },
  {
    id: 'faq-6',
    question: 'Do you work with early-stage companies?',
    answer:
      'Yes — many of our partners join pre-launch or at Seed/Series A. We usually sequence positioning, identity, and flagship web first, then layer paid and organic acquisition once the conversion surface is ready.',
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'three-levers-growth',
    title: 'Why separating brand, web, and performance marketing breaks conversion',
    category: 'Strategy',
    readTime: '4 min read',
    date: 'Nov 2026',
    excerpt:
      'When three different vendors own your ads, your identity, and your website, customers feel the seam. Unifying them raises ROAS before you spend an extra dollar.',
    sections: [
      {
        heading: 'The hidden handoff tax',
        body: 'Most growing companies hire a brand studio for a logo, pass static PDFs to a separate web contractor, and then ask a performance agency to drive traffic. By the time an ad clicks through to a landing page, the promise in the headline no longer matches the visual rhythm of the page.',
      },
      {
        heading: 'Designing around one conversion narrative',
        body: 'At Nurtive, positioning dictates both the ad hook and the hero architecture. When the same senior pod crafts the visual language, writes the offer hierarchy, and instruments the analytics, iteration cycles drop from weeks to 48 hours.',
      },
    ],
  },
  {
    id: 'sub-second-storefronts',
    title: 'Speed as a brand signal: engineering sub-second landing experiences',
    category: 'Website',
    readTime: '5 min read',
    date: 'Oct 2026',
    excerpt:
      'Modern animations shouldn’t cost you Core Web Vitals. Here is how compositor-only motion and disciplined asset budgets lift mobile conversion.',
    sections: [
      {
        heading: 'Motion that respects hardware budgets',
        body: 'Animating layout geometry forces constant browser repaints on mobile devices. By restricting transitions to transform and opacity—and honoring reduced-motion preferences—interfaces feel tactile and fluid at 60fps.',
      },
      {
        heading: 'Clarity over decorative bloat',
        body: 'Every section should earn its scroll height. When Verdant Supply trimmed unused scripts and focused each viewport on one clear decision, checkout conversion rose 85% without changing product pricing.',
      },
    ],
  },
  {
    id: 'category-positioning-playbook',
    title: 'How to spot category sameness before your next rebrand',
    category: 'Branding',
    readTime: '3 min read',
    date: 'Sep 2026',
    excerpt:
      'A practical diagnostic we run in Week 1 to make sure new visual identities carve out distinctive territory instead of copying category tropes.',
    sections: [
      {
        heading: 'The five-second competitive audit',
        body: 'Place your top six competitors side by side with the logos blurred. If their headlines, colour palettes, and photography feel interchangeable, a surface-level refresh will not move brand recall.',
      },
      {
        heading: 'Building memorable contrast',
        body: 'Distinctive brands choose a clear point of view in both typography and cadence—then carry that discipline consistently across packaging, product UI, and paid creative.',
      },
    ],
  },
];
