<script lang="ts">
	import { isMine } from '#lib/publications.ts';

	let { authors }: { authors: string[] } = $props();
</script>

{#each authors as author, i}{i ? ', ' : ''}{#if isMine(author)}<strong>{author}</strong
		>{:else}{author}{/if}{/each}

<style>
	strong {
		font-weight: 600;
		color: var(--text);
	}
</style>
