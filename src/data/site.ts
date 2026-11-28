export const SITE = {
  author: 'Fabian Engeln',
  title: 'Fabian Engeln | AI, Commerce Architecture & Growth',
  description:
    'Fabian Engeln is a Solution Engineer and Technical Architect at Shopify writing about AI product discovery, conversion experimentation, and commerce architecture.',
  linkedinUrl: 'https://www.linkedin.com/in/fabianengeln/',
  web3formsKey: 'a59dd498-dc96-42e6-8be5-c17a5d9218d3',
  location: 'Rhine-Main Area, Germany',
  disclaimer:
    'Personal observations and public-safe frameworks by Fabian Engeln. Views are my own and do not represent Shopify.',
} as const;

export interface ProofMetric {
  label: string;
  value: string;
  detail: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    label: 'Commerce tenure',
    value: '10+ yrs',
    detail: 'Across enterprise search, merchandising, CRO, and storefront architecture.',
  },
  {
    label: 'Current role',
    value: 'Shopify',
    detail: 'Solution Engineer & Technical Architect in Professional Services.',
  },
  {
    label: 'Languages',
    value: 'DE · EN · ZH',
    detail: 'Working fluently across DACH, international English, and Chinese.',
  },
  {
    label: 'Current focus',
    value: 'AI × CRO',
    detail: 'Structured product discovery and agentic storefront audit systems.',
  },
];

export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: 'AI & Product Discovery',
    description:
      'Structuring product attributes, filters, taxonomy, and JSON-LD schema so human shoppers and AI assistants like ChatGPT, Gemini, and Perplexity get verifiable buying facts.',
  },
  {
    index: '02',
    title: 'Experimentation & CRO',
    description:
      'Evaluating storefront and checkout tests across conversion rate, AOV, revenue per session, margin, and return rates, including peak-to-normal traffic re-validation.',
  },
  {
    index: '03',
    title: 'Commerce Architecture',
    description:
      'Designing Shopify storefronts, product information models, onsite search systems, and analytics tracking built for complex catalogues and international teams.',
  },
  {
    index: '04',
    title: 'AI Operator Workflows',
    description:
      'Building repeatable research, review-mining, and storefront audit workflows with multi-agent systems grounded in real customer questions and evidence.',
  },
];

export interface LinkedInPost {
  tag: string;
  title: string;
  summary: string;
  url: string;
}

export const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    tag: 'EXPERIMENTATION · SHOPIFY ROLLOUTS',
    title: 'Testing checkout configurations with Shopify Rollouts',
    summary:
      'Comparing one-page and three-step checkouts natively and reading results directly in Shopify Analytics without third-party scripts.',
    url: 'https://www.linkedin.com/posts/fabianengeln_many-shopify-merchants-might-not-know-this-share-7528923614096605184-da_n/',
  },
  {
    tag: 'AI WORKFLOWS · CRO',
    title: 'Scaling CRO expertise with an AI audit',
    summary:
      'How focused research agents, domain CRO skills, and critique steps keep storefront analysis thorough and repeatable across pages.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7516387527952482304/',
  },
  {
    tag: 'COMMERCIAL METRICS · PEAK SEASON',
    title: 'BFCM discount tests and the whole commercial outcome',
    summary:
      'Why a 10% versus 20% offer test needs AOV, revenue per session, gross margin, and a post-peak re-test before becoming permanent.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7515856284869509121/',
  },
  {
    tag: 'CUSTOMER RESEARCH · AI',
    title: 'Synthetic buyers and missing customer differences',
    summary:
      'Where AI buyer personas smooth over real shopper disagreements on specs, fit, and buying doubts, and how to ground decisions in real reviews.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7518267844166553600/',
  },
];

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  summary: string;
  caseStudy?: {
    label: string;
    url: string;
  };
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2022 – Present',
    company: 'Shopify',
    role: 'Solution Engineer & Technical Architect (Professional Services / Growth Services)',
    summary:
      'Working with high-growth and enterprise merchants on storefront architecture, conversion rate optimisation, experimentation programs, and AI-enabled commerce workflows.',
    caseStudy: {
      label: 'Contributed as part of the Growth Services team to the public Snow Peak CRO case study',
      url: 'https://growth-services.shopify.com/blogs/blog/climbing-the-revenue-mountain-snow-peak-s-ascent-to-new-heights-with-shopify-s-cro-strategies',
    },
  },
  {
    period: '2016 – 2022',
    company: 'foryouandyourcustomers',
    role: 'Team Lead, Search & Merchandising',
    summary:
      'Built and led the Search & Merchandising practice, recruited and onboarded specialists, and managed onsite search, PIM, and e-commerce optimisation projects for international B2C and B2B retailers using Elasticsearch, Solr, Bloomreach, and Fredhopper.',
  },
  {
    period: '2014 – 2015',
    company: 'Volkswagen Group',
    role: 'Group Importer Steering',
    summary:
      'Developed commercial business cases, automotive retail best practices, and international importer database structures.',
  },
];

export const CORE_STACK: string[] = [
  'Shopify & Liquid',
  'Search & Merchandising',
  'CRO & Experimentation',
  'GA4 & Google Tag Manager',
  'Klaviyo',
  'Looker Studio',
  'Elasticsearch & Bloomreach',
  'AI Agent Workflows',
];
