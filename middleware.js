export const config = {
  matcher: ['/', '/reels'],
};

const REELS_META = {
  title: 'Yashoo Reels — Daily Automated AI Video Pipeline',
  description:
    'Daily English Reels built at 5:30 PM on $0/mo free-tier AI, auto-published across 4 platforms at 6:00 PM, with automated comment replies and a daily WhatsApp report.',
  url: 'https://reels.yashoo.me/',
  image: 'https://reels.yashoo.me/og-reels-v2.png?v=20270101',
};

export default async function middleware(request) {
  const host = (request.headers.get('host') || '').toLowerCase();
  const url = new URL(request.url);
  const isReels = host.startsWith('reels.') || url.pathname === '/reels';

  if (!isReels) {
    return;
  }

  try {
    const htmlUrl = new URL('/index.html', request.url);
    const res = await fetch(htmlUrl, {
      headers: { Accept: 'text/html' },
    });
    if (!res.ok) return;

    let html = await res.text();
    html = html
      .replace(/<title>.*?<\/title>/i, `<title>${REELS_META.title}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${REELS_META.description}" />`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${REELS_META.title}" />`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${REELS_META.description}" />`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${REELS_META.url}" />`
      )
      .replace(
        /<meta property="og:image" content="[^"]*"\s*\/?>/i,
        `<meta property="og:image" content="${REELS_META.image}" />`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${REELS_META.title}" />`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${REELS_META.description}" />`
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:image" content="${REELS_META.image}" />`
      );

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=0, must-revalidate',
      },
    });
  } catch {
    return;
  }
}
