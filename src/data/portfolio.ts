export type ProjectCategory = 'All' | 'Web' | 'Blockchain' | 'AI' | 'DevOps';

export type ThemeId = 'cobalt' | 'gold' | 'emerald' | 'coral';

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  swatch: string;
  hillA: string;
  hillB: string;
  hillC: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'cobalt',
    label: 'Cobalt',
    swatch: '#2B47FF',
    hillA: '#1E8A4C',
    hillB: '#166E3B',
    hillC: '#0F172A',
  },
  {
    id: 'gold',
    label: 'Gold',
    swatch: '#FFB000',
    hillA: '#9C6200',
    hillB: '#6B4300',
    hillC: '#2B1B00',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    swatch: '#00D07A',
    hillA: '#0A7A55',
    hillB: '#06573D',
    hillC: '#042118',
  },
  {
    id: 'coral',
    label: 'Coral',
    swatch: '#FF4D6D',
    hillA: '#9E1B47',
    hillB: '#6D1032',
    hillC: '#210714',
  },
];

export interface ProjectItem {
  id: string;
  order: number;
  code: string; // 3-letter Gasoek One display code
  title: string;
  summary: string;
  problem: string;
  role: string;
  roleIsPlaceholder?: boolean;
  categories: Exclude<ProjectCategory, 'All'>[];
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  liveIsPlaceholder?: boolean;
  screenshotPath: string;
  screenshotAlt: string;
  highlights: string[];
  tintRgba: string; // Frosted lower card panel tint
  badgeHex: string; // Accent color inside black header
}

