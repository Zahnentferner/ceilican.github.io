import { pagePath, publications } from '#lib/publications.ts';
import { site, tabs } from '#lib/site.ts';

export const prerender = true;

export function GET() {
	const lastmod = new Date().toISOString().slice(0, 10);
	const urls = ['/', ...tabs.map((t) => t.path), ...publications.map(pagePath)]
		.map((path) => `\t<url><loc>${site.url}${path}</loc><lastmod>${lastmod}</lastmod></url>`)
		.join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'content-type': 'application/xml' } }
	);
}
