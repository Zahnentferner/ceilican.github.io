<script lang="ts">
	import Entry from '#lib/components/Entry.svelte';
	import Section from '#lib/components/Section.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatDate, podcasts, press, pressByLanguage } from '#lib/media.ts';
	import { person } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
</script>

<Seo title="Media" description={tab('/media').description} jsonLd={[person]} />

<div class="page-head">
	<h1>Media</h1>
	<p>
		Podcasts, X Spaces and interviews, and the worldwide press coverage of
		<a href="/publications/2014-automating">my work</a> on the formal verification of Gödel's
		ontological argument using logic-based AI tools: {press.length} known reports in
		{pressByLanguage.length} languages.
	</p>
</div>

<Section title="Podcasts and X Spaces">
	<ul>
		{#each podcasts as p}
			<Entry title={p.title} href={p.url} meta="{p.kind} · {p.year}">{p.event}</Entry>
		{/each}
	</ul>
</Section>

{#each pressByLanguage as [language, code, articles] (language)}
	<Section title="Press in {language}">
		<ul>
			{#each articles as a}
				<Entry
					title={a.title}
					href={a.url}
					lang={code}
					meta={[a.outlet, a.kind, formatDate(a.date)].filter(Boolean).join(' · ')}
				/>
			{/each}
		</ul>
	</Section>
{/each}
