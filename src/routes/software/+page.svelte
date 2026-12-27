<script lang="ts">
	import Entry from '#lib/components/Entry.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { softwareList } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
	import { software } from '#lib/software.ts';
</script>

<Seo title="Software" description={tab('/software').description} jsonLd={softwareList} />

<div class="page-head">
	<h1>Software</h1>
	<p>
		A selection of open source projects. More on
		<a href="https://github.com/Zahnentferner">GitHub</a>, including those of
		<a href="https://github.com/AOSSIE-Org">AOSSIE</a>,
		<a href="https://github.com/StabilityNexus">Stability Nexus</a> and the
		<a href="https://github.com/DjedAlliance">Djed Alliance</a>.
	</p>
</div>

<ul>
	{#each software as s (s.name)}
		<Entry title={s.name} href={s.url} meta={s.languages.join(', ')} text={s.text} />
	{/each}
</ul>
