<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		/** Language of the title, if it is not English. */
		lang?: string;
		href?: string;
		meta?: string;
		text?: string;
		children?: Snippet;
	};
	let { title, lang, href, meta, text, children }: Props = $props();
</script>

<li>
	<h3 {lang}>{#if href}<a {href}>{title}</a>{:else}{title}{/if}</h3>
	{#if meta}<p class="meta">{meta}</p>{/if}
	{#if text}<p class="body">{text}</p>{:else if children}<p class="body">{@render children()}</p>{/if}
</li>

<style>
	li + :global(li) {
		margin-top: 1.5rem;
	}

	.meta {
		margin-top: 0.2rem;
	}

	.body {
		margin-top: 0.35rem;
		color: var(--text-muted);
	}
</style>
