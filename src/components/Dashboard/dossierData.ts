export type ProjectTier = 'flagship' | 'lab';
export type StatusBeacon = 'LIVE' | 'AUTONOMOUS AI' | 'LAB TOOL' | 'ARCHIVE';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  tag?: string;
  detail: string;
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
    title: 'Eventology',
    hook: 'Event operations platform with QR ticketing, door scanning, analytics, and automated certificates.',
    originStory:
      'Youth summits and TEDx-style events run on scattered Google Forms and spreadsheets usually fall apart at the entrance door. I first built a single-event prototype called Yashoo ES. Later I rebuilt the whole system from scratch as Eventology so organizers can run registration, tickets, check-in, and certificates from one place.',
    engineeringChallenges: [
      'Replaced slow 10-minute polling crons with Google Forms webhooks and instant ticket delivery.',
      'Built high-contrast QR ticket cards that resist mobile dark-mode color inversion, plus a 60fps Fast Mode camera scanner for busy doors.',
      'Split batch certificate rendering and PDF emails into chunked queues to stay under serverless time limits.',
      'Enforced strict database Row Level Security across Super Admin, assigned Organizers, and single-event client roles.',
    ],
    architectureSummary:
      'Web system combining Next.js API routes, PostgreSQL on Supabase with RLS, Cloudflare R2 media storage, and live QR door verification.',
    architectureNodes: [
      {
        id: 'reg',
        label: 'Registration',
        sublabel: 'Forms / Webhook',
        tag: 'INPUT',
        detail: 'Event-driven Google Forms webhooks trigger attendee intake instantly, eliminating 10-minute polling delays.',
      },
      {
        id: 'db',
        label: 'Supabase DB',
        sublabel: 'RLS + Auth + Roles',
        tag: 'CORE',
        detail: 'PostgreSQL enforces strict Row Level Security across Super Admin, Organizers, and single-event client roles.',
      },
      {
        id: 'qr',
        label: 'QR Ticket Vault',
        sublabel: 'Email + Wallet PDF',
        tag: 'ISSUE',
        detail: 'Generates high-contrast QR ticket plaques shielded from mobile dark-mode inversion and dispatches via SMTP.',
      },
      {
        id: 'scan',
        label: 'Fast Scanner',
        sublabel: '60fps Door Check-in',
        tag: 'OPS',
        detail: 'Rush-hour camera scanner verifies tickets in real time with atomic check-in updates and live attendance counters.',
      },
      {
        id: 'cert',
        label: 'Certificates',
        sublabel: 'R2 + Batch Dispatch',
        tag: 'OUTPUT',
        detail: 'Chunked queues render personalized certificates, store assets on Cloudflare R2, and email PDF attachments safely.',
      },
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
    title: 'Yashoo Reels',
    hook: 'Automated daily short-form video pipeline built and run by communicating AI agents.',
    originStory:
      'I wanted to see how far autonomous AI agents can go on real daily work when given tools and clear limits. Instead of editing videos by hand, I built a pipeline where agents plan topics, write scripts, and fix integration bugs. They even set up the social channels, wired the automation bridges, and put together the live hub at reels.yashoo.me.',
    engineeringChallenges: [
      'Built Yashoo Drive Bridge (a Google Apps Script web app) using Drive v3 Resumable Uploads, secret-authenticated POST requests, and automatic duplicate cleanup. It moves rendered MP4s from GitHub Actions to Google Drive past storage quota limits.',
      'Linked multi-agent workflows across Gemini Omni, Google Flow, Jules, and GitHub Actions so rendering, audio timing, and Vision QA run with zero manual editing.',
      'Replaced wasteful 30-minute polling loops with instant WhatsApp event alerts to cut token spend.',
      'Tracked episode state (EP0*, script.json, episodes_log.json) with strict idempotency checks and outfit/environment history so visuals do not repeat.',
    ],
    architectureSummary:
      'Split cloud pipeline: agents write episode configs to GitHub, Actions renders and checks each video, Yashoo Drive Bridge streams MP4s to Drive, and Muse handles daily prep and posting.',
    architectureNodes: [
      {
        id: 'agents',
        label: 'Multi-Agent Brain',
        sublabel: 'Gemini Omni · Flow · Jules',
        tag: 'SCRIPT',
        detail: 'Agents coordinate across tasks, write script.json configs, debug their own errors, and set up the live social channels plus reels.yashoo.me.',
      },
      {
        id: 'gha',
        label: 'GitHub Actions',
        sublabel: 'TTS · HyperFrames · QA',
        tag: 'RENDER',
        detail: 'Cloud workflows synthesize voice audio, align captions, render 1080×1920 vertical MP4s, and run automated quality gates.',
      },
      {
        id: 'bridge',
        label: 'Drive Bridge',
        sublabel: 'Apps Script Resumable v3',
        tag: 'SYNC',
        detail: 'Secret-authenticated Apps Script POST web app streams MP4s via Drive v3 Resumable Uploads with automatic deduplication.',
      },
      {
        id: 'muse',
        label: 'Muse Scheduler',
        sublabel: 'Daily Prep & Event Alerts',
        tag: 'PUBLISH',
        detail: 'Automates daily cross-platform publishing while instant WhatsApp event notifications replace wasteful 30-minute polling loops.',
      },
      {
        id: 'live',
        label: '4 Live Channels',
        sublabel: 'YT · TikTok · FB · IG',
        tag: 'OUTPUT',
        detail: 'Distributes finished shorts cleanly across YouTube Shorts, TikTok, Facebook Reels, and Instagram.',
      },
    ],
    roleNote: 'AI Systems Architect — Designed the multi-agent topology, storage bridge, and event-driven cost optimizations.',
    techStack: ['GitHub Actions', 'Google Apps Script', 'Drive API v3', 'HyperFrames', 'Gemini TTS', 'WhatsApp Alerts'],
    externalUrl: 'https://reels.yashoo.me',
    ctaLabel: 'Explore Live Output',
    accentColor: '#eaff82',
    metaDomain: 'reels.yashoo.me',
  },
  {
    id: 'ois-creativa-giza',
    tier: 'flagship',
    statusBadge: 'LIVE',
    category: 'Multi-Tenant Portal',
    title: 'OIS Creativa Giza',
    hook: 'Custom multi-tenant deployment on the Eventology backend for Creativa Innovation Hub Giza hardware tracking.',
    originStory:
      'Creativa Innovation Hub in Giza needed its own portal to track digital fabrication and hardware MVP work. Rather than running a separate database and auth stack, I launched it as a white-label tenant powered directly by the Eventology backend.',
    engineeringChallenges: [
      'Separated tenant branding, routes, and workflows while reusing Eventology core auth, permissions, and database tables.',
      'Built custom portal screens for hardware prototyping and innovation-day operations.',
      'Kept attendee-facing pages custom without duplicating or splitting internal management logic.',
    ],
    architectureSummary:
      'Custom routes and Creativa Giza branding running over Eventology APIs.',
    architectureNodes: [
      {
        id: 'brand',
        label: 'Creativa UI',
        sublabel: 'Custom Routes & Identity',
        tag: 'TENANT',
        detail: 'Bespoke visual theme and hub-specific route flows tailored to Creativa Innovation Hub Giza.',
      },
      {
        id: 'gw',
        label: 'Shared API Layer',
        sublabel: 'Eventology Core Routes',
        tag: 'BACKEND',
        detail: 'Reuses Eventology API endpoints directly so fixes and upgrades roll out without duplicating server code.',
      },
      {
        id: 'auth',
        label: 'Scoped Access',
        sublabel: 'Role & Tenant Isolation',
        tag: 'AUTH',
        detail: 'Enforces tenant-scoped visibility and role gates across organizers and fabrication leads.',
      },
      {
        id: 'ops',
        label: 'Fab & MVP Ops',
        sublabel: 'Tracking & Check-in',
        tag: 'PORTAL',
        detail: 'Dedicated portal tracking hardware prototypes, lab sessions, and live event check-ins.',
      },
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
    title: 'Madrasati',
    hook: 'Production Egyptian K-12 platform built at the request of Dr. Mohamed Rabie for school sessions and lectures.',
    originStory:
      'Dr. Mohamed Rabie asked for a way to turn public school tutoring into an organized in-school system. Madrasati lets students, parents, and staff book sessions, watch recorded lectures, follow Egyptian curricula, and track attendance in one place.',
    engineeringChallenges: [
      'Structured multi-school data across 15 Egyptian public Arabic K-12 grades and Baccalaureate tracks without showing technical codes to families.',
      'Built an Arabic-first RTL interface with large readable text and clear touch targets for students, parents, and older staff.',
      'Added Google OAuth, Gmail OTP, Redis rate limits, and Turnstile.',
    ],
    architectureSummary:
      'Multi-tenant Arabic-first app running Next.js App Router, Supabase Postgres, Redis rate limiting, Turnstile checks, and direct OAuth.',
    architectureNodes: [
      {
        id: 'portal',
        label: 'Arabic RTL UI',
        sublabel: 'Students · Parents · Staff',
        tag: 'CLIENT',
        detail: 'Large-type Arabic-first interface optimized for phone ergonomics across 15 Egyptian K-12 grades and Baccalaureate tracks.',
      },
      {
        id: 'auth',
        label: 'Auth & Security',
        sublabel: 'OAuth · OTP · Turnstile',
        tag: 'GUARD',
        detail: 'Combines direct Google OAuth with Gmail SMTP OTP codes and Cloudflare Turnstile bot protection.',
      },
      {
        id: 'redis',
        label: 'Upstash Redis',
        sublabel: 'Rate Limiting & Cache',
        tag: 'EDGE',
        detail: 'Edge-fast rate limiting protects login, OTP dispatch, and session booking endpoints from abuse.',
      },
      {
        id: 'db',
        label: 'Supabase Postgres',
        sublabel: 'Multi-Tenant K-12 Data',
        tag: 'CORE',
        detail: 'Stores schools, curricula, recorded lecture catalogs, bookings, and attendance records with strict scoping.',
      },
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
    title: 'PneumoVibe',
    hook: 'Interactive 3D software simulation built to visualize and pitch an ISEF solar-panel cleaning drone concept.',
    originStory:
      'Slides make it hard for judges to picture how an autonomous desert solar-cleaning drone fleet holds altitude, handles dust storms, and avoids touching glass. I built this 3D browser simulation and FPV cockpit game to show the concept live.',
    engineeringChallenges: [
      'Rendered a 3D desert solar array with live drone swarm paths, storm conditions, and FPV cockpit controls in the browser.',
      'Kept frame rates steady across laptop and phone browsers while running live telemetry overlays and synthesized Web Audio feedback.',
      'Added virtual touch controls so reviewers can test flight angles directly on a phone.',
    ],
    architectureSummary:
      'Browser-side 3D simulation with procedural solar-array geometry, kinematic swarm paths, cockpit HUD telemetry, and Web Audio synthesis.',
    architectureNodes: [
      {
        id: 'scene',
        label: '3D Solar Scene',
        sublabel: 'Three.js Procedural Array',
        tag: 'RENDER',
        detail: 'Generates the desert terrain and solar panel grid procedurally in Three.js for lightweight, fast loading.',
      },
      {
        id: 'sim',
        label: 'Fleet Simulation',
        sublabel: 'Swarm & Storm Physics',
        tag: 'MODEL',
        detail: 'Drives autonomous flight paths, hover clearances, and dynamic dust-storm scenarios in real time.',
      },
      {
        id: 'hud',
        label: 'FPV Cockpit HUD',
        sublabel: 'Joysticks & Telemetry',
        tag: 'CTRL',
        detail: 'Provides live telemetry readouts, camera mode switching, and mobile virtual touch joysticks.',
      },
      {
        id: 'audio',
        label: 'Web Audio Synth',
        sublabel: 'Live Flight Feedback',
        tag: 'AUDIO',
        detail: 'Synthesizes responsive rotor hum and UI cues directly in the browser without external audio packs.',
      },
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
    title: 'CA — Certificate Automator',
    hook: 'Bulk-exports bilingual certificates from Sheets in one click.',
    originStory:
      'Someone asked me to type and export 150 event certificates one by one. I did not want to spend hours copying and pasting names, so I built CA instead. Load a template, link a Google Sheet or CSV, drag dynamic fields into place, and export the whole batch in one click.',
    engineeringChallenges: [
      'Chunked canvas rendering queues keep memory flat so batches of 1,000+ certificates finish without crashing the tab.',
      'Handled mixed Arabic (RTL cursive shaping) and English (LTR) fonts cleanly on HTML5 Canvas.',
      'Parsed Google Sheets CSV endpoints and Google Drive image links without asking organizers for API keys.',
    ],
    architectureSummary:
      'Browser studio that maps spreadsheet columns onto an HTML5 Canvas template and packs rendered PNG or PDF outputs into a ZIP download.',
    architectureNodes: [
      {
        id: 'tpl',
        label: 'Template',
        sublabel: 'Image / Sample Canvas',
        tag: 'INPUT',
        detail: 'Accepts uploaded certificate designs or Drive links directly inside the browser workspace.',
      },
      {
        id: 'data',
        label: 'Sheets / CSV',
        sublabel: 'Recipient Rows',
        tag: 'DATA',
        detail: 'Parses public Google Sheets CSV exports and local spreadsheets with zero backend API keys.',
      },
      {
        id: 'canvas',
        label: 'RTL/LTR Canvas',
        sublabel: 'Drag & Style Layers',
        tag: 'STUDIO',
        detail: 'Interactive coordinate editor supporting proper Arabic RTL shaping alongside English LTR typography.',
      },
      {
        id: 'zip',
        label: 'Chunked Export',
        sublabel: 'JSZip / Batch PDF',
        tag: 'OUTPUT',
        detail: 'Renders certificates in throttled chunks into a single compressed ZIP archive.',
      },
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
    title: 'Personality Compass',
    hook: 'Interactive 25-scenario assessment promoted out of maintenance with shareable archetype results.',
    originStory:
      'This started as a small psychometric experiment to make personality reflection feel more like a quick game than a dry form. I later upgraded it and brought it back into active Lab Tools with faster keyboard flow and Arabic/English support.',
    engineeringChallenges: [
      'Kept scoring math separate from UI components so scenario copy and trait weights stay easy to inspect and update.',
      'Added clean RTL/LTR bilingual switching with saved local progress and instant result sharing.',
    ],
    architectureSummary:
      'Client-side quiz state machine connected to a separate scoring module and shareable result card.',
    architectureNodes: [
      {
        id: 'q',
        label: '25 Scenarios',
        sublabel: 'Keyboard & Touch Flow',
        tag: 'INPUT',
        detail: 'Fluid card progression with keyboard shortcuts and saved state across refreshes.',
      },
      {
        id: 'score',
        label: 'Scoring Engine',
        sublabel: 'Axis & Archetype Math',
        tag: 'LOGIC',
        detail: 'Pure TypeScript scoring module decoupled from view components for easy calibration.',
      },
      {
        id: 'card',
        label: 'Result Card',
        sublabel: 'EN / AR Shareable View',
        tag: 'OUTPUT',
        detail: 'Generates crisp bilingual archetype summaries with instant sharing.',
      },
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
    title: 'WhatsApp Viewer',
    hook: '100% local browser reader and stats viewer for exported WhatsApp .zip and .txt chats.',
    originStory:
      'Exported WhatsApp archives are messy raw text files next to hundreds of media clips, and uploading personal chats to random sites is a privacy risk. I built a reader that unzips and displays everything inside browser memory with zero server uploads.',
    engineeringChallenges: [
      'Wrote a multi-locale transcript parser for Arabic-Indic digits, RTL/LTR control marks, Android and iOS date formats, and multilingual attachment tags.',
      'Cleaned up Blob URLs on unmount to avoid memory leaks when opening media-heavy archives.',
    ],
    architectureSummary:
      'Zero-backend decompression pipeline using JSZip in memory, regex transcript parsing, Blob media mapping, and local search and stats.',
    architectureNodes: [
      {
        id: 'zip',
        label: 'Local .zip/.txt',
        sublabel: 'Zero Server Upload',
        tag: 'PRIVATE',
        detail: 'Files are decompressed strictly in browser RAM using JSZip — nothing ever touches a server.',
      },
      {
        id: 'parse',
        label: 'Locale Parser',
        sublabel: 'AR / EN / iOS / Android',
        tag: 'ENGINE',
        detail: 'Normalizes Arabic-Indic digits, Unicode direction marks, and Android/iOS export formats.',
      },
      {
        id: 'ui',
        label: 'Chat & Media UI',
        sublabel: 'Opus Audio · Search',
        tag: 'VIEW',
        detail: 'Replays voice notes, photos, and full-text highlighted search with managed Blob URL cleanup.',
      },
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
    title: 'Dynamic QR',
    hook: 'Editable destination QR codes with PIN-protected updates and live scan stats.',
    originStory:
      'Printing posters and then finding out the registration link changed wastes time and money. Dynamic QR gives you one permanent short link so the printed code keeps working while you update the target URL anytime.',
    engineeringChallenges: [
      'Combined serverless edge redirects (api/r/[id].js) with Supabase storage and a local cache fallback.',
      'Logged device and browser scan breakdowns without slowing down the visitor redirect.',
    ],
    architectureSummary:
      'Short-link redirect endpoint backed by Supabase qr_codes and qr_scan_logs tables, plus SHA-256 PIN verification in the studio UI.',
    architectureNodes: [
      {
        id: 'studio',
        label: 'QR Studio',
        sublabel: 'Create · PIN Edit · Export',
        tag: 'UI',
        detail: 'Creates short redirect codes with SHA-256 hashed edit PINs and downloadable QR images.',
      },
      {
        id: 'edge',
        label: '/r/:id Redirect',
        sublabel: 'Serverless Resolver',
        tag: 'API',
        detail: 'Fast Vercel serverless resolver looks up the live target URL and forwards visitors instantly.',
      },
      {
        id: 'db',
        label: 'Supabase Logs',
        sublabel: 'Targets & Scan Metrics',
        tag: 'DATA',
        detail: 'Stores mutable redirect targets alongside non-blocking scan device and timestamp metrics.',
      },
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
    title: 'APmail',
    hook: 'Custom Gmail web client experiment running on IMAP/SMTP and Google App Passwords.',
    originStory:
      'I built APmail to learn raw mail protocols without full OAuth suites or heavy webmail clients. It connects a simple browser inbox straight to Gmail over IMAP and SMTP using a revocable 16-character App Password.',
    engineeringChallenges: [
      'Merged all mail endpoints into one serverless catch-all router (api/apmail.js) to stay within Vercel Hobby function limits.',
      'Protected session credentials in transit alongside MIME parsing, folder mapping, and mobile triage.',
    ],
    architectureSummary:
      'React mail client talking to a single Node serverless IMAP/SMTP gateway with zero permanent password storage.',
    architectureNodes: [
      {
        id: 'ui',
        label: 'APmail Client',
        sublabel: 'Triage · Compose · Mobile',
        tag: 'UI',
        detail: 'Responsive inbox interface supporting folders, message previews, replies, and mobile triage.',
      },
      {
        id: 'api',
        label: 'Unified API',
        sublabel: 'api/apmail.js Router',
        tag: 'GATEWAY',
        detail: 'Single consolidated serverless router handles IMAP/SMTP actions inside Hobby function quotas.',
      },
      {
        id: 'mail',
        label: 'Gmail Servers',
        sublabel: 'IMAP / SMTP + App Key',
        tag: 'PROTOCOL',
        detail: 'Connects directly using a revocable 16-character App Password with zero permanent storage.',
      },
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
    title: 'Thanawya Archive',
    hook: 'Multi-year exam search archive starting from 2026 using zero-allocation Web Workers.',
    originStory:
      'National exam result portals often freeze under heavy traffic and lack flexible name search. I built an offline-first browser search engine that unpacks a compact file once inside a Web Worker. Then it searches locally with zero server calls.',
    engineeringChallenges: [
      'Refactored Levenshtein fuzzy search in the Web Worker to reuse flat typed buffers (prevRow, currRow), cutting garbage-collection spikes across 700,000+ rows.',
      'Built clean Arabic RTL cards, fast sub-filtering, and a structure ready to add cohorts past 2026.',
    ],
    architectureSummary:
      'Compressed dataset loaded into a Web Worker with flat-buffer fuzzy matching and paginated RTL rendering.',
    architectureNodes: [
      {
        id: 'gz',
        label: 'Compressed Data',
        sublabel: 'Gzipped Cohort Archive',
        tag: 'STORE',
        detail: 'Compact gzipped archive streams into browser memory once per session with zero server lookups.',
      },
      {
        id: 'wk',
        label: 'Web Worker',
        sublabel: 'Flat-Buffer Fuzzy Search',
        tag: 'COMPUTE',
        detail: 'Zero-allocation typed-array Levenshtein search scans 700,000+ rows without blocking the UI thread.',
      },
      {
        id: 'ui',
        label: 'RTL Result Grid',
        sublabel: 'Instant Filter & Sort',
        tag: 'UI',
        detail: 'Paginated Arabic RTL cards deliver instant filtering, sorting, and seat-number lookups.',
      },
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
    title: 'YD — Local Python–Web Bridge',
    hook: 'Architecture prototype showing loopback HTTP communication between a React UI and a local Python daemon.',
    originStory:
      'Web apps run inside a browser sandbox and cannot talk straight to native OS tools. YD shows the two-process desktop bridge pattern: a React UI talking to a local loopback daemon (127.0.0.1) through JSON health checks, CORS preflight contracts, and task-status polling.',
    engineeringChallenges: [
      'Built bidirectional localhost health checks that tell connected daemons apart from expected offline browser states.',
      'Documented the CORS preflight and loopback-only binding contract without hosting executable scripts on the web domain.',
    ],
    architectureSummary:
      'Two-process prototype: a browser protocol inspector paired with a read-only Python stdlib loopback reference snippet.',
    architectureNodes: [
      {
        id: 'web',
        label: 'React Control UI',
        sublabel: 'Health & Protocol View',
        tag: 'WEB',
        detail: 'Browser dashboard tests loopback reachability and visualizes task contract payloads.',
      },
      {
        id: 'ipc',
        label: 'Loopback HTTP',
        sublabel: '127.0.0.1 JSON API',
        tag: 'IPC',
        detail: 'Explicit CORS allowlisting and GET/POST JSON contracts connect web UI to local processes.',
      },
      {
        id: 'py',
        label: 'Daemon Pattern',
        sublabel: 'Stdlib Reference Snippet',
        tag: 'LOCAL',
        detail: 'Minimal read-only Python http.server reference illustrating localhost health responses.',
      },
    ],
    roleNote: 'Systems Architecture Prototype — Safe browser-to-localhost HTTP bridge study (no hosted scripts).',
    techStack: ['Python', 'React', 'Loopback HTTP', 'CORS Contracts', 'TypeScript'],
    routeId: 'yd',
    ctaLabel: 'Open YD Prototype',
    accentColor: '#e5484d',
  },
  {
    id: 'proxy',
    tier: 'lab',
    statusBadge: 'LAB TOOL',
    category: 'Networking Study',
    title: 'Proxy — XOR Reverse-Proxy Lab',
    hook: 'Client-side networking study visualizing byte-level XOR encoding and reverse-proxy request routing.',
    originStory:
      'A local academic study showing how strings serialize with single-byte XOR masks and how reverse proxies check paths, apply policies, and normalize HTTP headers. All old live proxy bundles were removed, so this page runs strictly in the browser as a visual lab.',
    engineeringChallenges: [
      'Built a live byte-level XOR codec with round-trip checks and hex/binary table inspection in the browser.',
      'Mapped the 4-stage reverse-proxy request lifecycle interactively without making external proxied calls.',
    ],
    architectureSummary:
      'Client-side learning lab combining an interactive XOR Payload Inspector with a clickable Reverse-Proxy Request Lifecycle diagram.',
    architectureNodes: [
      {
        id: 'ui',
        label: 'Plaintext Input',
        sublabel: 'Sample URL String',
        tag: 'CLIENT',
        detail: 'Accepts safe sample URLs locally to demonstrate UTF-8 byte serialization.',
      },
      {
        id: 'xor',
        label: 'XOR Codec',
        sublabel: 'Hex / Binary Inspector',
        tag: 'CODEC',
        detail: 'Applies an adjustable single-byte XOR mask and shows the first 16 bytes in hex and binary.',
      },
      {
        id: 'sw',
        label: 'Edge / SW Router',
        sublabel: 'Path Policy Concept',
        tag: 'ROUTE',
        detail: 'Explains how reverse proxies inspect request paths and apply allowlists and cache keys.',
      },
      {
        id: 'tx',
        label: 'Response Headers',
        sublabel: 'CSP · CORS · Cache',
        tag: 'ORIGIN',
        detail: 'Breaks down standard HTTP response header normalization before returning to the browser.',
      },
    ],
    roleNote: 'Academic Networking Lab — 100% client-side encoding visualizer (zero live proxying).',
    techStack: ['TypeScript', 'XOR Codec', 'HTTP Headers', 'TextEncoder API', 'Education Lab'],
    routeId: 'proxy',
    ctaLabel: 'Open Networking Study',
    accentColor: '#d98cb6',
  },
];
