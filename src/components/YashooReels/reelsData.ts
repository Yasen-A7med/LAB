export interface ReelsChannel {
  id: 'youtube' | 'tiktok' | 'facebook' | 'instagram';
  platform: string;
  handle: string;
  url: string;
  description: string;
  accentColor: string;
}

export interface PipelineStage {
  step: string;
  title: string;
  tools: string;
  detail: string;
}

export interface VerifiedEpisode {
  code: string;
  title: string;
  status: string;
}

export const REELS_CHANNELS: ReelsChannel[] = [
  {
    id: 'youtube',
    platform: 'YouTube Shorts',
    handle: 'Yashoo (@Yasen-A7med)',
    url: 'https://www.youtube.com/@Yasen-A7med',
    description: 'Interactive English speaking shorts published daily at 6:00 PM Cairo time.',
    accentColor: '#ff4e45',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@yasen.ahmed.saleh',
    url: 'https://www.tiktok.com/@yasen.ahmed.saleh',
    description: 'Vertical 9:16 doodle episodes with timed YOU reply lines and punchy hooks.',
    accentColor: '#69f0e4',
  },
  {
    id: 'facebook',
    platform: 'Facebook Page',
    handle: 'Yashoo (Reels)',
    url: 'https://www.facebook.com/profile.php?id=61597309711619',
    description: 'Daily Reels mirror with community comments and discussion threads.',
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
    step: '01',
    title: 'Multi-Agent Scripting & Direction',
    tools: 'GitHub Actions · Gemini Omni · Google Flow · Jules',
    detail:
      'Agents scan trending topics, create EP0* episode folders with script.json, pick from 21 indie-doodle environments, and rotate 10 character outfits so episodes never repeat.',
  },
  {
    step: '02',
    title: 'Cloud Voice, Render & Vision QA',
    tools: 'Gemini TTS · faster-whisper · HyperFrames · FFmpeg',
    detail:
      'Synthesizes voice audio, aligns word-level timings, renders 1080×1920 @ 30fps vertical video, normalizes loudness to -14 LUFS, and runs automated Vision QA checks.',
  },
  {
    step: '03',
    title: 'Yashoo Drive Bridge',
    tools: 'Google Apps Script · Drive v3 Resumable Uploads',
    detail:
      'Secret-authenticated POST web app that streams finished MP4s directly from GitHub Actions into Google Drive while cleaning duplicates and bypassing quota walls.',
  },
  {
    step: '04',
    title: 'Publishing & Event Alerts',
    tools: 'Muse · Buffer · Make · WhatsApp Alerts',
    detail:
      'Preps daily releases at 5:30 PM and publishes at 6:00 PM across YouTube, TikTok, Facebook, and Instagram. Instant WhatsApp notifications replaced wasteful 30-min polling loops.',
  },
];

export const RECENT_EPISODES: VerifiedEpisode[] = [
  { code: 'EP16', title: 'Why Generic Horoscopes Feel Made for You', status: 'Verified' },
  { code: 'EP15', title: 'WOOP: The Four-Step Fix for Phone Scrolling', status: 'Verified' },
  { code: 'EP14', title: 'Why a Small Mistake Makes You More Likable', status: 'Verified' },
  { code: 'EP13', title: "Too Many Choices? Here's the Fix", status: 'Verified' },
  { code: 'EP12', title: 'One-Hour Tasks Always Take Three', status: 'Verified' },
  { code: 'EP11', title: "You Can't Change People... Until You Do", status: 'Verified' },
];
