import type { ChatSession } from './types';
import { parseWhatsAppChat } from './parser';

const SYNTHETIC_DEMO_TRANSCRIPT = `12/20/2026, 09:14 AM - Messages and calls are end-to-end encrypted. No one outside of this chat can read or listen to them.
12/20/2026, 09:15 AM - Tariq: Morning team! Atlas Rover sprint kicks off today. First milestone is telemetry sync.
12/20/2026, 09:18 AM - Salma: Morning! I pushed the mock sensor payload generator so we can test without hardware.
12/20/2026, 09:24 AM - Karim: Nice, pulling latest now. Are we keeping packet size under 256 bytes?
12/20/2026, 09:27 AM - Tariq: Yes, compact JSON keys for now. We can benchmark binary packing later.
12/20/2026, 11:42 AM - Nour: صباح الخير يا شباب! Finished the battery thermal warning UI card.
12/20/2026, 11:45 AM - Salma: Love the clean layout. Let's review it at the 4 PM sync.
12/20/2026, 04:02 PM - Tariq: Quick sync summary: sensor stream passes local tests, thermal badge ready for mobile.
12/21/2026, 10:08 AM - Karim: Caught a race condition when reconnecting after sleep mode. Patching now.
12/21/2026, 10:15 AM - Nour: Good catch! Did exponential backoff solve the retry storm?
12/21/2026, 10:21 AM - Karim: Yup, jittered backoff smoothed CPU spikes right away.
12/21/2026, 01:30 PM - Salma: Added automated chart snapshots for the demo deck.
12/21/2026, 05:12 PM - Tariq: Solid progress today team. Tomorrow we run the full rehearsal.
12/21/2026, 08:40 PM - Nour: أنا جاهزة لنسخة الديمو بكره إن شاء الله.
12/22/2026, 09:50 AM - Salma: Morning check — rehearsal link is live on our test board.
12/22/2026, 12:14 PM - Karim: Latency dropped from 180ms to 42ms after batching socket frames!
12/22/2026, 12:16 PM - Tariq: Huge win. Logging that metric in the architecture doc.
12/22/2026, 03:22 PM - Nour: Updated mobile spacing so telemetry cards never clip on 390px screens.
12/22/2026, 06:05 PM - Salma: Tested on both Android and iOS viewports, looks crisp.
12/22/2026, 09:11 PM - Tariq: Reminder to freeze non-critical changes before morning review.
12/23/2026, 10:04 AM - Karim: Freeze tag pushed. All unit checks green.
12/23/2026, 10:12 AM - Nour: Presentation slides synced with the live telemetry metrics.
12/23/2026, 02:45 PM - Salma: Judges rehearsal went smoothly! Everyone liked the local-first demo.
12/23/2026, 02:49 PM - Tariq: Big thanks to everyone. Let's tighten Q&A notes tonight.
12/23/2026, 07:30 PM - Karim: Added a short FAQ on offline buffering and checksum verification.
12/23/2026, 08:02 PM - Salma: Perfect. Ready for demo day!
12/24/2026, 09:05 AM - Tariq: Demo day morning! Deep breath team, let's ship it.
12/24/2026, 11:20 AM - Nour: Live walkthrough worked without a single glitch!
12/24/2026, 11:24 AM - Karim: That latency chart got great reactions from the reviewers.
12/24/2026, 11:29 AM - Salma: Proud of this team. Coffee break time!
12/24/2026, 04:10 PM - Tariq: Wrapping up sprint notes — next week we archive telemetry benchmarks.`;

export function buildSyntheticDemoSession(): ChatSession {
  const session = parseWhatsAppChat(
    SYNTHETIC_DEMO_TRANSCRIPT,
    'Atlas Rover Sprint (Synthetic Demo).txt',
    {}
  );
  session.myPerspective = 'Tariq';
  return session;
}
