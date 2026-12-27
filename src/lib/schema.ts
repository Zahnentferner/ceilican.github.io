import { publications } from '#lib/publications.ts';
import { site, profiles, tabs } from '#lib/site.ts';
import { software } from '#lib/software.ts';
import { topics } from '#lib/topics.ts';

const personId = `${site.url}/#person`;
const ref = { '@id': personId };
const own = new Set(['Bruno Woltzenlogel Paleo', 'J. Zahnentferner']);

export const person = {
	'@type': 'Person',
	'@id': personId,
	name: 'Bruno Woltzenlogel Paleo',
	honorificPrefix: 'Dr.',
	givenName: 'Bruno',
	familyName: 'Woltzenlogel Paleo',
	url: `${site.url}/`,
	image: `${site.url}/portrait.jpg`,
	email: `mailto:${site.email}`,
	description: site.tagline,
	jobTitle: 'Founder and Director',
	worksFor: [
		{ '@type': 'Organization', name: 'AOSSIE', url: 'https://aossie.org' },
		{ '@type': 'Organization', name: 'Stability Nexus', url: 'https://stability.nexus' }
	],
	alumniOf: [
		'Vienna University of Technology',
		'TU Dresden',
		'Technological Institute of the Brazilian Air Force (ITA)'
	].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
	knowsAbout: ['Automated reasoning', 'Proof theory', ...topics.map((t) => t.name)],
	sameAs: profiles.map((p) => p.url)
};

export const home = [
	{
		'@type': 'WebSite',
		'@id': `${site.url}/#website`,
		name: site.name,
		url: `${site.url}/`,
		inLanguage: 'en',
		author: ref,
		hasPart: tabs.map((t) => ({ '@type': 'WebPage', name: t.label, url: site.url + t.path }))
	},
	{ '@type': 'ProfilePage', url: `${site.url}/`, mainEntity: ref },
	person
];

const list = (items: object[]) => ({
	'@type': 'ItemList',
	numberOfItems: items.length,
	itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item }))
});

const workType: Record<string, string> = {
	Book: 'Book',
	Chapter: 'Chapter',
	Thesis: 'Thesis',
	Report: 'Report'
};

export const publicationList = [
	person,
	list(
		publications.map((p) => ({
			'@type': workType[p.type] ?? 'ScholarlyArticle',
			name: p.title,
			author: p.authors
				.filter((a) => a !== 'et al.')
				.map((name) => (own.has(name) ? ref : { '@type': 'Person', name })),
			datePublished: String(p.year),
			url: p.url,
			about: p.topics.length ? p.topics : undefined
		}))
	)
];

export const softwareList = [
	person,
	list(
		software.map((s) => ({
			'@type': 'SoftwareSourceCode',
			name: s.name,
			description: s.text,
			url: s.url,
			programmingLanguage: s.languages,
			author: ref
		}))
	)
];
