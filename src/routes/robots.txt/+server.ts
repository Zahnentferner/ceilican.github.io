import { site } from '#lib/site.ts';

export const prerender = true;

// Search engines and AI agents are all welcome.
export const GET = () =>
	new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`, {
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
