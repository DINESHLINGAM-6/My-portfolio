export type ProjectCategory = 'All' | 'Web' | 'Blockchain' | 'AI' | 'DevOps';

export type ThemeId = 'cobalt' | 'gold' | 'violet' | 'midnight';

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  swatch: string;
  ring: string;
  hillA: string;
  hillB: string;
  hillC: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'cobalt',
    label: 'Blue',
    swatch: '#2B47FF',
    ring: '#00E5FF',
    hillA: '#1E8A4C',
    hillB: '#166E3B',
    hillC: '#0F172A',
  },
  {
    id: 'gold',
    label: 'Gold',
    swatch: '#FFB000',
    ring: '#FFE066',
    hillA: '#9C6200',
    hillB: '#6B4300',
    hillC: '#2B1B00',
  },
  {
    id: 'violet',
    label: 'Violet',
    swatch: '#7C3AED',
    ring: '#F0ABFC',
    hillA: '#4C1D95',
    hillB: '#2E1065',
    hillC: '#0F0724',
  },
  {
    id: 'midnight',
    label: 'Cyber',
    swatch: '#00E5FF',
    ring: '#A855F7',
    hillA: '#0E7490',
    hillB: '#164E63',
    hillC: '#050A18',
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
    "Final-year B.Tech CSE (Blockchain Technology) student at SRM Institute of Science and Technology, Chennai. I build full-stack web apps, smart contract prototypes, AI dashboards, and container workflows—and off the screen, I love playing chess and cricket.",
  degree: 'B.Tech CSE (Blockchain Technology)',
  university: 'SRM Institute of Science and Technology, Chennai',
  graduationYear: '2027',
  targetRoles: ['SWE', 'SDE', 'AI Developer', 'Blockchain Developer'],
  availability: 'OPEN TO INTERNSHIPS → FULL-TIME',
  aboutBio:
    "Final-year Computer Science student specializing in Blockchain Technology at SRM Institute of Science and Technology, Chennai. I ship end-to-end systems across React, Vite, FastAPI, Flask, Docker, Podman, Solidity, and Clarity. When I'm not coding, I love chasing sharp moves on the chessboard and big wickets on the cricket pitch.",
  githubUrl: 'https://github.com/DINESHLINGAM-6',
  linkedinUrl: 'https://www.linkedin.com/in/dineshlingam-m-u-500849295/',
  email: 'lingamdinesh6@gmail.com',
  resumePath: `${import.meta.env.BASE_URL}Dineshlingam-Resume.pdf`,
  resumeFileName: 'Dineshlingam-Resume.pdf',
  // Optional: set a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx') to send contact messages directly.
  contactFormEndpoint: '',
  // Custom adult 3D character render generated from Dineshlingam's photo
  avatarPath: `${import.meta.env.BASE_URL}avatar.jpg`,
};

export const PROJECT_FILTERS: ProjectCategory[] = ['All', 'Web', 'Blockchain', 'AI', 'DevOps'];

