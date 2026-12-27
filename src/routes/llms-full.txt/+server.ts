import { full } from '#lib/llms.ts';

export const prerender = true;

export const GET = () =>
	new Response(full, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
