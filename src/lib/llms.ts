import { education } from '#lib/education.ts';
import { organizations } from '#lib/organizations.ts';
import { publications } from '#lib/publications.ts';
import { profiles, site, tabs } from '#lib/site.ts';
import { software } from '#lib/software.ts';
import { talks } from '#lib/talks.ts';
import { topics } from '#lib/topics.ts';

const link = (title: string, url?: string) => (url ? `[${title}](${url})` : title);
const lines = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

const intro = `# ${site.name}

> ${site.tagline} Founder and Director of AOSSIE, and Founder and Director of R&D of Stability Nexus.

Contact: ${site.email}. Some of the blockchain papers appear under the pseudonym J. Zahnentferner.`;

const elsewhere = `## Profiles

${lines(profiles.map((p) => link(p.label, p.url)))}`;

/** Short index, following https://llmstxt.org. */
export const summary = `${intro}

## Pages

${lines(tabs.map((t) => `${link(t.label, site.url + t.path)}: ${t.description}`))}

## Data

- [Full content as Markdown](${site.url}/llms-full.txt): everything on this site in one file
- [BibTeX file](${site.url}/publications.bib): bibliography with abstracts and keywords

${elsewhere}
`;

export const full = `${intro}

${elsewhere}

## Research topics

${lines(topics.map((t) => `**${t.name}**: ${t.text}`))}

## Organizations

${organizations
	.map(
		(o) =>
			`### ${link(o.name, o.url)}\n\n` +
			lines(o.roles.map((r) => `${r.role} (${r.years})${r.text ? `: ${r.text}` : ''}`))
	)
	.join('\n\n')}

## Education

${lines(education.map((e) => `${e.degree} (${e.years}): ${e.text}`))}

## Software

${lines(software.map((s) => `${link(s.name, s.url)} (${s.languages.join(', ')}): ${s.text}`))}

## Publications

${publications
	.map((p) => {
		const facts = [p.type, p.venue, p.year, p.topics.length && `topic: ${p.topics.join(', ')}`];
		return (
			`### ${link(p.title, p.url)}\n\n${p.authors.join(', ')}. ${facts.filter(Boolean).join('. ')}.` +
			(p.abstract ? `\n\n${p.abstract}` : '')
		);
	})
	.join('\n\n')}

## Talks

${lines(talks.map((t) => `${t.year}, ${t.kind}: ${link(t.title, t.url)}. ${t.event}`))}
`;
