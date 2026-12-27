import data from '#lib/data/publications.json';
import { site } from '#lib/site.ts';

export type Publication = {
	id: string;
	/** Part of the public URL of the paper: never change it. */
	slug: string;
	type: string;
	topics: string[];
	title: string;
	authors: string[];
	/** Venue as displayed, with volume and pages. */
	venue: string;
	/** Name of the journal, proceedings or institution only. */
	container?: string;
	volume?: string;
	number?: string;
	pages?: string;
	year: number;
	url?: string;
	doi?: string;
	/** Whether static/publications/<slug>.pdf exists. */
	pdf: boolean;
	/** Where the PDF was found. */
	pdfSource?: string;
	abstract?: string;
	bibtex: string;
};

export const publications: Publication[] = data;

export const findPublication = (slug: string) => publications.find((p) => p.slug === slug);
export const entries = () => publications.map(({ slug }) => ({ slug }));

export const pagePath = (p: Publication) => `/publications/${p.slug}`;
export const pageUrl = (p: Publication) => site.url + pagePath(p);
export const pdfPath = (p: Publication) => `${pagePath(p)}.pdf`;
/** The record at the publisher or repository. */
export const recordUrl = (p: Publication) => (p.doi ? `https://doi.org/${p.doi}` : p.url);

export const isMine = (author: string) =>
	author === 'Bruno Woltzenlogel Paleo' || author === 'J. Zahnentferner';

/** Plain-text reference. */
export function reference(p: Publication) {
	const doi = p.doi ? ` https://doi.org/${p.doi}.` : '';
	return `${p.authors.join(', ')} (${p.year}). ${p.title}.${p.venue ? ` ${p.venue}.` : ''}${doi} ${pageUrl(p)}`;
}

export function shorten(text: string, max: number) {
	return text.length <= max ? text : text.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, '') + '…';
}
