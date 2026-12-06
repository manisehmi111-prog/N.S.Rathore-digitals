export type IconName =
  | 'target'
  | 'eye'
  | 'shield-check'
  | 'share-2'
  | 'globe'
  | 'search'
  | 'megaphone'
  | 'award'
  | 'calendar-check'
  | 'cpu'
  | 'magnet'
  | 'layers'
  | 'palette'
  | 'sliders'
  | 'sparkles'
  | 'lightbulb'
  | 'bar-chart-3'
  | 'message-square'
  | 'headphones'
  | 'briefcase'
  | 'trending-up';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface AboutCardItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
  icon: IconName;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export type PortfolioCategory =
  | 'All'
  | 'Website Development'
  | 'Social Media Marketing'
  | 'Branding & Graphic Designing'
  | 'Digital Advertising';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  clientPlaceholder: string;
  summary: string;
  deliverables: string[];
  visualTheme: 'web' | 'social' | 'branding' | 'ads';
  isPlaceholder: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  highlighted?: boolean;
  description: string;
  priceLabel: string;
  inclusions: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  clientNamePlaceholder: string;
  companyNamePlaceholder: string;
  rolePlaceholder: string;
  reviewPlaceholder: string;
  rating: number;
  initials: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Why Choose Us', href: '#why-choose-us', id: 'why-choose-us' },
  { label: 'Our Process', href: '#process', id: 'process' },
  { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const aboutCards: AboutCardItem[] = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To empower startups, small businesses, and established enterprises with smart, AI-driven marketing systems and high-converting digital experiences that deliver sustainable brand authority and qualified leads.',
    icon: 'target',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To be a trusted global partner for modern digital transformation—bridging creative storytelling, performance engineering, and intelligent automation so ambitious businesses thrive in every market.',
    icon: 'eye',
  },
  {
    id: 'commitment',
    title: 'Our Commitment',
    description:
      'To operate with transparent communication, tailored strategy, and relentless focus on measurable business outcomes—treating every client brand with bespoke precision and dedicated care.',
    icon: 'shield-check',
  },
];

