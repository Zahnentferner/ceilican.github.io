<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { home } from '#lib/schema.ts';
	import { site, tabs } from '#lib/site.ts';
</script>

<Seo
	description="{site.tagline} Founder of AOSSIE and Stability Nexus."
	jsonLd={home}
/>

<div class="hero">
	<img src="/portrait.jpg" width="360" height="400" alt="Portrait of {site.name}" fetchpriority="high" />
	<div>
		<h1>{site.name}</h1>
		<p class="roles">{site.roles.join(', ')}.</p>
		<p class="fields">{site.fields.join(', ')}.</p>
	</div>
</div>

<ul class="tabs">
	{#each tabs as { path, label, summary } (path)}
		<li>
			<a href={path}>
				<span class="label">{label}</span>
				<span class="summary">{summary}</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.hero {
		display: grid;
		grid-template-columns: 12rem minmax(0, 1fr);
		gap: 2.5rem;
		align-items: center;
		padding-block: 3.5rem;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 4px;
		border-bottom: 6px solid var(--accent);
	}

	.roles {
		margin-top: 0.9rem;
		font-family: var(--serif);
		font-size: 1.4rem;
		line-height: 1.35;
	}

	.fields {
		margin-top: 0.8rem;
		color: var(--text-muted);
	}

	.tabs {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
		gap: 1rem;
	}

	.tabs a {
		display: block;
		height: 100%;
		padding: 1.25rem 1.4rem;
		border: 1px solid var(--border);
		border-left: 5px solid var(--accent);
		border-radius: 6px;
		background: var(--surface);
		color: var(--text);
		text-decoration: none;
	}

	.tabs a:hover {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--on-accent);
	}

	.label {
		display: block;
		font-family: var(--serif);
		font-size: 1.6rem;
		line-height: 1.2;
	}

	.summary {
		display: block;
		margin-top: 0.25rem;
		color: var(--text-muted);
	}

	.tabs a:hover .summary {
		color: inherit;
	}

	@media (max-width: 46rem) {
		.hero {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.75rem;
			padding-block: 2rem;
		}

		img {
			width: 9rem;
		}
	}
</style>
