<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<section>
	<h2>{title}</h2>
	<div class="content">{@render children()}</div>
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 12rem minmax(0, 1fr);
		gap: 1rem 2.5rem;
		padding-block: 2.25rem;
		border-top: 1px solid var(--border);
	}

	h2 {
		position: sticky;
		top: 5rem;
		align-self: start;
	}

	@media (max-width: 46rem) {
		section {
			grid-template-columns: minmax(0, 1fr);
		}

		h2 {
			position: static;
		}
	}
</style>
