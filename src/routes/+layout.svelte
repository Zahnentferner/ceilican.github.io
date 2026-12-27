<script lang="ts">
	import '@fontsource-variable/eb-garamond/wght.css';
	import '@fontsource-variable/eb-garamond/wght-italic.css';
	import '@fontsource-variable/source-sans-3/wght.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import '../app.css';
	import { page } from '$app/state';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { profiles, site, tabs } from '#lib/site.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const links = [{ path: '/', label: 'Home' }, ...tabs];
</script>

<a class="skip" href="#main">Skip to content</a>

<header>
	<div class="wrap bar">
		<nav aria-label="Main">
			{#each links as { path, label } (path)}
				<a href={path} aria-current={page.url.pathname === path ? 'page' : undefined}>{label}</a>
			{/each}
		</nav>
		<ThemeToggle />
	</div>
</header>

<main id="main" class="wrap">
	{@render children()}
</main>

<footer>
	<div class="wrap">
		<span>{site.name}</span>
		<ul>
			<li><a class="pill" href="mailto:{site.email}">Email</a></li>
			{#each profiles as { label, url } (url)}
				<li><a class="pill" href={url} rel="me">{label}</a></li>
			{/each}
		</ul>
	</div>
</footer>

<style>
	.skip {
		position: absolute;
		left: -100vw;
		z-index: 20;
		padding: 0.5rem 1rem;
		background: var(--accent);
		color: var(--on-accent);
	}

	.skip:focus {
		left: 1rem;
		top: 0.5rem;
	}

	header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: var(--surface);
		border-bottom: 1px solid var(--border);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		column-gap: clamp(1rem, 3vw, 1.9rem);
	}

	nav a {
		padding-block: 0.85rem;
		border-bottom: 3px solid transparent;
		color: var(--text-muted);
		text-decoration: none;
	}

	nav a:hover,
	nav a[aria-current] {
		background: none;
		border-color: var(--accent);
		color: var(--text);
	}

	/* The tabs wrap onto several rows here, too tall to keep on screen. */
	@media (max-width: 46rem) {
		header {
			position: static;
		}

		.bar {
			align-items: start;
			padding-block: 0.6rem;
		}

		nav a {
			padding-block: 0.45rem;
		}
	}

	main {
		min-height: 75vh;
		padding-bottom: 3rem;
	}

	footer {
		border-top: 1px solid var(--border);
		background: var(--surface);
		color: var(--text-muted);
	}

	footer .wrap {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 2rem;
		padding-block: 1.75rem;
	}

	footer ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
</style>
