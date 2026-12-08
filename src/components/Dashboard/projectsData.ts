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
    title: 'Madrasati',
    suite: 'Education',
    desc: 'Egyptian K-12 platform for school sessions, lectures, and curricula.',
    url: 'https://madrasaty-eg.vercel.app',
    accentColor: '#e8c65a',
  },
  {
    id: 'ois-creativa-giza',
    title: 'OIS Creativa Giza',
    suite: 'Hardware Lab',
    desc: 'Digital fabrication & MVP terminal for Creativa Hub Giza.',
    url: 'https://ois-creativa-giza.vercel.app',
    accentColor: '#d65354',
  },
  {
    id: 'eventology',
    title: 'Eventology',
    suite: 'Events',
    desc: '360° event management, smart QR ticketing, and live analytics.',
    url: 'https://eventology.vercel.app',
    accentColor: '#6cd68e',
  },
  {
    id: 'pneumovibe',
    title: 'PneumoVibe',
    suite: '3D Simulator',
    desc: 'Autonomous solar-cleaning drone fleet & FPV cockpit game.',
    url: 'https://pneumovibe.vercel.app',
    accentColor: '#eaff82',
  },
];

export const LAB_EXPERIMENTS: LabProjectItem[] = [
  {
    id: 'apmail',
    anchorId: 'exp-apmail',
    title: 'APmail',
    shortTitle: 'APmail',
    suite: 'Email',
    desc: 'Instant Gmail client via Google App Passwords & IMAP/SMTP.',
    accentColor: '#7ba3d6',
  },
  {
    id: 'ca',
    anchorId: 'exp-ca',
    title: 'CA',
    shortTitle: 'CA',
    suite: 'Automation',
    desc: 'Bulk-export 1,000+ Arabic & English certificates from Sheets.',
    accentColor: '#5fc98a',
  },
  {
    id: 'whatsapp',
    anchorId: 'exp-whatsapp',
    title: 'WhatsApp Viewer',
    shortTitle: 'WhatsApp Viewer',
    suite: 'Chat',
    desc: 'Private ZIP chat reader with voice notes, stickers, and media.',
    accentColor: '#6fd3c0',
  },
  {
    id: 'yd',
    anchorId: 'exp-yd',
    title: 'YD',
    shortTitle: 'YD',
    suite: 'Media',
    desc: 'Desktop YouTube video and playlist batch downloader.',
    accentColor: '#e5484d',
  },
  {
    id: 'qr',
    anchorId: 'exp-qr',
    title: 'Dynamic QR',
    shortTitle: 'Dynamic QR',
    suite: 'Smart QR',
    desc: 'Fixed QR links with password-protected target updates.',
    accentColor: '#8fd694',
  },
  {
    id: 'proxy',
    anchorId: 'exp-proxy',
    title: 'Proxy',
    shortTitle: 'Proxy',
    suite: 'Network',
    desc: 'Fast XOR web proxy to browse freely without restrictions.',
    accentColor: '#d98cb6',
  },
];

export const MAINTENANCE_PROJECTS: LabProjectItem[] = [
  {
    id: 'yashoo-es',
    anchorId: 'maint-es',
    title: 'Yashoo ES',
    shortTitle: 'Yashoo ES',
    suite: 'Maintenance',
    statusNote: 'Updating',
    desc: 'Guest invitations, QR ticket verification, and certificates.',
    accentColor: '#c792ea',
  },
  {
    id: 'thanawya',
    anchorId: 'maint-thanawya',
    title: 'Thanawya 2026',
    shortTitle: 'Thanawya 2026',
    suite: 'Updating',
    statusNote: 'Paused',
    desc: 'Fast Arabic search engine for Thanawya Amma 2026 results.',
    accentColor: '#6cc9e9',
  },
  {
    id: 'quiz',
    anchorId: 'maint-quiz',
    title: 'Personality Compass',
    shortTitle: 'Personality Compass',
    suite: 'Stopped',
    statusNote: 'Revision',
    desc: '25-scenario personality quiz with shareable archetypes.',
    accentColor: '#d6b259',
  },
];