// Strictly ONLY these five projects, in this exact order — verified against GitHub repos.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'stablepay',
    order: 1,
    code: 'SPY',
    title: 'StablePay',
    summary:
      'UPI-to-stablecoin bridge prototype (India Blockchain Forum / Drunix Hackathon with Citi, CHL-7007) with QR payments, OCR/OTP KYC verification, real-time sockets, and Ethereum Sepolia settlement.',
    problem:
      'Bridging instant Indian UPI payment rails with Web3 stablecoin (USDT/USDC) liquidity typically faces slow settlement windows, high remittance friction, and complex wallet/KYC onboarding.',
    role: 'Team Contributor [CONFIRM SPECIFIC ROLE]',
    roleIsPlaceholder: true,
    categories: ['Blockchain', 'Web'],
    tech: ['React', 'TypeScript', 'Three.js', 'Node.js', 'Express', 'Supabase', 'Ethers.js', 'Hardhat', 'Socket.io'],
    repoUrl: 'https://github.com/madhan175/stable-pay',
    liveUrl: 'https://stable-pay-21.vercel.app',
    screenshotPath: `${import.meta.env.BASE_URL}screenshots/stablepay.png`,
    screenshotAlt: 'StablePay 2.0 interface preview showing UPI-to-stablecoin QR payment, KYC verification, and Sepolia swap flow',
    highlights: [
      'Built for India Blockchain Forum — Drunix Hackathon with Citi (CHL-7007)',
      'QR payment flows (html5-qrcode, react-qr-code) with INR-to-USDT conversion & P2P transfers',
      'Backend with Express, Supabase, Redis, Socket.io, Tesseract.js / Cloud Vision OCR & Twilio OTP KYC',
    ],
    tintRgba: 'rgba(130, 224, 245, 0.88)',
    badgeHex: '#44F0F6',
  },
  {
    id: 'food-trace',
    order: 2,
    code: 'FTR',
    title: 'Blockchain Food Trace',
    summary:
      'Decentralized farm-to-table food provenance platform on Stacks using Clarity smart contracts, Leather wallet integration, QR batch tools, and role-based dashboards.',
    problem:
      'Centralized food supply chain logs make it hard for farmers, distributors, retailers, consumers, and regulators to independently verify product origin and handoffs.',
    role: 'Smart Contract & Project Lead — Initialized the Clarity smart contract (supply-chain.clar), repo setup, and documentation (18 commits).',
    roleIsPlaceholder: false,
    categories: ['Blockchain', 'Web'],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Stacks', 'Clarity', 'Clarinet', 'Leather Wallet'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/Food_Supply-Chain',
    liveUrl: 'https://drive.google.com/file/d/1WzDrXYHwIPeKnvQz5kV8rw7hdpq3pIA7/view?usp=drivesdk',
    screenshotPath: `${import.meta.env.BASE_URL}screenshots/food-trace.png`,
    screenshotAlt: 'Blockchain Food Trace interface preview showing farm-to-table stages on Stacks',
    highlights: [
      'Clarity smart contract (supply-chain.clar) with Clarinet config & tests on Stacks',
      'Role-based tracking flows for Farmer, Processor, Distributor, Retailer, Consumer & Regulator',
      'QR code generation/scanning tools and Leather wallet connection',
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
      'Pulmonology health dashboard with medical report uploads, doctor visit tracking, timeline, air pollution alerts, and a separate Streamlit/Agno AI agent powered by Gemini API for PDF report analysis.',
    problem:
      'Respiratory and lung patients often juggle medical PDFs, doctor visit logs, health timelines, and ambient air pollution alerts across disconnected tools.',
    role: 'Project Lead, Auth & Frontend UI Developer — Designed plans, initialized FastAPI backend & shadcn/ui frontend, built authentication and dashboard UI (25 commits, top contributor).',
    roleIsPlaceholder: false,
    categories: ['AI', 'Web'],
    tech: ['React', 'TypeScript', 'Vite', 'shadcn/ui', 'FastAPI', 'MongoDB', 'Streamlit', 'Agno', 'Gemini API'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/Pulmo-track',
    liveUrl: '[URL]',
    liveIsPlaceholder: true,
    screenshotPath: `${import.meta.env.BASE_URL}screenshots/pulmo-track.png`,
    screenshotAlt: 'Pulmo-Track dashboard preview showing pollution alerts, reports, doctor visits, timeline, and Gemini AI agent',
    highlights: [
      'React/Vite/shadcn/ui dashboard with Reports, Doctor Visits, Timeline, Settings & Pollution Alerts',
      'FastAPI + MongoDB backend with JWT auth, report upload, visit & timeline routes',
      'Streamlit + Agno AI Agent (Report_Generator.py) integrating Gemini API, OpenWeatherMap & PyPDF2',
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
      'Automated Linux container lifecycle manager that listens to GitHub push webhooks, rebuilds and redeploys Podman containers, stores logs in SQLite, and serves a live monitoring dashboard.',
    problem:
      'Manually rebuilding and redeploying containers after every repository push slows development and lacks centralized deployment logs and status visibility.',
    role: 'Lead Full-Stack & DevOps Developer — Built container deployment, log/status fetching, Dockerfiles & DockerHub setup, and initialized the frontend UI (13 commits, top contributor).',
    roleIsPlaceholder: false,
    categories: ['DevOps', 'Web'],
    tech: ['Python', 'Flask', 'Podman', 'SQLite', 'Docker', 'JavaScript', 'GitHub Webhooks'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/AUTOPOD_INTELLIGENT_CONTAINER',
    screenshotPath: `${import.meta.env.BASE_URL}screenshots/autopod.png`,
    screenshotAlt: 'AutoPod dashboard preview showing GitHub webhook trigger, Podman container lifecycle manager, and SQLite logs',
    highlights: [
      'GitHub push webhook listener triggering automated Podman rebuild & redeploy cycles',
      'Container log/status fetching with SQLite persistence and Flask monitoring dashboard',
      'Containerized backend setup with Dockerfile, docker-compose, and DockerHub image push',
    ],
    tintRgba: 'rgba(195, 165, 250, 0.90)',
    badgeHex: '#9C6BFF',
  },
  {
    id: 'flower-hook',
    order: 5,
    code: 'TFH',
    title: 'The Flower Hook',
    summary:
      'Full e-commerce storefront for a handmade crochet flowers and accessories brand with product catalog, categories, search, favorites, cart, checkout, customer reviews, and EmailJS inquiries.',
    problem:
      'Independent handmade craft brands need a clean, mobile-ready storefront to browse collections, manage carts/inquiries, and track visitor analytics without heavy overhead.',
    role: 'Full-Stack Freelance Developer (Solo Owner) — Built shop layout, categories, items & pricing, reviews, brand story, EmailJS, and Google Analytics (38 commits).',
    roleIsPlaceholder: false,
    categories: ['Web'],
    tech: ['React', 'TypeScript', 'Vite', 'shadcn/ui', 'Tailwind CSS', 'EmailJS', 'Google Analytics'],
    repoUrl: 'https://github.com/DINESHLINGAM-6/crochet-craft',
    liveUrl: 'https://theflowerhook.com',
    screenshotPath: `${import.meta.env.BASE_URL}screenshots/flower-hook.png`,
    screenshotAlt: 'The Flower Hook storefront preview showcasing handmade crochet flowers, cart, and EmailJS checkout',
    highlights: [
      'Multi-page catalog with Categories, Search, Product Details, Favorites, Cart & Order Confirmation',
      'Direct customer inquiry & order email workflow powered by EmailJS',
      'Production storefront live at theflowerhook.com with Google Analytics tracking',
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
    stamp: '01-04',
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C'],
    shortCodes: ['TS', 'C/PY'],
    accentSolid: 'rgba(246, 68, 68, 1)',
    accentSoft: 'rgba(246, 68, 68, 0.56)',
    initialAngle: -2.2,
  },
  {
    id: 'frontend',
    code: 'FRN',
    stamp: '02-06',
    title: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Three.js', 'Tailwind CSS', 'shadcn/ui'],
    shortCodes: ['UI', '3D'],
    accentSolid: 'rgba(246, 219, 68, 1)',
    accentSoft: 'rgba(246, 219, 68, 0.62)',
    initialAngle: 1.8,
  },
  {
    id: 'backend',
    code: 'BCK',
    stamp: '03-08',
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'FastAPI', 'Flask', 'PostgreSQL (Supabase)', 'MongoDB', 'SQLite', 'Redis'],
    shortCodes: ['API', 'DB'],
    accentSolid: 'rgba(68, 246, 118, 1)',
    accentSoft: 'rgba(68, 246, 118, 0.56)',
    initialAngle: -1.4,
  },
  {
    id: 'blockchain',
    code: 'BLK',
    stamp: '04-05',
    title: 'Blockchain',
    items: ['Solidity', 'Clarity', 'Ethers.js', 'Stacks', 'Hardhat'],
    shortCodes: ['EVM', 'STX'],
    accentSolid: 'rgba(68, 240, 246, 1)',
    accentSoft: 'rgba(68, 240, 246, 0.56)',
    initialAngle: 2.4,
  },
  {
    id: 'tools',
    code: 'DEV',
    stamp: '05-04',
    title: 'Tools & DevOps',
    items: ['Docker', 'Podman', 'GitHub Webhooks', 'Git'],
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
