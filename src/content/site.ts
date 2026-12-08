// All site copy. Source: "Hashels Website Content.md" with the PRD §7 fixes.
export const company = {
  name: 'Hashels Enterprises',
  url: 'https://hashels.com',
  established: 2019,
  commencementDate: '2019-09-26',
  udyam: 'MH-33-0314604',
  parent: 'Ellipsis Research and Business Solutions Pvt Ltd',
  address: {
    street: 'B-1404, Neelsidhi Atlantis, Sector 19 A, Nerul East',
    locality: 'Navi Mumbai',
    region: 'Maharashtra',
    postalCode: '400706',
    country: 'IN',
  },
  proprietor: { name: 'Harishankar Sreekumar', email: 'hari@hashels.com', phone: '+919920649307', phoneDisplay: '+91-99206-49307' },
  enquiryEmail: 'contact@hashels.com',
} as const;

export const links = {
  tel: `tel:${company.proprietor.phone}`,
  whatsapp: `https://wa.me/${company.proprietor.phone.slice(1)}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${company.address.street}, ${company.address.locality}, ${company.address.region} ${company.address.postalCode}`,
  )}`,
};

export const topBar = 'Hashels Enterprises · Established 2019 · Nerul, Navi Mumbai, Maharashtra';

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Partners', id: 'partners' },
  { label: 'Contact', id: 'contact' },
] as const;

export const hero = {
  eyebrow: 'One relationship. Multiple solutions.',
  // [word, serif italic]
  title: [['Business.', true], ['Finance.', false], ['Travel.', false], ['Solutions.', true]],
  sub: 'Hashels connects individuals and businesses with practical solutions across travel, employee-benefit valuation, investments, insurance, research and business support.',
  primary: 'Explore Our Services',
  secondary: 'Contact Hashels',
} as const;

export const SERVICE_OPTIONS = [
  'Flight Booking', 'Investments', 'Insurance', 'Employee Benefit Valuation',
  'Social Media Management', 'Graphic Designing', 'Market Research', 'Other',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const quickHelp = [
  { label: 'Flight Booking', icon: 'plane', formValue: 'Flight Booking' },
  { label: 'Benefit Valuation', icon: 'calculator', formValue: 'Employee Benefit Valuation' },
  { label: 'Investments', icon: 'trending-up', formValue: 'Investments' },
  { label: 'Insurance', icon: 'shield-check', formValue: 'Insurance' },
  { label: 'Research', icon: 'search', formValue: 'Market Research' },
  { label: 'Business Support', icon: 'briefcase', formValue: 'Other' },
] as const satisfies readonly { label: string; icon: string; formValue: ServiceOption }[];

export const about = {
  eyebrow: 'About Hashels',
  body: 'Hashels Enterprises commenced operations in 2019 and is registered as a Micro Enterprise under the Udyam framework. Its registered service activities include market research, professional and technical activities, and business-support services. Today, Hashels is expanding its proposition through a network of specialist organizations across finance, insurance, wealth, technology and related services.',
  whyTitle: 'Why Hashels?',
  why: [
    { title: 'One Point of Contact', text: 'Multiple services through a coordinated relationship.' },
    { title: 'Trusted Partner Network', text: 'Access to established providers and specialist professionals.' },
    { title: 'Personalized Assistance', text: 'Human-led support for individual and business requirements.' },
    { title: 'Business + Personal Solutions', text: 'A practical range of services for companies and individuals.' },
  ],
  trust: ['Since 2019', 'Udyam Registered', '8+ Partners', '5 Service Areas'],
} as const;

export const servicesSection = {
  eyebrow: 'Our Services',
  intro: 'Explore our core service areas for individuals, professionals, SMEs and corporate clients.',
  note: 'Employee-benefit valuation and regulated financial/insurance products are facilitated through qualified and authorized professionals and partner organizations.',
};

export interface Service {
  id: 'travel' | 'valuation' | 'investments' | 'insurance' | 'marketing';
  title: string;
  description: string;
  icon: 'plane' | 'calculator' | 'trending-up' | 'shield-check' | 'search';
  formValue: ServiceOption;
  items: string[];
}

export const services: Service[] = [
  { id: 'travel', title: 'Travel Services', icon: 'plane', formValue: 'Flight Booking',
    description: 'Convenient travel assistance with a strong focus on flight bookings.',
    items: ['Domestic flight booking', 'International flight booking', 'Corporate travel assistance'] },
  { id: 'valuation', title: 'Employee Benefit Valuation', icon: 'calculator', formValue: 'Employee Benefit Valuation',
    description: 'Valuation support for employee-benefit obligations through qualified professionals.',
    items: ['Gratuity valuation', 'Leave encashment valuation', 'Pension valuation'] },
  { id: 'investments', title: 'Investments', icon: 'trending-up', formValue: 'Investments',
    description: 'Selected investment solutions through our financial-services partner ecosystem.',
    items: ['Fixed Deposits', 'Mutual Funds', 'Alternate Investment Funds', 'Wealth & investment solutions', 'Partner-led financial products'] },
  { id: 'insurance', title: 'Insurance', icon: 'shield-check', formValue: 'Insurance',
    description: 'Protection solutions for individuals, families and vehicles.',
    items: ['Life Insurance', 'Health Insurance', 'Vehicle Insurance'] },
  { id: 'marketing', title: 'Marketing & Research Support', icon: 'search', formValue: 'Market Research',
    description: 'Marketing and Research support to help clients understand markets and make informed decisions.',
    items: ['Social Media Campaign', 'Graphic Designing', 'Market Research', 'Business coordination'] },
];

export const partnersSection = {
  eyebrow: 'Our Partners',
  intro: 'Our partner ecosystem helps us connect clients with specialist financial, insurance, wealth and technology solutions.',
};

export const partners = [
  'Pentad Securities', 'Bajaj Finance', 'Shriram Finance', 'Nuvama Wealth',
  'Cover Mitra Insurance Brokers', 'Digisecure Insurance Broking',
  'Oneclick IT Consultancy', 'Travel Terminus',
] as const;

export const contact = {
  intro: "Tell us what you're looking for, and we'll help identify the right solution or service partner.",
  cta: 'Contact Hashels Enterprises',
  enquiryServices: 'Flight Booking, Investments, Insurance & Employee Benefit valuation, Social Media Management, Graphic Designing',
};

export const footer = {
  udyam: `Udyam Registration Number: ${company.udyam}`,
  commencement: 'Commencement of business: 26 Sep 2019',
  copyright: '© 2026 Hashels Enterprises. All rights reserved.',
};

export const team = {
  eyebrow: 'Support Team',
  intro: 'Experienced guidance and technical know-how, working alongside you from first enquiry to final solution.',
  members: [
    { name: 'Sreekumar Prabhakar', role: 'Consultant', text: 'Advisory support to help match your requirement with the right solution.' },
    { name: 'Aakash K', role: 'Technology Consultant', text: 'Technology guidance and support for our digital services.' },
  ],
};

// Used by the browser's pattern attribute and the server schema. The browser needs the hyphen escaped.
export const PHONE_PATTERN = String.raw`(\+91[\s\-]?|0)?[6-9]\d{4}[\s\-]?\d{5}`;
