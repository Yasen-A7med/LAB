export interface ReelsChannel {
  id: 'youtube' | 'tiktok' | 'facebook' | 'instagram';
  platform: string;
  handle: string;
  url: string;
  description: string;
  accentColor: string;
}

export interface DailyAutopilotStep {
  id: 'production' | 'publishing' | 'replies' | 'report';
  step: '01' | '02' | '03' | '04';
  timeBadge: string;
  title: string;
  summary: string;
  detail: string;
  featured?: boolean;
  accentColor: string;
}

export interface TransparencyFact {
  label: string;
  value: string;
}

export interface PipelineStage {
  id: string;
  step: '01' | '02' | '03' | '04';
  shortLabel: string;
  title: string;
  summary: string;
  tools: string[];
  highlights: string[];
}

export const REELS_CHANNELS: ReelsChannel[] = [
  {
    id: 'youtube',
    platform: 'YouTube Shorts',
    handle: 'Yashoo (@Yasen-A7med)',
    url: 'https://www.youtube.com/@Yasen-A7med',
    description: 'Daily English speaking shorts posted automatically.',
    accentColor: '#ff4e45',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@yasen.ahmed.saleh',
    url: 'https://www.tiktok.com/@yasen.ahmed.saleh',
    description: 'Vertical 9:16 motion-graphics episodes made specifically for quick phone viewing and replay.',
    accentColor: '#69f0e4',
  },
  {
    id: 'facebook',
    platform: 'Facebook Page',
    handle: 'Yashoo (Reels)',
    url: 'https://www.facebook.com/profile.php?id=61597309711619',
    description: 'Auto-published Reels with daily 5:30–6:00 PM smart auto-replies.',
    accentColor: '#6ea8fe',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@yasen.a7med',
    url: 'https://www.instagram.com/yasen.a7med',
    description: "Direct MP4 uploads from each day's finished render.",
    accentColor: '#f48fb1',
  },
];

export const DAILY_AUTOPILOT_STEPS: DailyAutopilotStep[] = [
  {
    id: 'production',
    step: '01',
    timeBadge: '5:30 PM · $0/MO',
    title: 'Automated Video Production',
    summary: 'Produces the script, motion graphics, and voice audio daily.',
    detail:
      'Every day at 5:30 PM, the job starts on its own. It picks a topic and writes the script first, then builds the motion-graphics video and voice audio on free-tier AI tools with $0/month in subscriptions.',
    accentColor: '#eaff82',
  },
  {
    id: 'publishing',
    step: '02',
    timeBadge: '6:00 PM SHARP',
    title: 'Multi-Platform Auto-Publishing',
    summary: 'Posts the episode to four platforms at once.',
    detail:
      'At 6:00 PM sharp, the finished video goes live on YouTube Shorts, TikTok, Facebook Reels, and Instagram with its title and caption ready. No manual uploading needed.',
    accentColor: '#6cc9e9',
  },
  {
    id: 'replies',
    step: '03',
    timeBadge: '5:30–6:00 PM DAILY',
    title: 'Comment Monitoring & Smart Auto-Replies',
    summary: 'Replies to all new viewer comments during the daily 5:30–6:00 PM run.',
    detail:
      'Every day between 5:30 PM and 6:00 PM, while the pipeline is active, it scans all new viewer comments across published posts and sends natural, relevant replies automatically.',
    featured: true,
    accentColor: '#7ee787',
  },
  {
    id: 'report',
    step: '04',
    timeBadge: 'DAILY PING',
    title: 'Daily WhatsApp Status Report',
    summary: 'Sends a short daily WhatsApp status report.',
    detail:
      'When publishing ends, you get one WhatsApp message with the episode name and run status. That single ping covers the whole run.',
    accentColor: '#f48fb1',
  },
];

export const REELS_TRANSPARENCY_FACTS: TransparencyFact[] = [
  { label: 'MONTHLY COST', value: '$0 / month (free-tier AI)' },
  { label: 'DAILY BUILD', value: '5:30 PM automated render' },
  { label: 'AUTO PUBLISH', value: '6:00 PM on 4 platforms' },
  { label: 'ENGAGEMENT', value: 'Daily 5:30–6:00 PM auto-replies' },
  { label: 'MONITORING', value: 'Daily WhatsApp report' },
  { label: 'STORAGE BRIDGE', value: 'Drive v3 resumable upload' },
];

export const REELS_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'production',
    step: '01',
    shortLabel: '5:30 PM Build',
    title: '5:30 PM Automated Production ($0/mo)',
    summary:
      'Scheduled cloud jobs produce the script, voice audio, and motion-graphics video every afternoon with $0/month in paid plans.',
    tools: ['GitHub Actions', 'Gemini Omni', 'Google Flow', 'Jules', 'Free-Tier AI'],
    highlights: [
      'Production starts at 5:30 PM every day.',
      'Free-tier AI tools draft script.json and generate the voice audio and motion graphics.',
      'Everything runs on free quotas and self-hosted scripts with no monthly fees.',
    ],
  },
  {
    id: 'publishing',
    step: '02',
    shortLabel: '6:00 PM Publish',
    title: '6:00 PM Multi-Platform Auto-Publishing',
    summary:
      'At 6:00 PM sharp, Muse publishes the rendered episode across YouTube Shorts, TikTok, Facebook Reels, and Instagram.',
    tools: ['Muse', '4 Live Channels', 'Auto Captions', 'Scheduled Dispatch'],
    highlights: [
      'Pairs each MP4 with its title and hashtags.',
      'Posts to all four channels with no manual uploads.',
      'Checks delivery status per platform before sending the daily report.',
    ],
  },
  {
    id: 'replies',
    step: '03',
    shortLabel: 'Auto Replies',
    title: 'Automated Comment Monitoring & Replies',
    summary:
      'During the daily 5:30–6:00 PM run window, the workflow checks all incoming viewer comments and posts natural smart replies.',
    tools: ['Comment Watcher', 'Context-Aware Replies', '5:30–6:00 PM Batch', 'Community Ops'],
    highlights: [
      'Scans all new viewer comments during the daily 5:30–6:00 PM working window instead of running 24/7.',
      'Writes natural, topic-relevant replies to viewer questions and reactions directly on each post.',
      'Keeps discussions active without manual replying.',
    ],
  },
  {
    id: 'bridge',
    step: '04',
    shortLabel: 'WhatsApp & Drive',
    title: 'WhatsApp Daily Report & Drive Bridge',
    summary:
      'Moves finished videos to Google Drive over a resumable upload bridge and sends one daily WhatsApp status report.',
    tools: ['WhatsApp Alerts', 'Google Apps Script', 'Drive v3 Resumable', 'Auto-Deduplication'],
    highlights: [
      'Uses a custom Drive v3 resumable upload bridge so large MP4s move from GitHub Actions without quota errors.',
      'Handles duplicate cleanup with secret-authenticated POST requests.',
      'Replaces 30-minute polling loops with one daily WhatsApp status report.',
    ],
  },
];
