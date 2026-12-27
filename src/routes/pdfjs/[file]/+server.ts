import { readFile } from 'node:fs/promises';
import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const prerender = true;

/** Decoders that the PDF reader loads only for documents with such images. */
const files = ['openjpeg.wasm', 'jbig2.wasm', 'qcms_bg.wasm'];
export const entries = () => files.map((file) => ({ file }));

export const GET: RequestHandler = async ({ params }) => {
	if (!files.includes(params.file)) error(404);
	const data = await readFile(`node_modules/pdfjs-dist/wasm/${params.file}`);
	return new Response(new Uint8Array(data), { headers: { 'content-type': 'application/wasm' } });
};
