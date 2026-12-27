import { error } from '@sveltejs/kit';
import { paper } from '#lib/llms.ts';
import { entries, findPublication } from '#lib/publications.ts';
import type { RequestHandler } from './$types';

export const prerender = true;
export { entries };

export const GET: RequestHandler = ({ params }) => {
	const p = findPublication(params.slug) ?? error(404);
	return new Response(paper(p), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
};
