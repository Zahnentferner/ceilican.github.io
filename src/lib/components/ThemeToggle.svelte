<script lang="ts">
	import { onMount } from 'svelte';

	let dark = $state(false);

	onMount(() => {
		const system = matchMedia('(prefers-color-scheme: dark)');
		const read = () => {
			const saved = document.documentElement.dataset.theme;
			dark = saved ? saved === 'dark' : system.matches;
		};
		read();
		system.addEventListener('change', read);
		return () => system.removeEventListener('change', read);
	});

	function toggle() {
		dark = !dark;
		const theme = dark ? 'dark' : 'light';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Storage can be blocked; the choice then lasts until the page is reloaded.
		}
	}
</script>

<button type="button" onclick={toggle} aria-label="Dark mode" aria-pressed={dark} title="Switch between light and dark mode">
	<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
		{#if dark}
			<circle cx="12" cy="12" r="4.5" fill="currentColor" />
			<path
				d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
			/>
		{:else}
			<path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11z" fill="currentColor" />
		{/if}
	</svg>
</button>

<style>
	button {
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		flex-shrink: 0;
		border: 1px solid var(--border);
		border-radius: 50%;
		background: none;
		color: var(--text);
		cursor: pointer;
	}

	button:hover {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--on-accent);
	}
</style>
