export type VerticalSlug =
  | 'builders-developers'
  | 'construction-contracts'
  | 'hospitality-stays';

export type PortfolioCategory = 'All Projects' | 'Developments' | 'Construction' | 'Hospitality';
export type ProjectStage = 'All' | 'Ongoing' | 'Completed' | 'Upcoming';

export interface VerticalInfo {
  id: VerticalSlug;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  tagline: string;
  summary: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  heroDescription: string;
  introHeading: string;
  introBody: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  highlights: string[];
  clientProjects?: {
    name: string;
    type: string;
  }[];
  scopeExclusionNote?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  stage: Exclude<ProjectStage, 'All'>;
  propertyType: string;
  verticalSlug: VerticalSlug;
  locationLabel: string;
  statusLabel: string;
  isPlaceholder: boolean;
  summary: string;
  overview: string;
  scopeNote: string;
  reraNote?: string;
  brochurePdf?: string;
  brochureTitle?: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface MapDestination {
  id: string;
  name: string;
  regionLabel: string;
  verticalLabel: string;
  verticalSlug: VerticalSlug;
  portfolioId: string;
  summary: string;
  isPlaceholder: boolean;
  x: number;
  y: number;
  pathProgress: number;
}

export const SITE_META = {
  brandName: 'Malvi Group',
  tagline: 'Building Spaces. Creating Experiences.',
  eyebrow: 'Est. 2000 · Developers & Builders · Contractor · CASA NXT Home Stay',
  heroDescription:
    'Founded in 2000 by Vivek Jagdish Malvi, Malvi Group brings together real estate development, contracting execution, and CASA NXT villa stays across Nashik, Chhatrapati Sambhaji Nagar, and soon Pune.',
  establishedYear: '2000',
  founder: 'Vivek Jagdish Malvi',
  registeredAddress: '8, Ganaraj Society, BHD Hotel Surya, Indira Nagar, Nashik',
  operatingCities: [
    { name: 'Nashik', status: 'Active Hub' },
    { name: 'Chhatrapati Sambhaji Nagar', status: 'Active' },
    { name: 'Pune', status: 'Launching Soon' },
  ],
  contactPlaceholders: {
    phone: 'Official phone number to be updated',
    email: 'Official email address to be updated',
    office: '8, Ganaraj Society, BHD Hotel Surya, Indira Nagar, Nashik',
    whatsappNote: 'WhatsApp direct enquiry will be enabled once an official number is provided.',
  },
};

export const VERTICALS: VerticalInfo[] = [
  {
    id: 'builders-developers',
    number: '01',
    title: 'Developers & Builders',
    shortTitle: 'Developments',
    category: 'Developments',
    tagline: 'Crafting residential apartments, commercial hubs, villas & plots.',
    summary:
      'Developing residential apartments, commercial properties, villas, bungalows, and plotted land across Nashik and Maharashtra since 2000.',
    ctaLabel: 'Explore Developments',
    image: '/images/vertical-builders.jpg',
    imageAlt: 'Visual reference of contemporary residential apartment buildings',
    heroDescription:
      'From residential apartments like Varad Shaman Apt and Varad Sudhakar Apartment to completed landmarks like Varad Elite and Ashtavinayak Vilas in Nashik.',
    introHeading: 'Thoughtful Residential & Commercial Developments Since 2000.',
    introBody: [
      'Led by Founder Vivek Jagdish Malvi, our Developers & Builders division delivers residential apartments, commercial properties, villas, bungalows, and plotted land developments.',
      'All ongoing and completed developments adhere to RERA guidelines, with detailed specifications, floor plans, and downloadable project brochures available on request.',
    ],
    capabilities: [
      {
        title: 'Residential Apartments',
        description:
          'Well-planned apartment communities including Varad Shaman Apt (Pipeline Road) and Varad Sudhakar Apartment (Gangapur Road, Nashik).',
      },
      {
        title: 'Villas & Bungalows',
        description:
          'Spacious independent villas and bungalow enclaves such as Ashtavinayak Vilas in Gangapur, Nashik.',
      },
      {
        title: 'Commercial Properties',
        description:
          'Modern commercial spaces positioned in accessible urban corridors for growing businesses.',
      },
      {
        title: 'Plots & Land Development',
        description:
          'Planned land development and residential plots with clear titles and essential site infrastructure.',
      },
    ],
    highlights: [
      'Ongoing: Varad Shaman Apt & Varad Sudhakar Apt',
      'Completed: Varad Elite & Ashtavinayak Vilas',
      'Residential, Commercial, Villas & Plots',
      'RERA compliant · Brochures on request',
    ],
  },
  {
    id: 'construction-contracts',
    number: '02',
    title: 'Contracting & Construction',
    shortTitle: 'Contractor',
    category: 'Construction',
    tagline: 'Residential, commercial, industrial & turnkey execution.',
    summary:
      'Trusted contracting partner for residential, commercial, industrial construction, civil engineering works, interiors, renovations, and turnkey projects.',
    ctaLabel: 'Explore Contracting',
    image: '/images/vertical-construction.jpg',
    imageAlt: 'Visual reference of a modern multi-story building under construction',
    heroDescription:
      'Executing industrial facilities, commercial spaces, and custom bungalows with disciplined civil engineering, renovation, and turnkey project delivery.',
    introHeading: 'Disciplined Contracting Execution Across Industrial, Commercial & Residential Builds.',
    introBody: [
      'Our Contracting division executes residential, commercial, and industrial construction, civil engineering works, interior and renovation projects, and full turnkey contracts.',
      'We focus strictly on site execution, civil works, and turnkey delivery—collaborating seamlessly with your appointed architects and structural consultants.',
    ],
    capabilities: [
      {
        title: 'Industrial & Commercial Construction',
        description:
          'Executed industrial and commercial builds for clients including Vaishnavi Industries, Satpuda Engineering Pvt. Ltd., and MuC Embedded Controls.',
      },
      {
        title: 'Residential Bungalows',
        description:
          'Custom residential contracting including Patil Bungalow, Jogalekar Bungalow, and Sai Leela Bungalow.',
      },
      {
        title: 'Civil Engineering & Turnkey Projects',
        description:
          'End-to-end site execution, civil works, and turnkey project management delivered on clear milestones.',
      },
      {
        title: 'Interior & Renovation Work',
        description:
          'Thoughtful interior fit-outs and structural renovations transforming existing residential and commercial spaces.',
      },
    ],
    highlights: [
      'Industrial: Vaishnavi Ind., Satpuda Engg., MuC Controls',
      'Bungalows: Patil, Jogalekar & Sai Leela Bungalows',
      'Turnkey, Civil Works & Interior Renovations',
      'Execution partner (excludes architectural/structural design)',
    ],
    clientProjects: [
      { name: 'Vaishnavi Industries', type: 'Industrial Construction' },
      { name: 'Satpuda Engineering Private Limited', type: 'Industrial Construction' },
      { name: 'MuC Embedded Controls', type: 'Commercial / Industrial Build' },
      { name: 'Patil Bungalow', type: 'Residential Bungalow' },
      { name: 'Jogalekar Bungalow', type: 'Residential Bungalow' },
      { name: 'Sai Leela Bungalow', type: 'Residential Bungalow' },
    ],
    scopeExclusionNote:
      'Scope Note: Contracting services cover execution, civil works, interiors, renovations, and turnkey delivery. Architectural planning and structural design are excluded from our contracting scope.',
  },
  {
    id: 'hospitality-stays',
    number: '03',
    title: 'CASA NXT · Home Stay',
    shortTitle: 'CASA NXT',
    category: 'Hospitality',
    tagline: 'Curated villa stays by Malvi Group in Gangapur, Nashik.',
    summary:
      'CASA NXT is Malvi Group’s dedicated homestay brand—featuring CASA 01, a private villa retreat in scenic Gangapur, Nashik.',
    ctaLabel: 'Explore CASA NXT',
    image: '/images/vertical-hospitality.jpg',
    imageAlt: 'Visual reference of a boutique holiday villa with pool and warm lighting',
    heroDescription:
      'Discover CASA 01 in Gangapur, Nashik—our signature villa stay under the CASA NXT hospitality brand crafted for restful getaways.',
    introHeading: 'CASA NXT: Intimate Villa Hospitality in Gangapur, Nashik.',
    introBody: [
      'CASA NXT brings Malvi Group’s commitment to thoughtful spaces into short-stay hospitality, starting with our flagship villa property CASA 01 in Gangapur, Nashik.',
      'Designed for families, weekend retreats, and serene stays, CASA 01 pairs tranquil surroundings with warm, attentive hosting.',
    ],
    capabilities: [
      {
        title: 'CASA 01 · Gangapur, Nashik',
        description:
          'Our flagship private villa stay located in the serene Gangapur corridor of Nashik.',
      },
      {
        title: 'Private Villa Stays',
        description:
          'Exclusive villa accommodation designed for unhurried rest, privacy, and comfortable group or family getaways.',
      },
      {
        title: 'Curated Guest Experience',
        description:
          'Warm check-ins, attentive local care, and spaces maintained to welcoming hospitality standards.',
      },
      {
        title: 'Expanding Hospitality Footprint',
        description:
          'Detailed villa amenities, high-resolution property galleries, and verified guest reviews coming soon.',
      },
    ],
    highlights: [
      'Brand: CASA NXT Hospitality & Home Stay',
      'Flagship Villa: CASA 01, Gangapur, Nashik',
      'Accommodation Type: Private Villas',
      'Amenities list, gallery & guest reviews coming soon',
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'varad-shaman-apt',
    title: 'Varad Shaman Apt',
    category: 'Developments',
    stage: 'Ongoing',
    propertyType: 'Residential Apartments',
    verticalSlug: 'builders-developers',
    locationLabel: 'Pipeline Road, Nashik',
    statusLabel: 'Ongoing Project',
    isPlaceholder: false,
    summary:
      'Ongoing residential apartment development located on Pipeline Road, Nashik.',
    overview:
      'Varad Shaman Apt is an ongoing residential apartment project by Malvi Group located on Pipeline Road, Nashik. Detailed floor plans, unit specifications, amenities, and RERA registration numbers are available upon enquiry and will be published here shortly.',
    scopeNote:
      'Visual imagery shown is an architectural reference. Project specifications, unit areas, and exact RERA registration IDs are pending official upload.',
    reraNote: 'Developed as per RERA rules — exact RERA registration number to be updated.',
    brochurePdf: "/Malvi's Varad Shaman.pdf",
    brochureTitle: "Malvi's Varad Shaman — Project Brochure",
    image: '/images/vertical-builders.jpg',
    imageAlt: 'Architectural visual reference for Varad Shaman Apt',
    highlights: [
      'Location: Pipeline Road, Nashik',
      'Status: Ongoing Residential Apartment Project',
      'RERA: As per RERA rules (ID pending upload)',
      'Brochure & floor plans available on enquiry',
    ],
  },
  {
    id: 'varad-sudhakar-apartment',
    title: 'Varad Sudhakar Apartment',
    category: 'Developments',
    stage: 'Ongoing',
    propertyType: 'Residential Apartments',
    verticalSlug: 'builders-developers',
    locationLabel: 'Near Navshya Ganpati, Gangapur Road, Nashik',
    statusLabel: 'Ongoing Project',
    isPlaceholder: false,
    summary:
      'Ongoing residential apartment project near Navshya Ganpati, Gangapur Road, Nashik.',
    overview:
      'Varad Sudhakar Apartment is an ongoing residential development positioned near Navshya Ganpati on Gangapur Road, Nashik. Full technical specifications, unit configurations, and downloadable brochures will be added shortly.',
    scopeNote:
      'Visual imagery shown is an architectural reference. Detailed project write-up, floor plans, and RERA registration number are pending upload.',
    reraNote: 'Developed as per RERA rules — exact RERA registration number to be updated.',
    brochurePdf: '/Varad Brochure_2025.pdf',
    brochureTitle: 'Varad Sudhakar Apartment — Brochure 2025',
    image: '/images/brand-intro.jpg',
    imageAlt: 'Architectural visual reference for Varad Sudhakar Apartment',
    highlights: [
      'Location: Near Navshya Ganpati, Gangapur Road, Nashik',
      'Status: Ongoing Residential Apartment Project',
      'RERA: As per RERA rules (ID pending upload)',
      'Brochure & specs available on enquiry',
    ],
  },
  {
    id: 'varad-elite-apartment',
    title: 'Varad Elite Apartment',
    category: 'Developments',
    stage: 'Completed',
    propertyType: 'Residential Apartments',
    verticalSlug: 'builders-developers',
    locationLabel: 'Indira Nagar, Nashik',
    statusLabel: 'Completed Project',
    isPlaceholder: false,
    summary:
      'Completed residential apartment project situated in Indira Nagar, Nashik.',
    overview:
      'Varad Elite Apartment is a completed residential apartment development by Malvi Group in Indira Nagar, Nashik.',
    scopeNote:
      'Visual imagery shown is an architectural reference. Project photography and detailed specifications will be updated once supplied.',
    image: '/images/hero-architecture.jpg',
    imageAlt: 'Architectural visual reference for Varad Elite Apartment',
    highlights: [
      'Location: Indira Nagar, Nashik',
      'Status: Completed Residential Project',
      'Category: Residential Apartments',
    ],
  },
  {
    id: 'ashtavinayak-vilas',
    title: 'Ashtavinayak Vilas',
    category: 'Developments',
    stage: 'Completed',
    propertyType: 'Villas & Bungalows',
    verticalSlug: 'builders-developers',
    locationLabel: 'Gangapur, Nashik',
    statusLabel: 'Completed Project',
    isPlaceholder: false,
    summary:
      'Completed villa and residential project in Gangapur, Nashik.',
    overview:
      'Ashtavinayak Vilas is a completed residential villa development by Malvi Group located in Gangapur, Nashik.',
    scopeNote:
      'Visual imagery shown is an architectural reference. Official site photography and specifications will be added once supplied.',
    image: '/images/approach-lounge.jpg',
    imageAlt: 'Architectural visual reference for Ashtavinayak Vilas',
    highlights: [
      'Location: Gangapur, Nashik',
      'Status: Completed Project',
      'Category: Villas & Bungalows',
    ],
  },
  {
    id: 'contracting-industrial-commercial',
    title: 'Industrial & Bungalow Contracting',
    category: 'Construction',
    stage: 'Completed',
    propertyType: 'Industrial, Commercial & Bungalows',
    verticalSlug: 'construction-contracts',
    locationLabel: 'Nashik & Maharashtra',
    statusLabel: 'Contracting Portfolio',
    isPlaceholder: false,
    summary:
      'Executed contracting works for Vaishnavi Industries, Satpuda Engineering Pvt. Ltd., MuC Embedded Controls, and private bungalows.',
    overview:
      'Malvi Group’s Contracting division has delivered industrial, commercial, and residential bungalow projects including Vaishnavi Industries, Satpuda Engineering Private Limited, MuC Embedded Controls, Patil Bungalow, Jogalekar Bungalow, and Sai Leela Bungalow.',
    scopeNote:
      'Visual imagery shown is an architectural reference. Site construction photos and videos will be added once supplied. Scope excludes architectural planning and structural design.',
    image: '/images/vertical-construction.jpg',
    imageAlt: 'Visual reference of construction contracting execution',
    highlights: [
      'Industrial: Vaishnavi Industries & Satpuda Engineering Pvt. Ltd.',
      'Commercial: MuC Embedded Controls',
      'Bungalows: Patil, Jogalekar & Sai Leela Bungalows',
    ],
  },
  {
    id: 'casa-nxt-casa-01',
    title: 'CASA 01 by CASA NXT',
    category: 'Hospitality',
    stage: 'Completed',
    propertyType: 'Private Villa Stay',
    verticalSlug: 'hospitality-stays',
    locationLabel: 'Gangapur, Nashik',
    statusLabel: 'Active Villa Stay',
    isPlaceholder: false,
    summary:
      'Flagship private villa homestay in Gangapur, Nashik under Malvi Group’s CASA NXT hospitality brand.',
    overview:
      'CASA 01 is the flagship villa managed under CASA NXT, Malvi Group’s homestay and hospitality division in Gangapur, Nashik. Detailed amenities list, property photo/video gallery, and guest reviews will be published shortly.',
    scopeNote:
      'Visual imagery shown is a hospitality reference. Verified CASA 01 property photography, amenities list, and guest testimonials are pending upload.',
    image: '/images/vertical-hospitality.jpg',
    imageAlt: 'Visual reference for CASA 01 villa stay by CASA NXT',
    highlights: [
      'Brand: CASA NXT · Property: CASA 01',
      'Location: Gangapur, Nashik',
      'Type: Private Villa Homestay',
    ],
  },
];

export const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: 'dest-developments',
    name: 'Nashik · Head Office & Developments',
    regionLabel: 'Indira Nagar, Pipeline Rd & Gangapur Rd',
    verticalLabel: 'Developers & Builders',
    verticalSlug: 'builders-developers',
    portfolioId: 'varad-shaman-apt',
    summary:
      'Registered office at Indira Nagar, Nashik. Ongoing projects: Varad Shaman Apt & Varad Sudhakar Apt; Completed: Varad Elite & Ashtavinayak Vilas.',
    isPlaceholder: false,
    x: 185,
    y: 335,
    pathProgress: 0.14,
  },
  {
    id: 'dest-construction',
    name: 'Chhatrapati Sambhaji Nagar & Regional',
    regionLabel: 'Active Operating Region · Launching Soon in Pune',
    verticalLabel: 'Contracting & Construction',
    verticalSlug: 'construction-contracts',
    portfolioId: 'contracting-industrial-commercial',
    summary:
      'Executing industrial, commercial, turnkey, and bungalow contracts across Nashik and Chhatrapati Sambhaji Nagar, with Pune launching soon.',
    isPlaceholder: false,
    x: 500,
    y: 195,
    pathProgress: 0.5,
  },
  {
    id: 'dest-hospitality',
    name: 'CASA 01 · CASA NXT Villa Stay',
    regionLabel: 'Gangapur, Nashik',
    verticalLabel: 'CASA NXT · Home Stay',
    verticalSlug: 'hospitality-stays',
    portfolioId: 'casa-nxt-casa-01',
    summary:
      'Flagship private villa retreat managed under CASA NXT in Gangapur, Nashik.',
    isPlaceholder: false,
    x: 825,
    y: 265,
    pathProgress: 0.87,
  },
];

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'Listen closely to site context, client goals, and the people who will inhabit each space.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Align project scope, engineering schedules, budgets, and RERA compliance with clarity.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Execute with disciplined craftsmanship, quality materials, and attentive site supervision.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Hand over finished apartments, villas, and industrial builds with transparency and pride.',
  },
  {
    number: '05',
    title: 'Experience',
    description: 'Support enduring daily living, business operations, and serene CASA NXT villa stays.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Legacy Since 2000',
    description:
      'Founded by Vivek Jagdish Malvi in 2000, bringing over two decades of grounded execution across Nashik and Maharashtra.',
  },
  {
    title: 'Integrity & Compliance',
    description:
      'Transparent commitments, RERA-compliant developments, and accountable project delivery at every stage.',
  },
  {
    title: 'Quality Execution',
    description:
      'Careful material selection and disciplined civil works across apartments, villas, bungalows, and industrial builds.',
  },
  {
    title: 'CASA NXT Hospitality',
    description:
      'Extending our care for spaces into curated private villa stays starting with CASA 01 in Gangapur, Nashik.',
  },
];
