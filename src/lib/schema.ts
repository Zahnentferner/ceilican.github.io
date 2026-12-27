import {
	isMine,
	pageUrl,
	pdfPath,
	publications,
	recordUrl,
	type Publication
} from '#lib/publications.ts';
import { site, profiles, tabs } from '#lib/site.ts';
import { software } from '#lib/software.ts';

const personId = `${site.url}/#person`;
const ref = { '@id': personId };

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
	knowsAbout: site.fields,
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

const work = (p: Publication) => ({
	'@type': workType[p.type] ?? 'ScholarlyArticle',
	'@id': `${pageUrl(p)}#work`,
	name: p.title,
	headline: p.title,
	author: p.authors
		.filter((a) => a !== 'et al.')
		.map((name) => (isMine(name) ? ref : { '@type': 'Person', name })),
	datePublished: String(p.year),
	url: pageUrl(p)
});

export const publicationList = [person, list(publications.map(work))];

export const publicationPage = (p: Publication) => [
	person,
	{
		...work(p),
		mainEntityOfPage: pageUrl(p),
		abstract: p.abstract,
		keywords: p.topics.length ? p.topics : undefined,
		image: `${site.url}/og/${p.slug}.png`,
		isPartOf: p.container ? { '@type': 'PublicationVolume', name: p.container } : undefined,
		pagination: p.pages,
		sameAs: recordUrl(p),
		identifier: p.doi ? { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi } : undefined,
		isAccessibleForFree: p.pdf || undefined,
		encoding: p.pdf
			? {
					'@type': 'MediaObject',
					encodingFormat: 'application/pdf',
					contentUrl: site.url + pdfPath(p)
				}
			: undefined
	}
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