export const servicesList: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDescription:
      'Strategic social campaigns crafted to amplify brand reach, engage your ideal audience, and turn followers into loyal customers.',
    detailedDescription:
      'We design platform-specific social media marketing campaigns across Instagram, LinkedIn, Facebook, and YouTube that align with your brand voice and commercial goals.',
    deliverables: [
      'Audience & competitor positioning research',
      'Campaign strategy & content pillars',
      'High-impact creative direction & copywriting',
      'Engagement growth & conversion tracking',
    ],
    icon: 'share-2',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    shortDescription:
      'Fast, responsive, conversion-engineered websites and landing pages designed to elevate brand authority and capture leads.',
    detailedDescription:
      'From sleek corporate websites to high-converting product landing pages and e-commerce storefronts, we build modern web experiences engineered for speed, SEO, and visual prestige.',
    deliverables: [
      'Custom responsive UI/UX architecture',
      'Clean, modern frontend & CMS/full-stack builds',
      'Technical SEO & performance optimization',
      'Lead capture forms, analytics & WhatsApp integration',
    ],
    icon: 'globe',
  },
  {
    id: 'seo',
    title: 'SEO – Search Engine Optimization',
    shortDescription:
      'Data-backed technical, on-page, and content SEO strategies to boost organic search visibility and long-term inbound traffic.',
    detailedDescription:
      'We strengthen your search presence from the ground up—combining technical site health, search intent mapping, and authoritative content optimization for sustainable organic growth.',
    deliverables: [
      'Comprehensive technical SEO & site audit',
      'Keyword & search-intent architecture',
      'On-page, schema & local SEO optimization',
      'Monthly ranking & organic traffic reporting',
    ],
    icon: 'search',
  },
  {
    id: 'google-meta-ads',
    title: 'Google Ads & Meta Ads',
    shortDescription:
      'Precision-targeted paid advertising campaigns built to capture high-intent demand and maximize return on ad spend.',
    detailedDescription:
      'We architect, launch, and continuously optimize Google Search, Display, YouTube, and Meta (Facebook & Instagram) ad funnels focused on qualified leads and profitable customer acquisition.',
    deliverables: [
      'Full-funnel campaign & audience architecture',
      'Conversion pixel & server-side tracking setup',
      'Ad creative & copy A/B experimentation',
      'Bid optimization & transparent ROAS reporting',
    ],
    icon: 'megaphone',
  },
  {
    id: 'brand-promotion',
    title: 'Brand Promotion',
    shortDescription:
      'Cohesive multi-channel brand elevation that builds recognition, credibility, and lasting authority in your industry.',
    detailedDescription:
      'We position your business as a category standout through consistent messaging, digital PR storytelling, launch campaigns, and elevated visual touchpoints across every channel.',
    deliverables: [
      'Brand positioning & messaging framework',
      'Multi-channel launch & awareness campaigns',
      'Visual consistency across digital touchpoints',
      'Audience trust & reputation building',
    ],
    icon: 'award',
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    shortDescription:
      'End-to-end content calendars, publishing, community management, and analytics so your brand stays active and consistent.',
    detailedDescription:
      'Free up your team while keeping your brand polished and responsive online. We handle daily planning, creative scheduling, audience interaction, and monthly performance reviews.',
    deliverables: [
      'Monthly content calendar & creative production',
      'Consistent scheduling across core platforms',
      'Community engagement & inbox guidance',
      'Monthly growth & audience insight reports',
    ],
    icon: 'calendar-check',
  },
  {
    id: 'ai-powered-marketing',
    title: 'AI-Powered Digital Marketing',
    shortDescription:
      'Next-generation AI workflows for smarter audience insights, automated lead nurturing, content acceleration, and campaign optimization.',
    detailedDescription:
      'We integrate practical AI tools and automation into your marketing stack—accelerating research, personalizing customer journeys, and improving campaign efficiency without losing the human touch.',
    deliverables: [
      'AI-assisted audience & trend intelligence',
      'Smart lead capture & automated follow-up workflows',
      'AI-accelerated creative & copy testing pipelines',
      'Predictive performance & conversion optimization',
    ],
    icon: 'cpu',
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    shortDescription:
      'Conversion-focused acquisition funnels that turn targeted traffic into qualified inquiries, booked calls, and sales opportunities.',
    detailedDescription:
      'We align ad targeting, high-converting landing pages, lead magnets, and CRM-ready follow-up systems so your sales pipeline receives consistent, high-intent prospects.',
    deliverables: [
      'High-converting landing page & funnel design',
      'Lead magnet & consultation offer strategy',
      'Multi-channel traffic & retargeting flows',
      'Lead qualification & pipeline tracking setup',
    ],
    icon: 'magnet',
  },
  {
    id: 'complete-digital-solutions',
    title: 'Complete Digital Marketing Solutions',
    shortDescription:
      'A unified, full-funnel growth partnership combining brand strategy, website, SEO, social media, and paid performance under one roof.',
    detailedDescription:
      'Ideal for businesses seeking a single dedicated digital partner. We coordinate every channel under one cohesive growth roadmap so your website, content, and ads reinforce one another.',
    deliverables: [
      'Unified 360° digital growth roadmap',
      'Integrated web, SEO, social & paid execution',
      'Dedicated strategy reviews & priority support',
      'Holistic cross-channel KPI dashboards',
    ],
    icon: 'layers',
  },
  {
    id: 'content-graphic-design',
    title: 'Content Creation & Graphic Designing',
    shortDescription:
      'Scroll-stopping visual creatives, brand collateral, ad graphics, and persuasive copywriting tailored for modern digital audiences.',
    detailedDescription:
      'From luxury social carousels and ad creatives to pitch decks and brand identity assets, our creative team crafts sharp visuals and compelling copy that command attention.',
    deliverables: [
      'Brand identity & social media visual kits',
      'High-converting static & motion ad creatives',
      'Persuasive brand & campaign copywriting',
      'Corporate decks, banners & marketing collateral',
    ],
    icon: 'palette',
  },
];

