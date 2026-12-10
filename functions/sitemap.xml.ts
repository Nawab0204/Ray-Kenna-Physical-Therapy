import { TREATMENTS } from '../src/data/treatments';
import { ARTICLES } from '../src/data/articles';

interface PagesContext {
  request: Request;
}

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

export const onRequestGet = async ({ request }: PagesContext): Promise<Response> => {
  const baseUrl = new URL(request.url).origin;
  const staticPaths = [
    '/',
    '/about',
    '/treatments',
    ...TREATMENTS.map((t) => t.path),
    '/sports-rehabilitation',
    '/conditions',
    '/patient-information',
    '/your-first-appointment',
    '/reviews',
    '/resources',
    ...ARTICLES.map((a) => `/resources/${a.slug}`),
    '/faq',
    '/contact',
    '/privacy-policy',
    '/cookie-policy',
    '/terms',
    '/accessibility',
  ];
  const today = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPaths
  .map(
    (p) => `  <url>
    <loc>${escapeXml(`${baseUrl}${p}`)}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
