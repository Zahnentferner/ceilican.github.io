import { summary } from '#lib/llms.ts';

export const prerender = true;

export const GET = () =>
	new Response(summary, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
