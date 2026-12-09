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
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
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
  { value: '120+', label: 'Brands nurtured since 2019', color: '#a296f8' },
  { value: '18 days', label: 'Average time to first launch', color: '#eff1ff' },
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
    id: 'kindred-goods',
    index: '01',
    client: 'Kindred Goods',
    domain: 'kindredgoods.co',
    discipline: 'Branding',
    pillar: 'branding',
    year: '2026',
    metric: '+64% brand recall',
    metricAccent: 'lime',
    headline: 'A tactile identity relaunch for a home-goods maker outgrowing its first look.',
    summary:
      'Kindred Goods had strong repeat buyers but blended into crowded retail shelves. We rebuilt their positioning, packaging architecture, and visual voice around quiet architectural utility.',
    challenge:
      'Their original identity lacked consistency between packaging, retail signage, and digital ads, driving up acquisition costs on paid social.',
    approach:
      'We unified typography, stoneware-inspired colour hierarchy, and a modular packaging grid paired with a streamlined storefront launch.',
    deliverables: ['Brand Positioning', 'Visual Identity System', 'Packaging Architecture', 'Art Direction'],
    results: [
      { label: 'Unaided Brand Recall', value: '+64%' },
      { label: 'Retail Sell-Through', value: '+41%' },
      { label: 'Repeat Order Rate', value: '52%' },
    ],
    image: '/src/assets/images/work_kindred_goods_1796321581445.jpg',
    visualTheme: {
      gradient: 'linear-gradient(135deg, #101936 0%, #030527 100%)',
      accentHex: '#c8e87b',
      layoutTag: 'Identity & Packaging',
    },
  },
  {
    id: 'loopline-studio',
    index: '02',
    client: 'Loopline Studio',
    domain: 'loopline.studio',
    discipline: 'Marketing',
    pillar: 'marketing',
    year: '2026',
    metric: '+140% organic traffic',
    metricAccent: 'violet',
    headline: 'A channel strategy and content engine that rebuilt organic as the top funnel.',
    summary:
      'Loopline relied too heavily on outbound referrals. Nurtive structured a search-first editorial program, paid retargeting loops, and conversion-focused landing funnels.',
    challenge:
      'High-intent prospects searched category terms every day, yet Loopline had zero search visibility and inconsistent messaging across channels.',
    approach:
      'We mapped bottom-of-funnel buyer questions, launched technical pillar pages, and connected lifecycle email nurture directly to sales demos.',
    deliverables: ['Channel Strategy', 'Search Content Engine', 'Paid Retargeting', 'Attribution Reporting'],
    results: [
      { label: 'Organic Pipeline Traffic', value: '+140%' },
      { label: 'Cost Per Qualified Lead', value: '-38%' },
      { label: 'Demo Booking Rate', value: '4.6%' },
    ],
    image: '/src/assets/images/work_loopline_studio_1796321580387.jpg',
    visualTheme: {
      gradient: 'linear-gradient(135deg, #141245 0%, #030527 100%)',
      accentHex: '#a296f8',
      layoutTag: 'Growth & Acquisition',
    },
  },
  {
    id: 'verdant-supply',
    index: '03',
    client: 'Verdant Supply',
    domain: 'verdantsupply.com',
    discipline: 'Website',
    pillar: 'website',
    year: '2026',
    metric: '+85% conversion rate',
    metricAccent: 'mint',
    headline: 'A rebuilt storefront focused on speed, clarity, and one clear path to checkout.',
    summary:
      'Verdant Supply needed a sub-second storefront capable of communicating precision hardware specs without overwhelming mobile shoppers.',
    challenge:
      'Bloated scripts and fragmented product pages pushed mobile bounce rates past 62% during peak seasonal campaigns.',
    approach:
      'We engineered a lightweight component system, interactive spec comparison drawers, and a friction-free two-step checkout.',
    deliverables: ['UX Architecture', 'Design System', 'Frontend Engineering', 'Checkout Optimisation'],
    results: [
      { label: 'Checkout Conversion', value: '+85%' },
      { label: 'Largest Contentful Paint', value: '0.8s' },
      { label: 'Average Order Value', value: '+29%' },
    ],
    image: '/src/assets/images/work_verdant_supply_1796321580558.jpg',
    visualTheme: {
      gradient: 'linear-gradient(135deg, #0c1347 0%, #030527 100%)',
      accentHex: '#d2ccff',
      layoutTag: 'Web Architecture',
    },
  },
  {
    id: 'solace-co',
    index: '04',
    client: 'Solace & Co.',
    domain: 'solaceandco.com',
    discipline: 'Branding & Web',
    pillar: 'branding',
    year: '2025',
    metric: '3.8× launch ROAS',
    metricAccent: 'lime',
    headline: 'Full-stack launch positioning, sensory packaging, and direct-to-consumer flagship.',
    summary:
      'For botanical apothecary Solace & Co., we synchronized verbal identity, tactile bottle design, and paid acquisition before day one.',
    challenge:
      'Entering a saturated wellness category meant generic lifestyle imagery wouldn’t convert cold traffic profitably.',
    approach:
      'We crafted an editorial unboxing experience and paired it with modular landing pages tailored to individual ad angles.',
    deliverables: ['Naming & Voice', 'Packaging System', 'Flagship Storefront', 'Launch Paid Media'],
    results: [
      { label: 'Launch Campaign ROAS', value: '3.8×' },
      { label: 'Waitlist Signups', value: '14,200' },
      { label: 'Day-30 Retention', value: '39%' },
    ],
    image: '/src/assets/images/work_solace_co_1796321581878.jpg',
    visualTheme: {
      gradient: 'linear-gradient(135deg, #131c30 0%, #030527 100%)',
      accentHex: '#c8e87b',
      layoutTag: 'Launch Flagship',
    },
  },
  {
    id: 'hearth-home',
    index: '05',
    client: 'Hearth & Home',
    domain: 'hearthandhome.build',
    discipline: 'Website & SEO',
    pillar: 'website',
    year: '2025',
    metric: '0.7s page load',
    metricAccent: 'mint',
    headline: 'Editorial portfolio architecture and local search capture for an architectural builder.',
    summary:
      'Hearth & Home needed a fast, gallery-grade digital presence that pre-qualified custom residential leads before their first consultation.',
    challenge:
      'Prospects couldn’t easily filter completed builds by footprint, timeline, or material palette on mobile.',
    approach:
      'We designed an interactive project specification index with instant filtering and a structured consultation intake.',
    deliverables: ['Information Architecture', 'Interactive Case Index', 'Technical SEO', 'Lead Qualification'],
    results: [
      { label: 'First Contentful Paint', value: '0.7s' },
      { label: 'Qualified Consultations', value: '+112%' },
      { label: 'Lighthouse Performance', value: '99 / 100' },
    ],
    visualTheme: {
      gradient: 'linear-gradient(135deg, #0d144a 0%, #030527 100%)',
      accentHex: '#d2ccff',
      layoutTag: 'Architectural Web',
    },
  },
  {
    id: 'palette-union',
    index: '06',
    client: 'Palette Union',
    domain: 'paletteunion.org',
    discipline: 'Full Growth Retainer',
    pillar: 'marketing',
    year: '2025',
    metric: '+210% qualified leads',
    metricAccent: 'violet',
    headline: 'Continuous creative, lifecycle automation, and campaign landing sprints under one roof.',
    summary:
      'Palette Union partnered with Nurtive on an ongoing growth retainer to ship new campaign surfaces and lifecycle flows every two weeks.',
    challenge:
      'Coordinating separate freelance designers, copywriters, and media buyers slowed campaign launches to six weeks.',
    approach:
      'Our senior pod unified creative production, web landing templates, and weekly analytics reviews into a single two-week cadence.',
    deliverables: ['Lifecycle Automation', 'Campaign Landing Pages', 'Creative Testing', 'Monthly Growth Loops'],
    results: [
      { label: 'Qualified Leads YoY', value: '+210%' },
      { label: 'Campaign Ship Time', value: '48 hrs' },
      { label: 'Email Revenue Share', value: '34%' },
    ],
    visualTheme: {
      gradient: 'linear-gradient(135deg, #17144d 0%, #030527 100%)',
      accentHex: '#a296f8',
      layoutTag: 'Growth Retainer',
    },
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
  {
    id: 'maya-chen',
    quote:
      "Nurtive didn't just redesign our brand — they rebuilt how we think about growth. Every recommendation was tied to a number we could actually track.",
    author: 'Maya Chen',
    role: 'Founder',
    company: 'Kindred Goods',
    outcome: '+64% brand recall in 90 days',
  },
  {
    id: 'daniel-kerr',
    quote:
      'Having strategy, design, and engineering in the same room cut our launch timeline in half. Our organic traffic doubled within one quarter of shipping.',
    author: 'Daniel Kerr',
    role: 'Co-founder',
    company: 'Loopline Studio',
    outcome: '+140% organic traffic YoY',
  },
  {
    id: 'sara-alverez',
    quote:
      'Our old site looked polished on desktop but bled mobile buyers at checkout. Priya and the team rebuilt the flow from scratch and conversion jumped 85%.',
    author: 'Sara Alverez',
    role: 'Head of Commerce',
    company: 'Verdant Supply',
    outcome: '+85% checkout conversion',
  },
  {
    id: 'hannah-park',
    quote:
      'No account-manager telephone game. Working directly with Nusrat and Baseem meant our launch identity and landing pages felt sharp from day one.',
    author: 'Hannah Park',
    role: 'Founder',
    company: 'Solace & Co.',
    outcome: '3.8× launch ROAS',
  },
  {
    id: 'omar-farooq',
    quote:
      'Their process gave our architectural builds the editorial weight they deserved. Prospective clients now arrive on discovery calls already trusting our craft.',
    author: 'Omar Farooq',
    role: 'Principal Partner',
    company: 'Hearth & Home',
    outcome: '+112% qualified consultations',
  },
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
      'First launch assets ship in an average of 18 days. A full brand identity typically runs 3–5 weeks, a custom website runs 4–8 weeks depending on complexity, and ongoing growth retainers run month to month.',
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
