<script lang="ts">
	import Publication from '#lib/components/Publication.svelte';
	import Section from '#lib/components/Section.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { byYear } from '#lib/group.ts';
	import { publications } from '#lib/publications.ts';
	import { publicationList } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
	import { topics } from '#lib/topics.ts';

	const types = ['All', ...new Set(publications.map((p) => p.type))];

	let type = $state('All');
	let topic = $state('All');
	let query = $state('');

	const fold = (s: string) =>
		s
			.normalize('NFD')
			.replace(/\p{M}/gu, '')
			.toLowerCase();

	const shown = $derived.by(() => {
		const words = fold(query).split(/\s+/).filter(Boolean);
		return publications.filter((p) => {
			if (type !== 'All' && p.type !== type) return false;
			if (topic !== 'All' && !p.topics.includes(topic)) return false;
			const text = fold([p.title, ...p.authors, p.venue, p.year].join(' '));
			return words.every((w) => text.includes(w));
		});
	});
</script>

<Seo
	title="Publications"
	description={tab('/publications').description}
	jsonLd={publicationList}
/>

{#snippet filter(label: string, options: string[], selected: string, select: (o: string) => void)}
	<div class="filter" role="group" aria-label="Filter by {label.toLowerCase()}">
		<span class="meta">{label}</span>
		{#each options as option (option)}
			<button class="pill" aria-pressed={selected === option} onclick={() => select(option)}>
				{option}
			</button>
		{/each}
	</div>
{/snippet}

<div class="page-head">
	<h1>Publications</h1>
	<p>
		Some of my blockchain papers appear under the pseudonym J. Zahnentferner. See also
		<a href="https://scholar.google.com/citations?user=m8dFEawAAAAJ">Google Scholar</a> and
		<a href="https://dblp.org/pers/hd/p/Paleo:Bruno_Woltzenlogel">DBLP</a>, or download the
		<a href="/publications.bib" download>BibTeX file</a> of all publications.
	</p>
</div>

<div class="controls">
	<input type="search" bind:value={query} placeholder="Search title, author, venue" aria-label="Search publications" />
	{@render filter('Topic', ['All', ...topics.map((t) => t.name)], topic, (t) => (topic = t))}
	{@render filter('Type', types, type, (t) => (type = t))}
	{#if topic !== 'All'}
		<p class="about">{topics.find((t) => t.name === topic)?.text}</p>
	{/if}
	<p class="meta" aria-live="polite">{shown.length} of {publications.length}</p>
</div>

{#each byYear(shown) as [year, items] (year)}
	<Section title={String(year)}>
		<ul>
			{#each items as publication (publication.id)}
				<Publication {publication} />
			{/each}
		</ul>
	</Section>
{:else}
	<p>No publications match. Try another word, topic or type.</p>
{/each}

<style>
	.controls {
		display: grid;
		gap: 1rem;
		padding-bottom: 2rem;
	}

	input {
		width: 100%;
		max-width: 30rem;
		padding: 0.6rem 0.9rem;
		border: 1px solid var(--text-dim);
		border-radius: 6px;
		background: var(--surface);
		color: var(--text);
		font: inherit;
	}

	input::placeholder {
		color: var(--text-dim);
	}

	.filter {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter .meta {
		width: 3.2rem;
	}

	.about {
		max-width: 42rem;
		padding-left: 1rem;
		border-left: 3px solid var(--accent);
		color: var(--text-muted);
	}
</style>
