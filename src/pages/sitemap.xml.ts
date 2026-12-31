import type { APIRoute } from 'astro';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales, routes } from '../config/site';

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

export const GET: APIRoute = ({ site }) => {
  const entries = site ? locales.flatMap(locale =>
    routes.map(route => `<url><loc>${escapeXml(new URL(getRelativeLocaleUrl(locale, route), site).href)}</loc></url>`)
  ) : [];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
