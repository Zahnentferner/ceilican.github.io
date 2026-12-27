<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { organizations } from '#lib/organizations.ts';
	import { person } from '#lib/schema.ts';
	import { tab } from '#lib/site.ts';
</script>

<Seo title="Organizations" description={tab('/organizations').description} jsonLd={[person]} />

<div class="page-head">
	<h1>Organizations</h1>
</div>

{#each organizations as { name, url, roles } (name)}
	<section>
		<h2>{#if url}<a href={url}>{name}</a>{:else}{name}{/if}</h2>
		<ul>
			{#each roles as { role, years, text } (years)}
				<li>
					<h3>{role}</h3>
					<p class="meta">{years}</p>
					{#if text}<p class="text">{text}</p>{/if}
				</li>
			{/each}
		</ul>
	</section>
{/each}

<style>
	section {
		display: grid;
		grid-template-columns: 17rem minmax(0, 1fr);
		gap: 0.75rem 2.5rem;
		padding-block: 1.75rem;
		border-top: 1px solid var(--border);
	}

	h2 {
		font-size: 1.4rem;
	}

	h3 {
		font-family: var(--sans);
		font-size: 1.0625rem;
		font-weight: 600;
	}

	li + li {
		margin-top: 1.25rem;
	}

	.text {
		margin-top: 0.3rem;
		color: var(--text-muted);
	}

	@media (max-width: 46rem) {
		section {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
