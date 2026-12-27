import data from '#lib/data/publications.json';

export type Publication = {
	id: string;
	type: string;
	topics: string[];
	title: string;
	authors: string[];
	venue: string;
	year: number;
	url?: string;
	abstract?: string;
};

export const publications: Publication[] = data;
