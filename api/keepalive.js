const DEFAULT_SUPABASE_URL = 'https://eezlxzursqueluahuulv.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVlemx4enVyc3F1ZWx1YWh1dWx2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4MTA0MzIsImV4cCI6MjA5MjM4NjQzMn0.q9Rx5Ul2nkwyijiLgUZ-6oZcMeCmtCj8MpXRwua1T1c';

const TABLES_TO_PING = ['qr_codes', 'maintenance_subscribers'];

async function pingTable(supabaseUrl, supabaseKey, table) {
  const endpoint = `${supabaseUrl}/rest/v1/${table}?select=id&limit=1`;
  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(8000),
    });

    return {
      table,
      status: response.status,
      ok: response.ok,
    };
  } catch (err) {
    return {
      table,
      status: 0,
      ok: false,
      error: err instanceof Error ? err.message : 'Request failed',
    };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const supabaseUrl = process.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

  const checks = await Promise.all(
    TABLES_TO_PING.map((table) => pingTable(supabaseUrl, supabaseKey, table))
  );

  const allOk = checks.every((check) => check.ok);
  const payload = {
    ok: allOk,
    project: 'eezlxzursqueluahuulv',
    checks,
    timestamp: new Date().toISOString(),
  };

  if (req.method === 'HEAD') {
    return res.status(allOk ? 200 : 502).end();
  }

  return res.status(allOk ? 200 : 502).json(payload);
}
