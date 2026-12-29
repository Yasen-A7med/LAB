export type ProjectTier = 'flagship' | 'lab';
export type StatusBeacon = 'LIVE' | 'AUTONOMOUS AI' | 'LAB TOOL' | 'ARCHIVE';
export type LoadoutFilter = 'all' | 'flagship' | 'lab' | 'ai-auto' | 'web-util';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  tag?: string;
}

export interface TimelineEntry {
  version: string;
  title: string;
  summary: string;
  status: 'retired' | 'live' | 'active';
}

export interface PortfolioProject {
  id: string;
  tier: ProjectTier;
  statusBadge: StatusBeacon;
  category: string;
  filterTags: Exclude<LoadoutFilter, 'all'>[];
  title: string;
  hook: string;
  originStory: string;
  engineeringChallenges: string[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  evolutionTimeline?: TimelineEntry[];
  roleNote: string;
  techStack: string[];
  externalUrl?: string;
  routeId?: string;
  ctaLabel: string;
  githubUrl?: string;
  accentColor: string;
  metaDomain?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'eventology',
    tier: 'flagship',
    statusBadge: 'LIVE',
    category: 'Event Platform',
    filterTags: ['flagship', 'ai-auto', 'web-util'],
    title: 'Eventology',
    hook: 'Full event operations platform with QR ticketing, door scanning, analytics, and automated certificates.',
    originStory:
      'Running youth summits and TEDx-style events on scattered Google Forms and spreadsheets always broke down at the entrance door. After building a small single-event prototype called Yashoo ES, I rebuilt the whole system from scratch as Eventology so organizers could handle registration, tickets, check-in, and certificates in one reliable place.',
    engineeringChallenges: [
      'Replaced slow 10-minute polling crons with event-driven Google Forms webhooks and instant ticket delivery.',
      'Built high-contrast QR ticket plaques shielded from mobile dark-mode color inversion, plus a 60fps Fast Mode camera scanner for rush-hour doors.',
      'Handled batch certificate generation and PDF email attachments in chunked queues to stay under serverless execution limits.',
      'Scoped role access strictly between Super Admin, assigned Organizers, and single-event clients with database Row Level Security.',
    ],
    architectureSummary:
      'Event-driven web ecosystem pairing Next.js API routes, PostgreSQL/Supabase with RLS, Cloudflare R2 media proxying, and real-time QR door verification.',
    architectureNodes: [
      { id: 'reg', label: 'Registration', sublabel: 'Forms / Webhook', tag: 'INPUT' },
      { id: 'db', label: 'Supabase DB', sublabel: 'RLS + Auth + Roles', tag: 'CORE' },
      { id: 'qr', label: 'QR Ticket Vault', sublabel: 'Email + Wallet PDF', tag: 'ISSUE' },
      { id: 'scan', label: 'Fast Scanner', sublabel: '60fps Door Check-in', tag: 'OPS' },
      { id: 'cert', label: 'Certificates', sublabel: 'R2 + Batch Dispatch', tag: 'OUTPUT' },
    ],
    evolutionTimeline: [
      {
        version: 'v1.0',
        title: 'Yashoo ES (Retired Prototype)',
        summary: 'First single-tenant experiment for guest lists, invites, and QR pass tests. Retired from the main grid after proving the workflow.',
        status: 'retired',
      },
      {
        version: 'v2.0',
        title: 'Eventology Production Platform',
        summary: 'Rebuilt from scratch with real role scoping, automated webhooks, live QR door scanning, analytics, and certificate dispatch.',
        status: 'live',
      },
      {
        version: 'v2.5',
        title: 'Multi-Tenant White-Label Layer',
        summary: 'Extended the backend to run custom branded portals like OIS Creativa Giza without duplicating core infrastructure.',
        status: 'active',
      },
    ],
    roleNote: 'Founder & Systems Architect — AI-orchestrated full-stack build and real-world event operations.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Cloudflare R2', 'QR / jsQR', 'SMTP Webhooks'],
    externalUrl: 'https://eventology.vercel.app',
    ctaLabel: 'Visit Eventology',
    accentColor: '#6cd68e',
    metaDomain: 'eventology.vercel.app',
  },
  {
    id: 'yashoo-reels',
    tier: 'flagship',
    statusBadge: 'AUTONOMOUS AI',
    category: 'Multi-Agent AI',
    filterTags: ['flagship', 'ai-auto'],
    title: 'Yashoo Reels',
    hook: 'Autonomous daily short-form video factory orchestrated end-to-end by communicating AI agents.',
    originStory:
      'I wanted to test how far autonomous AI systems could go in production if given real tools and constraints. Instead of making videos by hand, I built a pipeline where AI agents plan daily topics, write scripts, fix integration bugs, set up the actual social channels, wire the automation bridges, and even assemble the aggregated live hub at reels.yashoo.me.',
    engineeringChallenges: [
      'Engineered Yashoo Drive Bridge (Google Apps Script web app) using Drive v3 Resumable Uploads, secret-authenticated POST requests, and automatic duplicate cleanup to move rendered MP4s from GitHub Actions to Google Drive past storage quota limits.',
      'Coordinated multi-agent workflows across Gemini Omni, Google Flow, Jules, and GitHub Actions so rendering, audio timing, and Vision QA run with zero manual video editing.',
      'Replaced wasteful 30-minute polling loops with instant WhatsApp event alerts, cutting token burn and operational overhead.',
      'Structured episode state (EP0*, script.json, episodes_log.json) with strict idempotency checks and outfit/environment anti-repetition history.',
    ],
    architectureSummary:
      'Decoupled cloud factory: scheduled agent scripting writes episode configs to GitHub, Actions renders and checks quality, Yashoo Drive Bridge streams MP4s to Drive, and Muse handles daily 5:30 PM prep and 6:00 PM publishing.',
    architectureNodes: [
      { id: 'agents', label: 'AI Agents', sublabel: 'Gemini Omni · Flow · Jules', tag: 'SCRIPT' },
      { id: 'gha', label: 'GitHub Actions', sublabel: 'TTS · HyperFrames · QA', tag: 'RENDER' },
      { id: 'bridge', label: 'Drive Bridge', sublabel: 'Apps Script Resumable v3', tag: 'SYNC' },
      { id: 'muse', label: 'Muse Scheduler', sublabel: '5:30 PM Prep · 6 PM Post', tag: 'PUBLISH' },
      { id: 'live', label: '4 Live Channels', sublabel: 'YT · TikTok · FB · IG', tag: 'OUTPUT' },
    ],
    roleNote: 'AI Systems Architect — Designed the multi-agent topology, storage bridge, and event-driven cost optimizations.',
    techStack: ['GitHub Actions', 'Google Apps Script', 'Drive API v3', 'HyperFrames', 'Gemini TTS', 'WhatsApp Alerts'],
    externalUrl: 'https://reels.yashoo.me',
    ctaLabel: 'Explore Live Output (reels.yashoo.me)',
    accentColor: '#eaff82',
    metaDomain: 'reels.yashoo.me',
  },
  {
    id: 'ois-creativa-giza',
    tier: 'flagship',
    statusBadge: 'LIVE',
    category: 'Multi-Tenant Portal',
    filterTags: ['flagship', 'web-util'],
    title: 'OIS Creativa Giza',
    hook: 'Custom multi-tenant deployment on Eventology backend for Creativa Innovation Hub Giza hardware tracking.',
    originStory:
      'Creativa Innovation Hub in Giza needed a dedicated terminal to manage digital fabrication and hardware MVP operations with its own identity. Instead of maintaining a separate database and auth stack, I shipped it as a white-label multi-tenant deployment powered directly by Eventology’s backend.',
    engineeringChallenges: [
      'Isolated tenant branding, routes, and workflows while reusing Eventology’s core authentication, permissions, and database infrastructure.',
      'Designed dedicated command-terminal UI flows tailored to hardware prototyping and innovation-day operations.',
      'Kept attendee-facing pages custom-designed without duplicating or diverging internal management logic.',
    ],
    architectureSummary:
      'Shared multi-tenant architecture layering bespoke routes and Creativa Giza branding directly over Eventology’s core backend APIs and data layer.',
    architectureNodes: [
      { id: 'brand', label: 'Creativa UI', sublabel: 'Custom Routes & Identity', tag: 'TENANT' },
      { id: 'gw', label: 'Shared API Layer', sublabel: 'Eventology Core Routes', tag: 'BACKEND' },
      { id: 'auth', label: 'Scoped Access', sublabel: 'Role & Tenant Isolation', tag: 'AUTH' },
      { id: 'ops', label: 'Fab & MVP Ops', sublabel: 'Tracking & Check-in', tag: 'PORTAL' },
    ],
    roleNote: 'Systems & Frontend Architect — Multi-tenant customization built on top of Eventology.',
    techStack: ['Next.js', 'Multi-Tenant Core', 'Eventology Backend', 'Supabase', 'Custom Routing'],
    externalUrl: 'https://ois-creativa-giza.vercel.app',
    ctaLabel: 'Visit OIS Creativa Giza',
    accentColor: '#d65354',
    metaDomain: 'ois-creativa-giza.vercel.app',
  },
  {
    id: 'madrasati',
    tier: 'flagship',
    statusBadge: 'LIVE',
    category: 'Education Platform',
    filterTags: ['flagship', 'web-util'],
    title: 'Madrasati',
    hook: 'Production Egyptian K-12 platform built at the request of Dr. Mohamed Rabie for school sessions and lectures.',
    originStory:
      'Requested by Dr. Mohamed Rabie to turn public school tutoring into an organized, official in-school system. The platform lets students, parents, and school staff book school sessions, browse recorded lectures, follow structured Egyptian curricula, and handle attendance without cluttered software.',
    engineeringChallenges: [
      'Structured multi-school architecture covering 15 Egyptian public Arabic K-12 grades and Baccalaureate tracks without exposing confusing technical codes to families.',
      'Designed an Arabic-first RTL interface prioritizing large readable typography and touch targets usable by students, parents, and senior staff alike.',
      'Implemented hybrid direct Google OAuth, Gmail SMTP OTP verification, and rate-limited authentication backed by Upstash Redis and Turnstile.',
    ],
    architectureSummary:
      'Multi-tenant Arabic-first platform integrating Next.js App Router, Supabase Postgres, Redis rate limiting, Turnstile verification, and direct OAuth.',
    architectureNodes: [
      { id: 'portal', label: 'Arabic RTL UI', sublabel: 'Students · Parents · Staff', tag: 'CLIENT' },
      { id: 'auth', label: 'Auth & Security', sublabel: 'OAuth · OTP · Turnstile', tag: 'GUARD' },
      { id: 'redis', label: 'Upstash Redis', sublabel: 'Rate Limiting & Cache', tag: 'EDGE' },
      { id: 'db', label: 'Supabase Postgres', sublabel: 'Multi-Tenant K-12 Data', tag: 'CORE' },
    ],
    roleNote: 'Lead Developer & Architect — Requested by Dr. Mohamed Rabie for real school deployment.',
    techStack: ['Next.js', 'Supabase', 'Upstash Redis', 'Cloudflare Turnstile', 'Direct OAuth', 'Arabic RTL'],
    externalUrl: 'https://madrasaty-eg.vercel.app',
    ctaLabel: 'Visit Madrasati',
    accentColor: '#e8c65a',
    metaDomain: 'madrasaty-eg.vercel.app',
  },
  {
    id: 'pneumovibe',
    tier: 'flagship',
    statusBadge: 'LIVE',
    category: '3D Simulation',
    filterTags: ['flagship'],
    title: 'PneumoVibe',
    hook: 'Interactive 3D software simulation built to visualize and pitch an ISEF solar-panel cleaning drone concept.',
    originStory:
      'Slides alone make it hard for judges to picture how an autonomous desert solar-cleaning drone fleet maintains altitude, reacts to dust storms, and avoids glass contact. I built this interactive 3D browser simulation and FPV cockpit game to visualize and pitch the concept clearly.',
    engineeringChallenges: [
      'Rendered an interactive 3D desert solar array with real-time drone swarm paths, simulated storm conditions, and FPV cockpit controls in the browser.',
      'Kept frame pacing smooth across laptop and mobile browsers while layering live telemetry overlays and synthesized Web Audio feedback.',
      'Added virtual touch controls so reviewers can test flight viewpoints directly on a phone.',
    ],
    architectureSummary:
      'Client-side 3D simulation running procedural solar-array geometry, kinematic swarm control, cockpit HUD telemetry, and Web Audio synthesis.',
    architectureNodes: [
      { id: 'scene', label: '3D Solar Scene', sublabel: 'Three.js Procedural Array', tag: 'RENDER' },
      { id: 'sim', label: 'Fleet Simulation', sublabel: 'Swarm & Storm Physics', tag: 'MODEL' },
      { id: 'hud', label: 'FPV Cockpit HUD', sublabel: 'Joysticks & Telemetry', tag: 'CTRL' },
      { id: 'audio', label: 'Web Audio Synth', sublabel: 'Live Flight Feedback', tag: 'AUDIO' },
    ],
    roleNote: 'Software Simulation Builder — Interactive 3D software visualization/game created to pitch the ISEF concept (software demo, not hardware ownership).',
    techStack: ['Three.js', 'React', 'Web Audio API', 'Procedural 3D', 'Virtual Joysticks'],
    externalUrl: 'https://pneumovibe.vercel.app',
    githubUrl: 'https://github.com/Yasen-A7med/PneumoVibe',
    ctaLabel: 'Launch 3D Simulation',
    accentColor: '#78e0ff',
    metaDomain: 'pneumovibe.vercel.app',
  },
  {
    id: 'ca',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Automation',
    filterTags: ['lab', 'ai-auto'],
    title: 'CA — Certificate Automator',
    hook: 'Built after being asked to make 150 certificates manually; bulk-exports bilingual batches from Sheets.',
    originStory:
      'When I was asked to manually type and export 150 event certificates one by one, I refused to spend hours repeating copy-paste work. I built CA instead: load a template, link a Google Sheet or CSV, drag dynamic fields into place, and export the entire batch cleanly in one click.',
    engineeringChallenges: [
      'Chunked canvas rendering queues keep memory flat so batches of 1,000+ certificates finish without crashing the browser tab.',
      'Handled mixed Arabic (RTL cursive shaping) and English (LTR) fonts cleanly on HTML5 Canvas.',
      'Parsed Google Sheets CSV endpoints and Google Drive image links without asking organizers for API keys.',
    ],
    architectureSummary:
      'Browser-based studio mapping spreadsheet columns onto an HTML5 Canvas template, streaming rendered PNG/PDF outputs into a downloadable ZIP.',
    architectureNodes: [
      { id: 'tpl', label: 'Template', sublabel: 'Image / Sample Canvas', tag: 'INPUT' },
      { id: 'data', label: 'Sheets / CSV', sublabel: 'Recipient Rows', tag: 'DATA' },
      { id: 'canvas', label: 'RTL/LTR Canvas', sublabel: 'Drag & Style Layers', tag: 'STUDIO' },
      { id: 'zip', label: 'Chunked Export', sublabel: 'JSZip / Batch PDF', tag: 'OUTPUT' },
    ],
    roleNote: 'Solo Lab Build — Full client-side canvas engine and batch automation UI.',
    techStack: ['React', 'HTML5 Canvas', 'JSZip', 'Arabic RTL Fonts', 'Google Sheets CSV'],
    routeId: 'ca',
    githubUrl: 'https://github.com/Yasen-A7med/LAB',
    ctaLabel: 'Open Certificate Studio',
    accentColor: '#5fc98a',
  },
  {
    id: 'quiz',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Psychology Lab',
    filterTags: ['lab', 'web-util'],
    title: 'Personality Compass',
    hook: 'Interactive 25-scenario assessment promoted out of maintenance with shareable archetype results.',
    originStory:
      'Started as an interactive psychometric experiment to make personality reflection feel like a crisp game instead of a dull textbook form. Upgraded and promoted back into active Lab Tools with smoother keyboard flow and bilingual Arabic/English support.',
    engineeringChallenges: [
      'Structured scoring logic cleanly away from UI components so scenario copy and trait weights stay easy to audit and evolve.',
      'Built seamless RTL/LTR bilingual switching with persisted local progress and instant result sharing.',
    ],
    architectureSummary:
      'Decoupled client-side quiz state machine feeding a multi-dimensional scoring engine and shareable result view.',
    architectureNodes: [
      { id: 'q', label: '25 Scenarios', sublabel: 'Keyboard & Touch Flow', tag: 'INPUT' },
      { id: 'score', label: 'Scoring Engine', sublabel: 'Axis & Archetype Math', tag: 'LOGIC' },
      { id: 'card', label: 'Result Card', sublabel: 'EN / AR Shareable View', tag: 'OUTPUT' },
    ],
    roleNote: 'Creator & Frontend Engineer — Interactive assessment architecture and scoring system.',
    techStack: ['React', 'TypeScript', 'Framer Motion', 'Bilingual EN/AR', 'LocalStorage'],
    routeId: 'quiz',
    ctaLabel: 'Start Personality Compass',
    accentColor: '#d6b259',
  },
  {
    id: 'whatsapp',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Privacy Tool',
    filterTags: ['lab', 'web-util'],
    title: 'WhatsApp Viewer',
    hook: '100% local browser reader and analytics viewer for exported WhatsApp .zip and .txt chats.',
    originStory:
      'Exported WhatsApp archives are unreadable raw text files dumped next to hundreds of media clips, yet uploading personal chats to random websites is a privacy risk. I built a viewer that decompresses and renders everything strictly inside browser memory with zero server uploads.',
    engineeringChallenges: [
      'Wrote a multi-locale transcript parser supporting Arabic-Indic numerals, RTL/LTR control marks, Android/iOS date formats, and multilingual attachment tags.',
      'Managed Blob URL lifecycles cleanly on unmount to prevent memory leaks when viewing media-heavy archives.',
    ],
    architectureSummary:
      'Zero-backend decompression pipeline using JSZip in memory, regex transcript parsing, Blob media mapping, and client-side search/stats.',
    architectureNodes: [
      { id: 'zip', label: 'Local .zip/.txt', sublabel: 'Zero Server Upload', tag: 'PRIVATE' },
      { id: 'parse', label: 'Locale Parser', sublabel: 'AR / EN / iOS / Android', tag: 'ENGINE' },
      { id: 'ui', label: 'Chat & Media UI', sublabel: 'Opus Audio · Search', tag: 'VIEW' },
    ],
    roleNote: 'Solo Lab Build — Client-side parser, media lightbox, and privacy-first architecture.',
    techStack: ['React', 'JSZip', 'Web Audio', 'Multi-Locale Parser', '100% Local'],
    routeId: 'whatsapp',
    ctaLabel: 'Open WhatsApp Viewer',
    accentColor: '#6fd3c0',
  },
  {
    id: 'qr',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Smart Utility',
    filterTags: ['lab', 'web-util'],
    title: 'Dynamic QR',
    hook: 'Mutable destination QR codes with password/PIN-protected editing and live scan analytics.',
    originStory:
      'Printing posters only to realize a registration link changed wastes time and money. Dynamic QR issues a permanent short redirect link so the printed code stays valid while the target destination can be updated securely anytime.',
    engineeringChallenges: [
      'Combined serverless edge redirects (`api/r/[id].js`) with Supabase cloud persistence and local cache fallback.',
      'Logged scan device/browser breakdowns without blocking the visitor’s redirect latency.',
    ],
    architectureSummary:
      'Short-link redirect endpoint backed by Supabase `qr_codes` and `qr_scan_logs` tables, paired with SHA-256 password verification in the studio UI.',
    architectureNodes: [
      { id: 'studio', label: 'QR Studio', sublabel: 'Create · PIN Edit · Export', tag: 'UI' },
      { id: 'edge', label: '/r/:id Redirect', sublabel: 'Serverless Resolver', tag: 'API' },
      { id: 'db', label: 'Supabase Logs', sublabel: 'Targets & Scan Metrics', tag: 'DATA' },
    ],
    roleNote: 'Solo Lab Build — Full-stack redirect resolver, analytics UI, and Supabase keep-alive.',
    techStack: ['React', 'Vercel Functions', 'Supabase', 'Web Crypto SHA-256', 'QRCode'],
    routeId: 'qr',
    ctaLabel: 'Open Dynamic QR',
    accentColor: '#8fd694',
  },
  {
    id: 'apmail',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Email Client',
    filterTags: ['lab', 'web-util'],
    title: 'APmail',
    hook: 'Custom Gmail web client experiment powered solely by IMAP/SMTP and Google App Passwords.',
    originStory:
      'I built APmail to explore raw mail protocols without relying on full OAuth inbox suites or bloated webmail skins. It bridges a clean browser inbox directly to Gmail over IMAP/SMTP using a revocable 16-character App Password.',
    engineeringChallenges: [
      'Consolidated all mail endpoints into a single serverless catch-all router (`api/apmail.js`) to stay within Vercel Hobby function limits.',
      'Encrypted session credentials in transit with clean MIME parsing, folder mapping, and responsive mobile triage.',
    ],
    architectureSummary:
      'React mail client talking to a consolidated Node serverless IMAP/SMTP gateway with zero permanent password storage.',
    architectureNodes: [
      { id: 'ui', label: 'APmail Client', sublabel: 'Triage · Compose · Mobile', tag: 'UI' },
      { id: 'api', label: 'Unified API', sublabel: 'api/apmail.js Router', tag: 'GATEWAY' },
      { id: 'mail', label: 'Gmail Servers', sublabel: 'IMAP / SMTP + App Key', tag: 'PROTOCOL' },
    ],
    roleNote: 'Solo Lab Build — Protocol bridge, unified serverless API, and responsive mail UI.',
    techStack: ['React', 'Node.js', 'IMAP / SMTP', 'ImapFlow', 'Nodemailer'],
    routeId: 'apmail',
    ctaLabel: 'Open APmail',
    accentColor: '#7ba3d6',
  },
  {
    id: 'thanawya',
    tier: 'lab',
    statusBadge: 'ARCHIVE',
    category: 'Search Engine',
    filterTags: ['lab', 'web-util'],
    title: 'Thanawya Archive',
    hook: 'Multi-year cohort examination search archive starting from 2026 using zero-allocation Web Workers.',
    originStory:
      'National exam result portals frequently freeze under traffic spikes and lack flexible name search. I built an offline-first browser search engine that decompresses a compact dataset once inside a Web Worker and queries hundreds of thousands of student rows instantaneously.',
    engineeringChallenges: [
      'Refactored Levenshtein fuzzy search in the Web Worker to use reusable flat typed buffers (`prevRow`, `currRow`), eliminating garbage-collection spikes across 700,000+ records.',
      'Designed clean Arabic RTL cards, instant sub-filtering, and cohort architecture ready to expand beyond 2026.',
    ],
    architectureSummary:
      'Browser-side compressed dataset loaded into a dedicated Web Worker with flat-buffer fuzzy matching and paginated RTL rendering.',
    architectureNodes: [
      { id: 'gz', label: 'Compressed Data', sublabel: 'Gzipped Cohort Archive', tag: 'STORE' },
      { id: 'wk', label: 'Web Worker', sublabel: 'Flat-Buffer Fuzzy Search', tag: 'COMPUTE' },
      { id: 'ui', label: 'RTL Result Grid', sublabel: 'Instant Filter & Sort', tag: 'UI' },
    ],
    roleNote: 'Solo Lab Build — Web Worker memory optimization and Arabic search UI.',
    techStack: ['Web Workers', 'Typed Arrays', 'Gzip Streams', 'React', 'Arabic RTL'],
    routeId: 'thanawya',
    ctaLabel: 'Open Thanawya Archive',
    accentColor: '#6cc9e9',
  },
  {
    id: 'yd',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Systems Prototype',
    filterTags: ['lab', 'ai-auto'],
    title: 'YD — Local Python–Web Bridge',
    hook: 'Desktop Python daemon paired with a React browser interface for local stream inspection and batch queuing.',
    originStory:
      'Web apps cannot spawn native media tools directly due to browser sandboxing. YD is my engineering prototype exploring a lightweight local Python HTTP companion daemon (`yd_companion.py`) bridged cleanly to a browser dashboard with real-time queue polling.',
    engineeringChallenges: [
      'Built bidirectional localhost health checks so the UI adapts immediately between connected and waiting-for-daemon states.',
      'Structured asynchronous batch playlist processing and progress tracking without freezing the browser interface.',
    ],
    architectureSummary:
      'Two-process desktop architecture: a React control frontend communicating over localhost HTTP with a lightweight Python companion process.',
    architectureNodes: [
      { id: 'web', label: 'React Control UI', sublabel: 'Queue & Quality Picker', tag: 'WEB' },
      { id: 'ipc', label: 'Localhost Bridge', sublabel: 'JSON Health & Task API', tag: 'IPC' },
      { id: 'py', label: 'Python Daemon', sublabel: 'yd_companion.py Worker', tag: 'LOCAL' },
    ],
    roleNote: 'Systems Prototype — Exploring local daemon ↔ browser bridge communication.',
    techStack: ['Python', 'React', 'Localhost HTTP Bridge', 'Async Queuing', 'TypeScript'],
    routeId: 'yd',
    ctaLabel: 'Open YD Prototype',
    accentColor: '#e5484d',
  },
  {
    id: 'proxy',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Networking Study',
    filterTags: ['lab'],
    title: 'Proxy — XOR Reverse-Proxy Study',
    hook: 'Web networking experiment studying Service Worker request interception, Wisp transport, and XOR encoding.',
    originStory:
      'A hands-on networking study exploring how modern browser Service Workers intercept fetch requests, rewrite cross-origin headers via BareMux/Wisp transports, and serialize request targets using reversible XOR payload encoding.',
    engineeringChallenges: [
      'Isolated Service Worker lifecycle management and live transport diagnostics inside a dedicated hook with a singleton pub/sub logger.',
      'Handled dynamic single-page app path rewriting cleanly without patching global browser console methods.',
    ],
    architectureSummary:
      'Service Worker interception pipeline pairing XOR URL payload encoding with configurable BareMux/Epoxy transport endpoints and live diagnostics.',
    architectureNodes: [
      { id: 'ui', label: 'URL Input', sublabel: 'Target Serialization', tag: 'CLIENT' },
      { id: 'xor', label: 'XOR Codec', sublabel: 'Encoded Path Payload', tag: 'CODEC' },
      { id: 'sw', label: 'Service Worker', sublabel: 'UV Request Intercept', tag: 'SW' },
      { id: 'tx', label: 'BareMux / Wisp', sublabel: 'Transport Relay', tag: 'NET' },
    ],
    roleNote: 'Academic Networking Study — Service Worker interception and transport diagnostics.',
    techStack: ['Service Workers', 'BareMux / Wisp', 'XOR Encoding', 'TypeScript', 'Diagnostics'],
    routeId: 'proxy',
    ctaLabel: 'Open Networking Study',
    accentColor: '#d98cb6',
  },
];

export const LOADOUT_FILTERS: { id: LoadoutFilter; label: string }[] = [
  { id: 'all', label: 'All Loadout' },
  { id: 'flagship', label: 'Production & AI' },
  { id: 'lab', label: 'Lab Tools' },
  { id: 'ai-auto', label: 'AI & Automation' },
  { id: 'web-util', label: 'Web & Systems' },
];
