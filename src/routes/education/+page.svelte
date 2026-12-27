<script lang="ts">
	import Entry from '#lib/components/Entry.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { education } from '#lib/education.ts';
	import { person } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
</script>

<Seo title="Education" description={tab('/education').description} jsonLd={[person]} />

<div class="page-head">
	<h1>Education</h1>
</div>

<ul>
	{#each education as e (e.degree)}
		<Entry title={e.degree} meta={e.years} text={e.text} />
	{/each}
</ul>
