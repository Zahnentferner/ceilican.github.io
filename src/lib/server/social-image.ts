import { readFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { decompress } from 'wawoff2';
import { shorten, type Publication } from '#lib/publications.ts';
import { site } from '#lib/site.ts';

const load = async (name: string, pkg: string, subset: string) => {
	const file = `node_modules/@fontsource/${pkg}/files/${pkg}-${subset}-${name === 'Serif' ? 500 : 400}-normal.woff2`;
	return {
		name: subset === 'latin' ? name : `${name} Extended`,
		data: Buffer.from(await decompress(await readFile(file)))
	};
};

/** One at a time: wawoff2 returns a view of memory that its next call overwrites. */
async function loadAll() {
	return [
		await load('Serif', 'eb-garamond', 'latin'),
		await load('Serif', 'eb-garamond', 'latin-ext'),
		await load('Sans', 'source-sans-3', 'latin'),
		await load('Sans', 'source-sans-3', 'latin-ext')
	];
}
const fonts = loadAll();

const div = (style: object, children: unknown) => ({ type: 'div', props: { style, children } });

/** 1200 × 630 PNG shown when the page of a paper is shared. */
export async function socialImage(p: Publication) {
	const size = p.title.length > 110 ? 50 : p.title.length > 70 ? 58 : 70;
	const card = div(
		{
			width: '100%',
			height: '100%',
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'space-between',
			boxSizing: 'border-box',
			padding: '64px 72px 52px',
			background: '#f7f5ef',
			color: '#1b1a17',
			borderBottom: '20px solid #ffcf33',
			fontFamily: 'Sans, Sans Extended'
		},
		[
			div({ display: 'flex', flexDirection: 'column' }, [
				div({ display: 'flex', width: 96, height: 10, background: '#ffcf33' }, ''),
				div(
					{
						display: 'flex',
						marginTop: 30,
						fontFamily: 'Serif, Serif Extended',
						fontSize: size,
						lineHeight: 1.12
					},
					p.title
				),
				div(
					{ display: 'flex', marginTop: 24, fontSize: 30, color: '#4c473d' },
					shorten(p.authors.join(', '), 130)
				)
			]),
			div({ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#6b6558' }, [
				div({ display: 'flex' }, [p.container && shorten(p.container, 48), p.year].filter(Boolean).join(', ')),
				div({ display: 'flex', color: '#1b1a17' }, new URL(site.url).host)
			])
		]
	);
	const svg = await satori(card as Parameters<typeof satori>[0], {
		width: 1200,
		height: 630,
		fonts: await fonts
	});
	return new Uint8Array(new Resvg(svg).render().asPng());
}