export const whyChooseUsFeatures: FeatureItem[] = [
  {
    id: 'customized-strategies',
    title: 'Customized Marketing Strategies',
    description:
      'No cookie-cutter templates. Every roadmap is tailored to your industry, audience behavior, and commercial objectives.',
    icon: 'sliders',
  },
  {
    id: 'ai-powered-solutions',
    title: 'AI-Powered Solutions',
    description:
      'Modern AI workflows enhance research speed, creative iteration, audience targeting, and automated lead nurturing.',
    icon: 'cpu',
  },
  {
    id: 'creative-innovative',
    title: 'Creative & Innovative Approach',
    description:
      'Distinctive visual storytelling and luxury-grade digital design that make your brand unforgettable in crowded feeds.',
    icon: 'lightbulb',
  },
  {
    id: 'data-driven',
    title: 'Data-Driven Marketing',
    description:
      'Decisions anchored in real analytics, funnel telemetry, and conversion tracking rather than guesswork.',
    icon: 'bar-chart-3',
  },
  {
    id: 'transparent-communication',
    title: 'Transparent Communication',
    description:
      'Clear timelines, honest reporting, and direct visibility into campaign progress and deliverables.',
    icon: 'message-square',
  },
  {
    id: 'dedicated-support',
    title: 'Dedicated Client Support',
    description:
      'Responsive collaboration with a team invested in your milestones, launches, and day-to-day marketing needs.',
    icon: 'headphones',
  },
  {
    id: 'complete-solutions',
    title: 'Complete Digital Solutions',
    description:
      'Strategy, design, web development, SEO, social media, and paid ads seamlessly aligned in one place.',
    icon: 'briefcase',
  },
  {
    id: 'growth-focused',
    title: 'Growth-Focused Strategies',
    description:
      'Every asset and campaign is engineered to build brand equity, generate qualified leads, and accelerate revenue.',
    icon: 'trending-up',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Understand the business, objectives, target audience, and requirements.',
    highlights: ['Business & Brand Audit', 'Audience Insights', 'Goal Mapping'],
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    description: 'Create a customized digital marketing strategy.',
    highlights: ['Channel Architecture', 'AI & Funnel Blueprint', 'Creative Direction'],
  },
  {
    number: '03',
    title: 'EXECUTE',
    description:
      'Implement marketing campaigns, creative content, websites, and advertising strategies.',
    highlights: ['Web & Creative Launch', 'SEO & Social Rollout', 'Paid Ad Activation'],
  },
  {
    number: '04',
    title: 'GROW',
    description:
      'Track performance, optimize campaigns, and improve business growth.',
    highlights: ['Analytics Tracking', 'Continuous Optimization', 'Lead Scaling'],
  },
];

export const portfolioCategories: PortfolioCategory[] = [
  'All',
  'Website Development',
  'Social Media Marketing',
  'Branding & Graphic Designing',
  'Digital Advertising',
];

