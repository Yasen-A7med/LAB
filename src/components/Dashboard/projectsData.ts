export interface ReadyProjectItem {
  id: string;
  title: string;
  suite: string;
  desc: string;
  url: string;
  accentColor: string;
}

export interface LabProjectItem {
  id: string;
  anchorId: string;
  title: string;
  shortTitle: string;
  suite: string;
  desc: string;
  accentColor: string;
  statusNote?: string;
}

export const READY_PROJECTS: ReadyProjectItem[] = [
  {
    id: 'madrasati',
    title: 'Madrasati — Egyptian K-12 Public Education Platform',
    suite: 'Education Platform',
    desc: 'Official school session booking, interactive recorded lectures, and structured curricula across Primary, Preparatory, Secondary, and Baccalaureate.',
    url: 'https://madrasaty-eg.vercel.app',
    accentColor: '#e8c65a',
  },
  {
    id: 'ois-creativa-giza',
    title: 'OIS Creativa Giza — Digital Fabrication & Hardware MVP',
    suite: 'Mission Control Terminal',
    desc: 'Unified hardware prototyping and digital fabrication command terminal for Creativa Innovation Hub in Giza.',
    url: 'https://ois-creativa-giza.vercel.app',
    accentColor: '#d65354',
  },
  {
    id: 'eventology',
    title: 'Eventology — 360° Event Management & Smart Ticketing',
    suite: 'Event Ecosystem',
    desc: 'Full-service event ecosystem with live QR door check-in, real-time attendee analytics, and automated certificate issuance.',
    url: 'https://eventology.vercel.app',
    accentColor: '#6cd68e',
  },
  {
    id: 'pneumovibe',
    title: 'PneumoVibe — 3D Solar-Cleaning Drone Fleet & FPV Simulator',
    suite: '3D Game & Simulator',
    desc: 'Interactive 3D autonomous desert solar-cleaning drone fleet simulator and first-person-view flight cockpit built for ISEF 2026.',
    url: 'https://pneumovibe.vercel.app',
    accentColor: '#eaff82',
  },
];

export const LAB_EXPERIMENTS: LabProjectItem[] = [
  {
    id: 'apmail',
    anchorId: 'exp-apmail',
    title: 'APmail — Instant Gmail & IMAP/SMTP Client',
    shortTitle: 'APmail',
    suite: 'Email Suite',
    desc: 'High-speed mail triage powered by Google App Passwords with fast IMAP/SMTP sync and auto-saving drafts.',
    accentColor: '#7ba3d6',
  },
  {
    id: 'ca',
    anchorId: 'exp-ca',
    title: 'CA — Mass Certificate Automator',
    shortTitle: 'CA',
    suite: 'Automation Suite',
    desc: 'Connect Google Sheets and Drive photos to bulk-export 1,000+ Arabic and English certificates in seconds.',
    accentColor: '#5fc98a',
  },
  {
    id: 'whatsapp',
    anchorId: 'exp-whatsapp',
    title: 'WhatsApp Viewer — Private ZIP Archive Reader',
    shortTitle: 'WhatsApp Viewer',
    suite: 'Chat Suite',
    desc: 'Client-side conversation UI for exported WhatsApp ZIP archives with Opus voice notes, stickers, search, and media gallery.',
    accentColor: '#6fd3c0',
  },
  {
    id: 'yd',
    anchorId: 'exp-yd',
    title: 'YD — YouTube Video & Playlist Downloader',
    shortTitle: 'YD',
    suite: 'Media Tools',
    desc: 'Desktop YouTube video and full playlist extractor with custom quality selection (1080p–480p, MP3) and batch queuing.',
    accentColor: '#e5484d',
  },
  {
    id: 'qr',
    anchorId: 'exp-qr',
    title: 'Dynamic QR — Smart Dynamic QR Code Studio',
    shortTitle: 'Dynamic QR',
    suite: 'Smart Tools',
    desc: 'Create fixed redirect QR codes with password-protected destination updates and live scan analytics.',
    accentColor: '#8fd694',
  },
  {
    id: 'proxy',
    anchorId: 'exp-proxy',
    title: 'Proxy — High-Speed Web Emulator & Obfuscation',
    shortTitle: 'Proxy',
    suite: 'Network Proxy',
    desc: 'Fast web emulator with XOR obfuscation to browse web resources freely without CORS or network restrictions.',
    accentColor: '#d98cb6',
  },
];

export const MAINTENANCE_PROJECTS: LabProjectItem[] = [
  {
    id: 'yashoo-es',
    anchorId: 'maint-es',
    title: 'Yashoo ES — Event Suite & Ticket Verification',
    shortTitle: 'Yashoo ES',
    suite: 'Under Maintenance',
    statusNote: 'Updating',
    desc: 'Digital guest invitations, QR ticket verification, and automated certificate issuance. Currently undergoing maintenance upgrades.',
    accentColor: '#c792ea',
  },
  {
    id: 'thanawya',
    anchorId: 'maint-thanawya',
    title: 'Thanawya 2026 — High-Performance Examination Search',
    shortTitle: 'Thanawya 2026',
    suite: 'Updating',
    statusNote: 'Paused',
    desc: 'Zero-allocation Arabic search engine for Thanawya Amma 2026 examination results by student name or seat number.',
    accentColor: '#6cc9e9',
  },
  {
    id: 'quiz',
    anchorId: 'maint-quiz',
    title: 'Personality Compass — Projective Psychometric Quiz',
    shortTitle: 'Personality Compass',
    suite: 'Stopped · Updating',
    statusNote: 'Revision',
    desc: 'Deep projective personality assessment across 25 interactive scenarios with archetypes, emotional charisma score, and shareable results.',
    accentColor: '#d6b259',
  },
];
