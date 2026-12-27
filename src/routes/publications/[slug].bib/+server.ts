import { error } from '@sveltejs/kit';
import { entries, findPublication } from '#lib/publications.ts';
import type { RequestHandler } from './$types';

export const prerender = true;
export { entries };

export const GET: RequestHandler = ({ params }) => {
	const p = findPublication(params.slug) ?? error(404);
	return new Response(p.bibtex + '\n', {
		headers: { 'content-type': 'application/x-bibtex; charset=utf-8' }
	});
};
