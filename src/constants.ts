import { 
  Droplets, 
  Construction, 
  Layers, 
  FlaskConical, 
  Search, 
  HardHat 
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'soil',
    title: 'Soil Testing',
    description: 'Comprehensive analysis of soil properties including bearing capacity, moisture content, and grain size distribution for stable foundation design.',
    icon: Droplets,
    technicalCode: 'ASTM D422 / D698'
  },
  {
    id: 'concrete',
    title: 'Concrete Testing',
    description: 'Compressive strength testing, slump tests, and durability analysis to ensure concrete structures meet design specifications.',
    icon: Construction,
    technicalCode: 'ASTM C39 / C143'
  },
  {
    id: 'aggregate',
    title: 'Aggregate Testing',
    description: 'Sieve analysis, abrasion resistance, and impact value testing for coarse and fine aggregates used in construction.',
    icon: Layers,
    technicalCode: 'ASTM C136 / C131'
  },
  {
    id: 'bitumen',
    title: 'Bitumen Testing',
    description: 'Penetration, softening point, and viscosity testing for asphalt and bituminous materials in road construction.',
    icon: FlaskConical,
    technicalCode: 'ASTM D5 / D36'
  },
  {
    id: 'material',
    title: 'Material Quality Testing',
    description: 'Rigorous quality assessment of steel reinforcement, bricks, and cement to maintain structural integrity.',
    icon: Search,
    technicalCode: 'ISO 9001:2015'
  },
  {
    id: 'inspection',
    title: 'Site Inspection Services',
    description: 'On-site monitoring and technical supervision to ensure compliance with engineering standards and safety protocols.',
    icon: HardHat,
    technicalCode: 'SITE-OPS-04'
  }
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800',
    caption: 'Concrete Compression Test'
  },
  {
    url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800',
    caption: 'Soil Sample Analysis'
  },
  {
    url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    caption: 'Aggregate Sieve Analysis'
  },
  {
    url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    caption: 'Field Quality Control'
  }
];

export const BUSINESS_HOURS = {
  days: 'Sunday - Friday',
  time: '9:30 AM - 5:30 PM',
  closed: 'Saturday'
};

export const CONTACT_SUBJECTS = [
  'Soil Testing',
  'Concrete Testing',
  'Aggregate Testing',
  'Bitumen Testing',
  'Material Quality Testing',
  'Site Inspection Services',
  'General Inquiry',
  'Others Services'
];