/**
 * Editable portfolio placeholders.
 * Replace each placeholder entry with your real client projects, case studies,
 * screenshots, and verified outcomes when ready.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'project-web-01',
    title: 'Sample Project Slot — Corporate & Lead-Gen Website',
    category: 'Website Development',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample layout showcasing a conversion-focused corporate web build with responsive UI, modern typography, and integrated lead capture. Replace with your real project details.',
    deliverables: ['Responsive UI/UX Design', 'Custom Frontend Build', 'Lead Form Integration'],
    visualTheme: 'web',
    isPlaceholder: true,
  },
  {
    id: 'project-web-02',
    title: 'Sample Project Slot — E-Commerce Brand Storefront',
    category: 'Website Development',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample storefront architecture designed for fast browsing, product storytelling, and mobile checkout usability. Replace with your live store showcase.',
    deliverables: ['Storefront Architecture', 'Product Page UX', 'Speed & SEO Setup'],
    visualTheme: 'web',
    isPlaceholder: true,
  },
  {
    id: 'project-social-01',
    title: 'Sample Project Slot — Multi-Platform Social Growth System',
    category: 'Social Media Marketing',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample social media campaign framework featuring content pillars, carousel storytelling, and audience engagement workflows. Replace with your actual campaign showcase.',
    deliverables: ['Content Calendar', 'Reels & Carousel Direction', 'Audience Engagement'],
    visualTheme: 'social',
    isPlaceholder: true,
  },
  {
    id: 'project-branding-01',
    title: 'Sample Project Slot — Luxury Visual Identity & Collateral',
    category: 'Branding & Graphic Designing',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample brand identity package covering color systems, typography hierarchy, social templates, and promotional graphics. Replace with your custom brand work.',
    deliverables: ['Brand Identity Kit', 'Social Creative Templates', 'Marketing Collateral'],
    visualTheme: 'branding',
    isPlaceholder: true,
  },
  {
    id: 'project-ads-01',
    title: 'Sample Project Slot — Google & Meta Lead Funnel',
    category: 'Digital Advertising',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample paid acquisition structure pairing targeted search and social ad creatives with a dedicated consultation landing page. Replace with your real ad case study.',
    deliverables: ['Ad Funnel Strategy', 'Creative A/B Variants', 'Conversion Tracking'],
    visualTheme: 'ads',
    isPlaceholder: true,
  },
  {
    id: 'project-branding-02',
    title: 'Sample Project Slot — Product Launch Creative Suite',
    category: 'Branding & Graphic Designing',
    clientPlaceholder: 'Editable Client Name Placeholder',
    summary:
      'Sample campaign creative suite crafted for digital product launches across banners, social feeds, and pitch presentations. Replace with your actual design deliverables.',
    deliverables: ['Campaign Key Visuals', 'Digital Ad Banners', 'Brand Style Guide'],
    visualTheme: 'branding',
    isPlaceholder: true,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter-plan',
    name: 'STARTER PLAN',
    description: 'For businesses starting their digital journey.',
    priceLabel: 'Contact for Pricing',
    inclusions: [
      'Digital brand & audience foundation audit',
      'Social media profile setup & optimization',
      'Monthly content calendar & branded creatives',
      'Basic on-page SEO & Google Business setup',
      'Lead capture form & WhatsApp integration guidance',
      'Monthly performance summary & strategy check-in',
    ],
    ctaLabel: 'Get Started',
  },
  {
    id: 'growth-plan',
    name: 'GROWTH PLAN',
    badge: 'Recommended',
    highlighted: true,
    description: 'For businesses looking to expand their online presence.',
    priceLabel: 'Contact for Pricing',
    inclusions: [
      'Customized multi-channel digital marketing strategy',
      'Social media marketing & full content management',
      'Google Ads & Meta Ads campaign management',
      'Technical & on-page SEO optimization',
      'Conversion-focused landing page optimization',
      'AI-powered audience insights & lead nurturing setup',
      'Bi-weekly optimization & transparent KPI reporting',
    ],
    ctaLabel: 'Get Started',
  },
  {
    id: 'premium-plan',
    name: 'PREMIUM PLAN',
    description: 'For businesses looking for complete digital marketing solutions.',
    priceLabel: 'Contact for Pricing',
    inclusions: [
      'Complete 360° digital marketing & brand promotion',
      'Custom website development & ongoing enhancements',
      'Full-funnel Google, Meta & retargeting ad systems',
      'Comprehensive SEO, content & authority building',
      'Custom graphic design, brand kits & campaign visuals',
      'End-to-end AI marketing automation & CRM workflows',
      'Dedicated priority support & executive strategy reviews',
    ],
    ctaLabel: 'Get Started',
  },
];

/**
 * Editable testimonial placeholders.
 * Never publish fabricated reviews — replace these sample placeholders with
 * real, verified client feedback once provided.
 */
