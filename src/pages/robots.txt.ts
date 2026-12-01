/** Serves crawler rules and the sitemap URL from the central site config. */
import type { APIRoute } from 'astro';
import { SITE } from '../site';

const body = `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap-index.xml
`;

export const GET: APIRoute = () =>
  new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
