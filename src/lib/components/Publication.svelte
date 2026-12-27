<script lang="ts">
	import type { Publication } from '#lib/publications.ts';

	let { publication: p }: { publication: Publication } = $props();

	const mine = new Set(['Bruno Woltzenlogel Paleo', 'J. Zahnentferner']);
</script>

<li>
	<h3>{#if p.url}<a href={p.url}>{p.title}</a>{:else}{p.title}{/if}</h3>
	<p class="authors">
		{#each p.authors as author, i}{i ? ', ' : ''}{#if mine.has(author)}<strong>{author}</strong
				>{:else}{author}{/if}{/each}
	</p>
	<p class="meta">{[p.type, p.venue, p.year].filter(Boolean).join(' · ')}</p>
	{#if p.abstract}
		<details>
			<summary>Abstract</summary>
			<p>{p.abstract}</p>
		</details>
	{/if}
</li>

<style>
	li + :global(li) {
		margin-top: 1.6rem;
	}

	h3 {
		font-size: 1.22rem;
	}

	.authors {
		margin-top: 0.25rem;
		color: var(--text-muted);
	}

	strong {
		font-weight: 600;
		color: var(--text);
	}

	.meta {
		margin-top: 0.15rem;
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
