export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  url: string;
  displayUrl: string;
  industry: string;
  category: string;
  ownershipLabel: string;
  isConcept: boolean;
  description: string;
  extendedOverview: string;
  deliverables: string[];
  screenshotUrl: string;
  secondaryImages?: string[];
  customPreviewType?: 'screenshot' | 'sunrelief-composite';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  projectTypeValue: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

/**
 * Configurable studio constants.
 * Update INSTAGRAM_DM_URL with the official Nexbot Instagram profile URL when deploying.
 */
export const STUDIO_CONFIG = {
  brandName: 'NEXBOT SOLUTIONS',
  displayLogo: 'NEXBOT®',
  tagline: 'Digital Experiences. Built for Business.',
  locationCountry: 'India',
  phoneRaw: '9016564885',
  phoneDisplay: '+91 90165 64885',
  phoneHref: 'tel:9016564885',
  // Configurable Instagram profile / DM URL placeholder — replace with live profile URL when ready
  instagramUrl: 'https://instagram.com/',
  instagramIsPlaceholder: true,
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'hemuji-masala',
    number: '01',
    title: 'Hemuji Masala',
    url: 'https://hemujimasala-one.vercel.app/',
    displayUrl: 'hemujimasala-one.vercel.app',
    industry: 'Food & Spices',
    category: 'Brand Website',
    ownershipLabel: 'Nexbot Project',
    isConcept: false,
    description:
      'A digital brand experience designed to present a food and spices business through its products, identity and online presence.',
    extendedOverview:
      'Designed to establish a clear digital footprint for an Indian spice manufacturer, organising its core product range, culinary heritage and distributor partnership enquiries into a cohesive web presence.',
    deliverables: [
      'Brand Presentation & Storytelling',
      'Product Range Showcase',
      'Distributor Enquiry Flow',
      'Responsive Web Architecture',
    ],
    screenshotUrl: '/projects/hemuji.png',
    customPreviewType: 'screenshot',
  },
  {
    id: 'grace-n-glow',
    number: '02',
    title: 'Grace N Glow',
    url: 'https://gracenglow.vercel.app/',
    displayUrl: 'gracenglow.vercel.app',
    industry: 'Beauty & Skincare',
    category: 'Beauty Brand Website',
    ownershipLabel: 'Nexbot Project',
    isConcept: false,
    description:
      'A digital experience designed to showcase beauty products and create a clear, engaging online brand presence.',
    extendedOverview:
      'Crafted for a skincare and personal care brand, focusing on calm visual hierarchy, accessible product discovery, and an inviting presentation of everyday skincare essentials.',
    deliverables: [
      'Visual Direction & UI Design',
      'Skincare Collection Showcase',
      'Mobile-First Product Browsing',
      'Frontend Web Development',
    ],
    screenshotUrl: '/projects/gracenglow.png',
    customPreviewType: 'screenshot',
  },
  {
    id: 'shyam-naturals',
    number: '03',
    title: 'Shyam Naturals',
    url: 'https://shyamnaturals.vercel.app/',
    displayUrl: 'shyamnaturals.vercel.app',
    industry: 'Natural Products',
    category: 'Brand Website',
    ownershipLabel: 'Independent Design Reference / Concept',
    isConcept: true,
    description:
      'A website concept focused on presenting natural products through an organised and engaging digital experience.',
    extendedOverview:
      'Presented as an independent design reference and concept exploration demonstrating how natural haircare and skincare catalogues can be structured with clean typography and botanical clarity.',
    deliverables: [
      'Concept Exploration & Reference',
      'Catalogue Information Architecture',
      'Editorial Product Presentation',
      'Responsive Interface Study',
    ],
    screenshotUrl: '/projects/shyam.png',
    secondaryImages: ['/projects/shyam_asset.png'],
    customPreviewType: 'screenshot',
  },
  {
    id: 'sun-relief-ice-cream',
    number: '04',
    title: 'Sun Relief Ice Cream',
    url: 'https://sunrelieficecream.in',
    displayUrl: 'sunrelieficecream.in',
    industry: 'Ice Cream Manufacturing',
    category: 'Business Website',
    ownershipLabel: 'Nexbot Project',
    isConcept: false,
    description:
      'A digital business presence designed to introduce the brand, showcase its ice cream offerings and make business enquiries easier.',
    extendedOverview:
      'Built for an ice cream manufacturer in Gujarat to introduce its dairy product lines—including cones, candies, and family packs—while streamlining wholesale and business enquiries.',
    deliverables: [
      'Business Website Design & Build',
      'Multi-Category Product Catalogue',
      'Trade & Distributor Enquiry Path',
      'Responsive Performance Optimisation',
    ],
    screenshotUrl: '/projects/sunrelief_cone.jpg',
    secondaryImages: [
      '/projects/sunrelief_cone.jpg',
      '/projects/sunrelief_candy.jpg',
      '/projects/sunrelief_pack.jpg',
    ],
    customPreviewType: 'sunrelief-composite',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Website Design & Development',
    description:
      'Modern, responsive websites designed to communicate your brand and establish a strong digital presence.',
    capabilities: [
      'Custom Responsive Architecture',
      'Editorial UI & Interaction Design',
      'Performance & SEO Foundations',
    ],
    projectTypeValue: 'Website Design & Development',
  },
  {
    number: '02',
    title: 'E-commerce Experiences',
    description:
      'Online storefronts designed to present products, improve the browsing experience and support online business.',
    capabilities: [
      'Product Catalogue Structuring',
      'Storefront UX & Merchandising',
      'Mobile-First Shopping Flows',
    ],
    projectTypeValue: 'E-commerce Experiences',
  },
  {
    number: '03',
    title: 'Business Automation',
    description:
      'Practical automation solutions that simplify repetitive tasks and improve business workflows.',
    capabilities: [
      'Lead & Enquiry Routing',
      'Process & Workflow Streamlining',
      'System Integrations',
    ],
    projectTypeValue: 'Business Automation',
  },
  {
    number: '04',
    title: 'Digital Brand Experiences',
    description:
      'Thoughtful digital experiences that help businesses communicate their identity consistently.',
    capabilities: [
      'Digital Brand Positioning',
      'Cohesive Visual Systems',
      'Art-Directed Web Storytelling',
    ],
    projectTypeValue: 'Digital Brand Experiences',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your business, audience, goals and requirements.',
  },
  {
    number: '02',
    title: 'Strategise',
    description: 'We plan the structure, functionality and digital experience.',
  },
  {
    number: '03',
    title: 'Design & Build',
    description: 'We bring the concept to life with thoughtful design and development.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'We launch the experience and provide support according to the agreed scope.',
  },
];