export interface SkillLanyard {
  id: string;
  code: string; // 3-letter Gasoek One code
  stamp: string; // Small lanyard punch stamp
  title: string;
  items: string[];
  shortCodes: string[];
  accentSolid: string;
  accentSoft: string;
  initialAngle: number;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export const PROFILE = {
  name: 'Dineshlingam',
  shortName: 'Dinesh',
  title: 'Software & Blockchain Developer',
  pitch:
    'Final-year B.Tech CSE (Blockchain Technology) student at SRM Institute of Science and Technology, Chennai. I build full-stack web apps, smart contract prototypes, AI dashboards, and automated container workflows.',
  degree: 'B.Tech CSE (Blockchain Technology)',
  university: 'SRM Institute of Science and Technology, Chennai',
  graduationYear: '2027',
  targetRoles: ['SWE', 'SDE', 'AI Developer', 'Blockchain Developer'],
  availability: 'OPEN TO INTERNSHIPS → FULL-TIME',
  aboutBio:
    'Final-year Computer Science student specializing in Blockchain Technology at SRM Institute of Science and Technology, Chennai. I ship end-to-end systems across React, Next.js, FastAPI, Flask, Podman, Solidity, and Clarity.',
  githubUrl: 'https://github.com/DINESHLINGAM-6',
  linkedinUrl: 'https://www.linkedin.com/in/dineshlingam-m-u-500849295/',
  email: 'lingamdinesh6@gmail.com',
  resumePath: '/Dineshlingam-Resume.pdf',
  resumeFileName: 'Dineshlingam-Resume.pdf',
  // Optional: set a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx') to send contact messages directly.
  contactFormEndpoint: '',
  // Custom 3D character render generated from Dineshlingam's photo
  avatarPath: '/avatar.jpg',
};

export const PROJECT_FILTERS: ProjectCategory[] = ['All', 'Web', 'Blockchain', 'AI', 'DevOps'];

// Strictly ONLY these five projects, in this exact order.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'stablepay',
    order: 1,
    code: 'SPY',
    title: 'StablePay',
    summary:
      'Testnet prototype bridging UPI and stablecoins, with QR payments, KYC verification and a Solidity swap contract on Ethereum Sepolia.',
    problem:
      'Moving between familiar instant UPI payment flows and on-chain stablecoins typically requires complex wallet steps and separate verification flows.',
    role: '[YOUR CONTRIBUTION]',
    roleIsPlaceholder: true,
    categories: ['Blockchain', 'Web'],
    tech: ['React', 'TypeScript', 'Three.js', 'Node.js', 'Express', 'Supabase', 'Solidity', 'Ethers.js'],
    repoUrl: 'https://github.com/madhan175/stable-pay',
    liveUrl: 'https://stable-pay-frontend-alpha.vercel.app/',
    screenshotPath: '/screenshots/stablepay.png',
    screenshotAlt: 'StablePay interface preview showing UPI-to-stablecoin QR payment and Sepolia swap flow',
    highlights: [
      'QR-based payment flow bridging UPI-style UX with testnet stablecoins',
      'KYC verification workflow integrated with Supabase',
      'Solidity swap smart contract deployed on Ethereum Sepolia',
    ],
    tintRgba: 'rgba(130, 224, 245, 0.88)',
    badgeHex: '#44F0F6',
  },
  {
    id: 'food-trace',
    order: 2,
    code: 'FTR',
    title: 'Blockchain Food Trace',
    summary: 'Decentralized farm-to-table food tracking.',
    problem:
      'Centralized supply chain logs can be hard for consumers and partners to independently verify across farm-to-table handoffs.',
    role: '[YOUR CONTRIBUTION]',
    roleIsPlaceholder: true,
    categories: ['Blockchain', 'Web'],
    tech: ['React', 'TypeScript', 'Stacks', 'Clarity'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/Food_Supply-Chain',
    liveUrl: '[URL]',
    liveIsPlaceholder: true,
    screenshotPath: '/screenshots/food-trace.png',
    screenshotAlt: 'Blockchain Food Trace interface preview showing farm-to-table stages on Stacks',
    highlights: [
      'Decentralized provenance records using Clarity smart contracts on Stacks',
      'React & TypeScript interface to inspect food journey stages',
      'Immutable handoff tracking from origin farm to final consumer',
    ],
    tintRgba: 'rgba(164, 242, 160, 0.88)',
    badgeHex: '#44F676',
  },
  {
    id: 'pulmo-track',
    order: 3,
    code: 'PLM',
    title: 'Pulmo-Track',
    summary:
      'Lung health dashboard with air pollution alerts, cough counting, SpO2 from Google Fit and a Gemini-powered report chatbot.',
    problem:
      'Respiratory health signals such as pollution alerts, cough frequency, SpO2 readings, and medical reports often sit in separate apps and documents.',
    role: '[YOUR CONTRIBUTION]',
    roleIsPlaceholder: true,
    categories: ['AI', 'Web'],
    tech: ['Next.js', 'FastAPI', 'MongoDB', 'Gemini API'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/Pulmo-track',
    liveUrl: '[URL]',
    liveIsPlaceholder: true,
    screenshotPath: '/screenshots/pulmo-track.png',
    screenshotAlt: 'Pulmo-Track dashboard preview showing air pollution alerts, cough counting, SpO2 sync, and Gemini report chatbot',
    highlights: [
      'Air pollution alert monitoring paired with cough counting telemetry',
      'SpO2 sync from Google Fit into a FastAPI and MongoDB backend',
      'Gemini API powered chatbot for querying lung health reports',
    ],
    tintRgba: 'rgba(246, 219, 108, 0.90)',
    badgeHex: '#F6DB44',
  },
  {
    id: 'autopod',
    order: 4,
    code: 'APD',
    title: 'AutoPod',
    summary:
      'Container lifecycle manager that rebuilds and redeploys on GitHub webhooks, with a monitoring dashboard.',
    problem:
      'Manually rebuilding and redeploying containers after repository pushes slows iteration and lacks a lightweight monitoring view.',
    role: '[YOUR CONTRIBUTION]',
    roleIsPlaceholder: true,
    categories: ['DevOps', 'Web'],
    tech: ['Python', 'Flask', 'Podman', 'SQLite'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/AUTOPOD_INTELLIGENT_CONTAINER',
    screenshotPath: '/screenshots/autopod.png',
    screenshotAlt: 'AutoPod dashboard preview showing GitHub webhook trigger and Podman container lifecycle manager',
    highlights: [
      'Automated rebuild and redeploy pipeline triggered by GitHub webhooks',
      'Podman container lifecycle management built with Python and Flask',
      'SQLite state storage paired with a monitoring dashboard',
    ],
    tintRgba: 'rgba(195, 165, 250, 0.90)',
    badgeHex: '#9C6BFF',
  },
  {
    id: 'flower-hook',
    order: 5,
    code: 'TFH',
    title: 'The Flower Hook',
    summary: 'Website for a handmade crochet flowers and accessories brand.',
    problem:
      'Independent handmade craft brands need a clean, mobile-friendly storefront to showcase products and receive customer inquiries directly.',
    role: '[YOUR CONTRIBUTION]',
    roleIsPlaceholder: true,
    categories: ['Web'],
    tech: ['React', 'TypeScript', 'Vite', 'shadcn/ui', 'EmailJS'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/crochet-craft',
    liveUrl: 'https://theflowerhook.com',
    screenshotPath: '/screenshots/flower-hook.png',
    screenshotAlt: 'The Flower Hook storefront preview showcasing handmade crochet flowers and accessories',
    highlights: [
      'Responsive storefront built with React, TypeScript, Vite, and shadcn/ui',
      'Catalog showcase for handmade crochet flowers and accessories',
      'Direct customer inquiry workflow powered by EmailJS',
    ],
    tintRgba: 'rgba(246, 152, 198, 0.90)',
    badgeHex: '#F644B2',
  },
];

// Exact 5 skill categories styled as hanging lanyard cards (NO percentage bars)
export const SKILL_LANYARDS: SkillLanyard[] = [
  {
    id: 'languages',
    code: 'LNG',
    stamp: '01-03',
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python'],
    shortCodes: ['TS', 'PY'],
    accentSolid: 'rgba(246, 68, 68, 1)',
    accentSoft: 'rgba(246, 68, 68, 0.56)',
    initialAngle: -2.2,
  },
  {
    id: 'frontend',
    code: 'FRN',
    stamp: '02-04',
    title: 'Frontend',
    items: ['React', 'Next.js', 'Three.js', 'Tailwind CSS'],
    shortCodes: ['UI', '3D'],
    accentSolid: 'rgba(246, 219, 68, 1)',
    accentSoft: 'rgba(246, 219, 68, 0.62)',
    initialAngle: 1.8,
  },
  {
    id: 'backend',
    code: 'BCK',
    stamp: '03-07',
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'FastAPI', 'Flask', 'PostgreSQL (Supabase)', 'MongoDB', 'SQLite'],
    shortCodes: ['API', 'DB'],
    accentSolid: 'rgba(68, 246, 118, 1)',
    accentSoft: 'rgba(68, 246, 118, 0.56)',
    initialAngle: -1.4,
  },
  {
    id: 'blockchain',
    code: 'BLK',
    stamp: '04-03',
    title: 'Blockchain',
    items: ['Solidity', 'Clarity', 'Ethers.js'],
    shortCodes: ['EVM', 'STX'],
    accentSolid: 'rgba(68, 240, 246, 1)',
    accentSoft: 'rgba(68, 240, 246, 0.56)',
    initialAngle: 2.4,
  },
  {
    id: 'tools',
    code: 'DEV',
    stamp: '05-02',
    title: 'Tools',
    items: ['Podman', 'GitHub Webhooks'],
    shortCodes: ['OPS', 'CI'],
    accentSolid: 'rgba(127, 68, 246, 1)',
    accentSoft: 'rgba(127, 68, 246, 0.54)',
    initialAngle: -1.9,
  },
];

// Experience & Achievements: [ADD]. Section automatically stays hidden while empty.
export const EXPERIENCES: ExperienceItem[] = [];

// Honest marquee strip items in the About jumbotron (strictly verified facts & target roles)
export const ABOUT_MARQUEE_ITEMS = [
  'B.TECH CSE (BLOCKCHAIN)',
  'SRM IST CHENNAI',
  'SWE / SDE / AI / BLOCKCHAIN',
  'REACT · NEXT.JS · THREE.JS',
  'FASTAPI · FLASK · NODE.JS',
  'SOLIDITY · CLARITY · ETHERS.JS',
  'PODMAN · GITHUB WEBHOOKS',
];
