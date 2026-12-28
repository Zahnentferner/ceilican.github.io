export const site = {
	url: 'https://paleo.woltzenlogel.org',
	name: 'Dr. Bruno Woltzenlogel Paleo',
	email: 'bruno@aossie.org',
	/** Used in page metadata and llms.txt; the home page shows roles and fields. */
	tagline:
		'Logician and computer scientist working on automated reasoning, proof theory and formally verified blockchain protocols.',
	roles: ['Father', 'Founder', 'Logician', 'Engineer', 'Scientist', 'Manager'],
	fields: [
		'Logics (Higher-Order, Modal, Probabilistic)',
		'Proof Theory',
		'Automated Reasoning',
		'Formal Methods',
		'SAT and SMT',
		'Artificial Intelligence',
		'Astrophysics',
		'Philosophy',
		'Theology',
		'FinTech',
		'Digital Assets',
		'Cryptocurrencies',
		'Stablecoins',
		'Blockchains',
		'Distributed Ledger Technologies',
		'Decentralization and Autonomy'
	]
};

export const profiles = [
	{ label: 'Telegram', url: 'https://t.me/Zahnentferner' },
	{ label: 'GitHub', url: 'https://github.com/Zahnentferner' },
	{ label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=m8dFEawAAAAJ' },
	{ label: 'DBLP', url: 'https://dblp.org/pers/hd/p/Paleo:Bruno_Woltzenlogel' },
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/brunowp' }
];

/** Every page except the home page. Drives the tabs, home buttons, sitemap and llms.txt. */
export const tabs = [
	{
		path: '/publications',
		label: 'Publications',
		summary: 'Books, articles, papers and preprints',
		description:
			'Books, articles, papers and preprints by Dr. Bruno Woltzenlogel Paleo on stablecoins, blockchain ledgers, automated reasoning, proof theory and computational metaphysics.'
	},
	{
		path: '/talks',
		label: 'Talks',
		summary: 'Conferences, workshops and seminars',
		description:
			'Invited talks, seminars and conference talks by Dr. Bruno Woltzenlogel Paleo, with links to recordings and slides.'
	},
	{
		path: '/media',
		label: 'Media',
		summary: 'Podcasts, X Spaces, radio and press',
		description:
			"Podcasts, X Spaces and interviews with Dr. Bruno Woltzenlogel Paleo, and press coverage of the computer verification of Gödel's ontological argument."
	},
	{
		path: '/software',
		label: 'Software',
		summary: 'Stablecoins, theorem provers and more',
		description:
			'Open source software by Dr. Bruno Woltzenlogel Paleo: the Djed stablecoin, the Scavenger theorem prover, the Skeptik proof compressor and more.'
	},
	{
		path: '/organizations',
		label: 'Organizations',
		summary: 'Founded, led and worked at',
		description:
			'Organizations that Dr. Bruno Woltzenlogel Paleo founded, led or worked at, including AOSSIE, Stability Nexus, Input Output (Cardano), the Australian National University and INRIA.'
	},
	{
		path: '/education',
		label: 'Education',
		summary: 'Vienna, Dresden and ITA',
		description:
			'Degrees of Dr. Bruno Woltzenlogel Paleo: Ph.D. in Computer Science from the Vienna University of Technology, two M.Sc. degrees and an engineering degree.'
	}
];

export const tab = (path: string) => tabs.find((t) => t.path === path)!;
