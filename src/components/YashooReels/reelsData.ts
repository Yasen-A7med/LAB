export interface ReelsChannel {
  id: 'youtube' | 'tiktok' | 'facebook' | 'instagram';
  platform: string;
  handle: string;
  url: string;
  description: string;
  accentColor: string;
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
    description: 'Interactive English speaking shorts published automatically.',
    accentColor: '#ff4e45',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@yasen.ahmed.saleh',
    url: 'https://www.tiktok.com/@yasen.ahmed.saleh',
    description: 'Vertical 9:16 doodle episodes with timed reply beats.',
    accentColor: '#69f0e4',
  },
  {
    id: 'facebook',
    platform: 'Facebook Page',
    handle: 'Yashoo (Reels)',
    url: 'https://www.facebook.com/profile.php?id=61597309711619',
    description: 'Automated Reels mirror with community comment threads.',
    accentColor: '#6ea8fe',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@yasen.a7med',
    url: 'https://www.instagram.com/yasen.a7med',
    description: 'Creator feed distributing episodes via direct MP4 URL automation.',
    accentColor: '#f48fb1',
  },
];

export const REELS_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'brain',
    step: '01',
    shortLabel: 'Multi-Agent Brain',
    title: 'Multi-Agent Brain',
    summary:
      'Coordinated AI agents plan, script, debug, and wire the entire Yashoo Reels ecosystem.',
    tools: ['Multi-Agent Orchestration', 'script.json', 'Self-Debugging', 'Hub Provisioning'],
    highlights: [
      'AI agents coordinate across tasks to generate structured episode configs (script.json).',
      'Agents diagnose and fix their own rendering and integration errors across pipeline runs.',
      'Even created and configured the live social channels plus this reels.yashoo.me hub.',
    ],
  },
  {
    id: 'render',
    step: '02',
    shortLabel: 'Cloud Render',
    title: 'Cloud Render Pipeline',
    summary:
      'Automated cloud workflows turn episode specs into finished vertical MP4s with zero manual editing.',
    tools: ['GitHub Actions', 'Gemini Omni', 'Google Flow', 'Jules'],
    highlights: [
      'Episode generation and cloud rendering are orchestrated end-to-end inside GitHub Actions.',
      'Powered by AI media and coding agents including Gemini Omni, Google Flow, and Jules.',
      'Produces crisp 9:16 vertical shorts with automated voice synthesis and quality checks.',
    ],
  },
  {
    id: 'bridge',
    step: '03',
    shortLabel: 'Drive Bridge',
    title: 'Yashoo Drive Bridge',
    summary:
      'Custom Google Apps Script bridge streams rendered MP4s straight into Google Drive without quota errors.',
    tools: ['Google Apps Script', 'Drive v3 Resumable', 'Secret POST Auth', 'Auto-Deduplication'],
    highlights: [
      'Uses Drive v3 Resumable Uploads to stream large rendered MP4s directly from GitHub Actions.',
      'Every incoming transfer is protected with secret-authenticated POST verification.',
      'Runs automatic duplicate cleanup to prevent storage bloat and bypass quota errors.',
    ],
  },
  {
    id: 'ops',
    step: '04',
    shortLabel: 'Publish & Ops',
    title: 'Autonomous Publishing & Cost Ops',
    summary:
      'Automated daily cross-platform publishing paired with event-driven alerts to slash token burn.',
    tools: ['Muse', 'WhatsApp Alerts', '4 Live Channels', 'Zero Polling'],
    highlights: [
      'Muse handles daily automated prep and cross-platform publishing to YouTube, TikTok, Facebook, and Instagram.',
      'Instant WhatsApp event notifications replaced wasteful 30-minute polling loops.',
      'Event-driven coordination keeps cloud runs fast, lean, and far lower in token cost.',
    ],
  },
];
