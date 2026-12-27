<script lang="ts">
	import Authors from '#lib/components/Authors.svelte';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import { pagePath, pageUrl, type Publication } from '#lib/publications.ts';

	let { publication: p }: { publication: Publication } = $props();
</script>

<li>
	<h3><a href={pagePath(p)}>{p.title}</a></h3>
	<p class="authors"><Authors authors={p.authors} /></p>
	<p class="meta">{[p.type, p.venue, p.year].filter(Boolean).join(' · ')}</p>
	<div class="actions">
		{#if p.pdf}<a class="pill" href="{pagePath(p)}#read">Read PDF</a>{/if}
		<CopyButton text={p.bibtex} label="Copy citation" />
		<ShareButton title={p.title} url={pageUrl(p)} />
	</div>
	{#if p.abstract}
		<details>
			<summary>Abstract</summary>
			<p>{p.abstract}</p>
		</details>
	{/if}
</li>

<style>
	li + :global(li) {
		margin-top: 2rem;
	}

	h3 {
		font-size: 1.22rem;
	}

	.authors {
		margin-top: 0.25rem;
		color: var(--text-muted);
	}

	.meta {
		margin-top: 0.15rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.5rem;
	}

	details {
		margin-top: 0.35rem;
	}

	summary {
		width: fit-content;
		color: var(--text-muted);
		font-size: 0.95rem;
		cursor: pointer;
	}

	summary::marker {
		color: var(--accent);
	}

	details p {
		margin-top: 0.4rem;
		padding-left: 1rem;
		border-left: 3px solid var(--accent);
		color: var(--text-muted);
		font-size: 0.98rem;
	}
</style>
