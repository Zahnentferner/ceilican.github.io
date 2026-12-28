// Regenerates src/lib/data/{publications,talks,podcasts}.json from the private, git-ignored data/cv.md,
// and static/publications.bib from data/publications.bib.
//
// PDFs: static/publications/<slug>.pdf holds the copy shown on the paper's page, and
// scripts/pdf-sources.json records where each one came from. A paper that has a source but no file
// only gets a link.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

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
const PDF_SOURCES = JSON.parse(readFileSync('scripts/pdf-sources.json', 'utf8'));

// DOIs that are not part of the URL in the CV.
const DOIS = {
	'bwp-2023-djed': '10.1109/icbc56567.2023.10174901',
	'bwp-2023-stablecoins': '10.1007/978-3-031-48806-1_13',
	'bwp-2021-lifting': '10.1093/logcom/exaa065',
	'bwp-2019-greedy': '10.1007/s10009-017-0459-0',
	'bwp-2019-complexity': '10.1017/s0960129518000476',
	'bwp-2018-para': '10.1007/978-3-319-98797-2_7',
	'bwp-2018-conflict': '10.1007/s10817-017-9408-6',
	'bwp-2017-ontological': '10.1007/978-3-319-45062-9_18',
	'bwp-2017-variants': '10.1007/s11225-016-9700-1',
	'bwp-2017-np': '10.1007/s10703-017-0283-x',
	'bwp-2017-reducing': '10.1093/logcom/exu075',
	'bwp-2017-proceedings': '10.4204/eptcs.262.0',
	'bwp-2015-higher': '10.1007/978-3-319-21768-0_2',
	'bwp-2015-interacting': '10.1007/978-3-319-20297-6_25',
	'bwp-2015-compression': '10.1007/978-3-319-21401-6_24',
	'bwp-2015-implementation': '10.1007/978-3-319-41579-6_24',
	'bwp-2014-automating': '10.3233/978-1-61499-419-0-93',
	'bwp-2014-skeptik': '10.1007/978-3-319-08587-6_29',
	'bwp-2014-proceedings': '10.4204/eptcs.167.0',
	'bwp-2013-compression': '10.1007/978-3-642-40537-2_7',
	'bwp-2013-contextual': '10.1007/978-3-642-35722-0_27',
	'bwp-2013-prooftool': '10.4204/eptcs.118.1',
	'bwp-2012-physics': '10.1016/j.amc.2011.06.058',
	'bwp-2012-ceres': '10.4230/lipics.csl.2012.485',
	'bwp-2011-exploiting': '10.1007/978-3-642-22438-6_18',
	'bwp-2011-compression': '10.1007/978-3-642-22438-6_19',
	'bwp-2010-atomic': '10.1007/978-3-642-17511-4_26',
	'bwp-2010-system': '10.1007/978-3-642-14203-1_36',
	'bwp-2009-clausal': '10.1007/978-3-540-92687-0_15',
	'bwp-2008-herbrand': '10.1007/978-3-540-85110-3_38',
	'bwp-2005-brazilian': '10.1088/0264-9381/22/10/011',
	'bwp-2005-brazilian-b': '10.1142/9789812704030_0248',
	'bwp-2004-brazilian': '10.1088/0264-9381/21/5/011',
	'bwp-2004-can': '10.1088/0264-9381/21/5/020'
};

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
	const url = alive(field('URL')?.replace(/[<>]/g, ''));
	const slug = id.replace('bwp-', '');
	publications.push({
		id,
		slug,
		type,
		topics: topicsOf(id),
		title: block.match(/^- \*\*(.*?)\*\*/)[1],
		authors: authors(field('Authors')),
		venue: clean(field('Venue') ?? ''),
		year: Number(field('Year')),
		url,
		doi: DOIS[id] ?? url?.match(/\/(10\.\d{4,}\/[^?#]+)$/)?.[1],
		pdf: existsSync(`static/publications/${slug}.pdf`),
		pdfSource: PDF_SOURCES[id],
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
	['### Contributed Talks in Conferences and Workshops', 'Contributed']
];
const PODCASTS = [['### Outreach: Podcasts and Twitter Spaces', 'Podcast']];

const parseTalks = ([heading, kind]) =>
	section(heading)
		.split('\n')
		.filter((l) => l.startsWith('- '))
		.map((line) => {
			const m = line.match(/^- \*\*(\d{4})\S*\*\*: (?:\[\*(.+?)\*\]\((.+?)\)|\*(.+?)\*)(?=[.,]? |\.?$)[.,]? ?(.*)$/);
			if (!m) throw new Error(`Cannot parse talk: ${line}`);
			return { year: Number(m[1]), kind, title: m[2] ?? m[4], url: alive(m[3]), event: m[5].replace('Ergoverssary', 'Ergoversary') };
		});
const talks = TALKS.flatMap(parseTalks).sort((a, b) => b.year - a.year);
const podcasts = PODCASTS.flatMap(parseTalks)
	.map((p) => (/^https:\/\/(x|twitter)\.com/.test(p.url) ? { ...p, kind: 'X Space' } : p))
	.sort((a, b) => b.year - a.year);

const write = (name, value) =>
	writeFileSync(`src/lib/data/${name}.json`, JSON.stringify(value, null, '\t') + '\n');

// --- BibTeX ---------------------------------------------------------------

const VENUE_FIELDS = ['journal', 'booktitle', 'school', 'howpublished'];

/** Applies FIXES to an entry, and drops the reminders to self about records that need checking. */
function correct(entry, id) {
	entry = entry.replace(/^ *note *= *\{[^\n]*\bverify full name[^\n]*\},?\n/gm, '');
	const { venue, title } = FIXES[id] ?? {};
	const set = (names, value) => {
		const field = new RegExp(`^( *(?:${names.join('|')}) *= *)\\{.*\\}(,?)$`, 'm');
		if (!field.test(entry)) throw new Error(`No field ${names} in ${id}`);
		entry = entry.replace(field, (_, start, end) => `${start}{${value}}${end}`);
	};
	if (venue) set(VENUE_FIELDS, venue.replace('Ph.D. thesis, ', ''));
	if (title) set(['title'], title.replace('UTXOma', '{UTXOma}'));
	return entry;
}

const entries = new Map();
for (const entry of readFileSync('data/publications.bib', 'utf8').split(/\n(?=@)/)) {
	const id = entry.match(/^@\w+\{([^,]+),/)?.[1];
	// The first of two entries with the same key wins: BibTeX rejects repeated keys.
	if (id && !entries.has(id)) entries.set(id, correct(entry.trim(), id));
}
writeFileSync('static/publications.bib', [...entries.values()].join('\n\n') + '\n');

/** The entry to copy: without abstract, keywords and notes, and with the DOI. */
function citation({ id, doi, slug }) {
	const [head, ...lines] = entries.get(id).split('\n');
	const fields = lines
		.filter((l) => /^ *\w+ *= /.test(l) && !/^ *(abstract|keywords|note|url|doi) *=/.test(l))
		.map((l) => l.replace(/,$/, '').replace(/^ *(\w+) *= */, '  $1 = '));
	if (doi) fields.push(`  doi = {${doi}}`);
	fields.push(`  url = {https://paleo.woltzenlogel.org/publications/${slug}}`);
	return `${head}\n${fields.join(',\n')}\n}`;
}
for (const p of publications) {
	const field = (name) =>
		entries.get(p.id).match(new RegExp(`^ *${name} *= *\\{(.*)\\},?$`, 'm'))?.[1];
	p.container = VENUE_FIELDS.map(field).find(Boolean)?.replace(/[{}\\]/g, '');
	p.volume = field('volume');
	p.number = field('number');
	p.pages = field('pages')?.replace('--', '–');
	p.bibtex = citation(p);
}

write('publications', publications);
write('talks', talks);
write('podcasts', podcasts);
console.log(`${publications.length} publications, ${talks.length} talks, ${podcasts.length} podcasts and X Spaces`);
