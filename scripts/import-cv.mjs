// Regenerates src/lib/data/{publications,talks}.json from the private, git-ignored data/cv.md,
// and static/publications.bib from data/publications.bib.
import { readFileSync, writeFileSync } from 'node:fs';

const cv = readFileSync('data/cv.md', 'utf8');

/** Lines between a heading and the next heading of the same or a higher level. */
function section(heading) {
	const level = heading.match(/^#+/)[0].length;
	const lines = cv.split('\n');
	const start = lines.indexOf(heading);
	if (start < 0) throw new Error(`Heading not found in cv.md: ${heading}`);
	const rest = lines.slice(start + 1);
	const end = rest.findIndex((l) => new RegExp(`^#{1,${level}} `).test(l));
	return (end < 0 ? rest : rest.slice(0, end)).join('\n');
}

// --- Publications ---------------------------------------------------------

const TYPES = [
	[/^### Books/, 'Book'],
	[/^### Book Chapters/, 'Chapter'],
	[/^### Journal Articles/, 'Journal'],
	[/^### Conference and Workshop Papers/, 'Conference'],
	[/^### Theses/, 'Thesis'],
	[/^### Technical Reports/, 'Report'],
	[/^### Preprints/, 'Preprint']
];

// Records that are not separate publications.
const EXCLUDE = new Set([
	'bwp-2017-ontological-b', // garbled duplicate of bwp-2017-variants
	'bwp-2017-computer-b', // duplicate of bwp-2017-computer
	'bwp-2016-all', // review of the book, written by V. W. Marek
	'bwp-2012-prooftool', // same arXiv paper as bwp-2013-prooftool
	'bwp-2013-goedel-c' // duplicate of bwp-2013-goedel
]);

// Corrections to records that are incomplete in the CV (mostly truncated venue names).
const FIXES = {
	'bwp-2017-experiments': { venue: 'Savijnanam: Scientific Exploration for a Spiritual Paradigm' },
	'bwp-2016-object': { venue: 'KI 2016: Advances in Artificial Intelligence' },
	'bwp-2013-compression': {
		venue: 'Automated Reasoning with Analytic Tableaux and Related Methods (TABLEAUX)'
	},
	'bwp-2013-goedel-b': {
		venue: '10th International Workshop on the Implementation of Logics (IWIL)'
	},
	'bwp-2011-quantifier': {
		venue: '1st International Workshop on Proof Exchange for Theorem Proving (PxTP)'
	},
	'bwp-2010-atomic': {
		venue: 'Logic for Programming, Artificial Intelligence, and Reasoning (LPAR)'
	},
	'bwp-2008-proof': {
		venue: 'Workshop on Empirically Successful Automated Reasoning for Mathematics'
	},
	'bwp-2006-modified': { venue: '2nd Workshop em Algoritmos e Aplicações de Mineração de Dados' },
	'bwp-2005-brazilian-b': { venue: 'The Tenth Marcel Grossmann Meeting' },
	'bwp-2020-utxo': { title: 'UTXOma: UTXO with Multi-Asset Support' },
	'bwp-2015-all': { title: 'All about Proofs, Proofs for All' },
	'bwp-2009-general': { venue: 'Ph.D. thesis, Vienna University of Technology' },
	'bwp-2016-inconsistency': {
		venue: 'International Joint Conference on Artificial Intelligence (IJCAI)'
	},
	'bwp-2018-sensala': {
		venue: '27th International Conference on Computational Linguistics (COLING)'
	}
};

// Links in the CV that no longer work (checked December 2026).
const DEAD_LINKS = new Set([
	'https://tomer.libal.info/papers/2009/01/01/esslli.html',
	'https://verit.loria.fr/papers/pxtp2011.pdf',
	'https://drive.google.com/file/d/1b0LvLwME64-e8Hie_O46HDb32nHv9p8/view?usp=sharing'
]);
const alive = (url) => (DEAD_LINKS.has(url) ? undefined : url);

// Topics offered as filters on the publications page. Names must match src/lib/topics.ts.
const TOPICS = {
	Stablecoins:
		'2025-gluon 2025-gluon-b 2025-djed 2023-djed 2021-djed 2023-stablecoin 2023-stablecoins 2023-potential 2023-hodlcoin-a 2023-hodlcoin-b',
	'Ledger models': '2018-chimeric 2018-abstract 2020-multi 2020-utxo',
	"Gödel's ontological argument":
		'2017-ontological 2014-formalization 2017-computer 2017-experiments 2017-variants 2017-formalizacao 2013-automated 2016-inconsistency 2016-object 2015-interacting 2015-logic 2014-automating 2013-goedel-b 2013-goedel 2013-formalization',
	'Conflict resolution': '2018-conflict 2017-scavenger 2017-proof',
	'Shorter proofs':
		'2021-lifting 2019-greedy 2018-partial 2015-compression 2015-implementation 2014-skeptik 2013-compression 2013-contextual 2011-compression 2010-atomic 2010-proof 2010-exploring'
};
const topicsOf = (id) =>
	Object.keys(TOPICS).filter((t) => TOPICS[t].split(' ').includes(id.replace('bwp-', '')));

const clean = (s) => s.replace(/^In: /, '').replace(/\*/g, '').trim();

/** "Reis, Giselle; others" -> ["Giselle Reis", "et al."] */
const authors = (s) =>
	s.split(';').map((a) => {
		const [last, first] = a.trim().split(', ');
		return last === 'others' ? 'et al.' : first ? `${first} ${last}` : last;
	});

const publications = [];
const seen = new Set();
let type;
for (const block of section('## Publications').split(/\n(?=- \*\*|### )/)) {
	if (block.startsWith('###')) {
		type = TYPES.find(([re]) => re.test(block))?.[1];
		continue;
	}
	const field = (name) => block.match(new RegExp(`^  - ${name}: (.*)$`, 'm'))?.[1];
	const id = field('BibTeX key')?.replace(/`/g, '');
	if (!type || !id || EXCLUDE.has(id) || seen.has(id)) continue;
	seen.add(id);
	publications.push({
		id,
		type,
		topics: topicsOf(id),
		title: block.match(/^- \*\*(.*?)\*\*/)[1],
		authors: authors(field('Authors')),
		venue: clean(field('Venue') ?? ''),
		year: Number(field('Year')),
		url: alive(field('URL')?.replace(/[<>]/g, '')),
		abstract: field('Abstract'),
		...FIXES[id]
	});
}
const truncated = publications.filter((p) => p.venue.includes('…')).map((p) => p.id);
if (truncated.length) throw new Error(`Truncated venues, add them to FIXES: ${truncated}`);
for (const id of Object.values(TOPICS).join(' ').split(' '))
	if (!seen.has(`bwp-${id}`)) throw new Error(`Unknown publication in TOPICS: ${id}`);
publications.sort((a, b) => b.year - a.year);

// --- Talks ----------------------------------------------------------------

const TALKS = [
	['### Invited Talks in Conferences and Workshops', 'Invited'],
	['### Invited Talks in Seminars', 'Seminar'],
	['### Contributed Talks in Conferences and Workshops', 'Contributed'],
	['### Outreach: Podcasts and Twitter Spaces', 'Podcast']
];

const talks = TALKS.flatMap(([heading, kind]) =>
	section(heading)
		.split('\n')
		.filter((l) => l.startsWith('- '))
		.map((line) => {
			const m = line.match(/^- \*\*(\d{4})\S*\*\*: (?:\[\*(.+?)\*\]\((.+?)\)|\*(.+?)\*)(?=[.,]? |\.?$)[.,]? ?(.*)$/);
			if (!m) throw new Error(`Cannot parse talk: ${line}`);
			return { year: Number(m[1]), kind, title: m[2] ?? m[4], url: alive(m[3]), event: m[5] };
		})
);
talks.sort((a, b) => b.year - a.year);

const write = (name, value) =>
	writeFileSync(`src/lib/data/${name}.json`, JSON.stringify(value, null, '\t') + '\n');
write('publications', publications);
write('talks', talks);

// --- BibTeX ---------------------------------------------------------------

// Drop the reminders to self about records that still need checking.
const bib = readFileSync('data/publications.bib', 'utf8').replace(
	/^ *note *= *\{[^\n]*\bverify full name[^\n]*\},?\n/gm,
	''
);
writeFileSync('static/publications.bib', bib);

console.log(`${publications.length} publications, ${talks.length} talks`);
