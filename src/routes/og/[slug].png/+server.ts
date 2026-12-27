import { error } from '@sveltejs/kit';
import { entries, findPublication } from '#lib/publications.ts';
import { socialImage } from '#lib/server/social-image.ts';
import type { RequestHandler } from './$types';

export const prerender = true;
export { entries };

export const GET: RequestHandler = async ({ params }) => {
	const p = findPublication(params.slug) ?? error(404);
	return new Response(await socialImage(p), { headers: { 'content-type': 'image/png' } });
};