export const testimonialsList: TestimonialItem[] = [
  {
    id: 'testimonial-01',
    clientNamePlaceholder: 'Client Name Placeholder 01',
    companyNamePlaceholder: 'Company Name Placeholder',
    rolePlaceholder: 'Founder / Business Owner (Editable)',
    reviewPlaceholder:
      '[Editable Testimonial Placeholder] Add verified feedback from your client about how N.S.Rathore Digitals helped elevate their brand identity, website experience, or lead generation pipeline.',
    rating: 5,
    initials: 'C1',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-02',
    clientNamePlaceholder: 'Client Name Placeholder 02',
    companyNamePlaceholder: 'Company Name Placeholder',
    rolePlaceholder: 'Marketing Director (Editable)',
    reviewPlaceholder:
      '[Editable Testimonial Placeholder] Replace this sample text with a real client quote describing their experience working with N.S.Rathore Digitals on SEO, social media, or paid advertising.',
    rating: 5,
    initials: 'C2',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-03',
    clientNamePlaceholder: 'Client Name Placeholder 03',
    companyNamePlaceholder: 'Company Name Placeholder',
    rolePlaceholder: 'E-Commerce Brand Lead (Editable)',
    reviewPlaceholder:
      '[Editable Testimonial Placeholder] Insert an authentic customer review highlighting communication, creative quality, and business growth achieved with N.S.Rathore Digitals.',
    rating: 5,
    initials: 'C3',
    isPlaceholder: true,
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What services does N.S.Rathore Digitals provide?',
    answer:
      'N.S.Rathore Digitals offers end-to-end digital growth services including Social Media Marketing, Website Development, SEO (Search Engine Optimization), Google Ads & Meta Ads, Brand Promotion, Social Media Management, AI-Powered Digital Marketing, Lead Generation, Complete Digital Marketing Solutions, and Content Creation & Graphic Designing.',
  },
  {
    id: 'faq-2',
    question: 'How can digital marketing grow my business?',
    answer:
      'Strategic digital marketing puts your brand in front of high-intent customers at the exact moment they are searching or browsing, builds trust through cohesive branding and web design, captures qualified leads through targeted funnels, and compounds visibility over time with SEO and data-driven optimization.',
  },
  {
    id: 'faq-3',
    question: 'Do you provide customized marketing packages?',
    answer:
      'Yes. While we offer Starter, Growth, and Premium plans as clear starting frameworks, every strategy and deliverable mix is customized around your business stage, industry, budget, and growth goals.',
  },
  {
    id: 'faq-4',
    question: 'Can you develop a website for my business?',
    answer:
      'Absolutely. We design and develop fast, mobile-responsive, SEO-ready corporate websites, landing pages, and brand storefronts tailored to showcase your credibility and convert visitors into inquiries.',
  },
  {
    id: 'faq-5',
    question: 'Do you provide SEO services?',
    answer:
      'Yes. Our SEO services cover technical site audits, keyword and search-intent mapping, on-page optimization, local SEO, and content structure improvements designed to grow your organic search visibility.',
  },
  {
    id: 'faq-6',
    question: 'Can you manage my social media accounts?',
    answer:
      'Yes. Through our Social Media Management service, we handle content calendars, custom graphic creation, copywriting, consistent scheduling, audience engagement support, and regular performance reporting.',
  },
  {
    id: 'faq-7',
    question: 'How do I get started?',
    answer:
      'Click "Get Free Consultation" anywhere on this page to fill out the quick inquiry form or connect with us directly on WhatsApp. We will schedule a discovery discussion to understand your business and propose a tailored roadmap.',
  },
  {
    id: 'faq-8',
    question: 'How can I contact N.S.Rathore Digitals?',
    answer:
      'You can submit an inquiry through our Contact section form, reach out instantly using the WhatsApp button, or email/call us using the business contact details listed in the Contact and Footer sections.',
  },
];
