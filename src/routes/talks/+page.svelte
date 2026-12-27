<script lang="ts">
	import Entry from '#lib/components/Entry.svelte';
	import Section from '#lib/components/Section.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { byYear } from '#lib/group.ts';
	import { person } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
	import { talks } from '#lib/talks.ts';
</script>

<Seo title="Talks" description={tab('/talks').description} jsonLd={[person]} />

<div class="page-head">
	<h1>Talks</h1>
	<p>Conference and seminar talks, podcasts and interviews. Linked titles lead to a recording or slides.</p>
</div>

{#each byYear(talks) as [year, items] (year)}
	<Section title={String(year)}>
		<ul>
			{#each items as talk}
				<Entry title={talk.title} href={talk.url} meta={talk.kind}>{talk.event}</Entry>
			{/each}
		</ul>
	</Section>
{/each}
