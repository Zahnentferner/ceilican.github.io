<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';

	type Props = {
		title?: string;
		description: string;
		jsonLd?: object[];
		/** Open Graph type */
		type?: string;
		/** Social image, 1200 × 630, with its description. */
		image?: { path: string; alt: string };
		/** Page between the home page and this one. */
		parent?: { title: string; path: string };
		/** Extra head elements */
		children?: Snippet;
	};
	let {
		title,
		description,
		jsonLd = [],
		type,
		image = { path: '/og.png', alt: `Portrait and name of ${site.name}` },
		parent,
		children
	}: Props = $props();

	const fullTitle = $derived(title ? `${title} | ${site.name}` : site.name);
	const url = $derived(site.url + page.url.pathname);
	const imageUrl = $derived(site.url + image.path);
	const trail = $derived([
		{ title: 'Home', path: '/' },
		...(parent ? [parent] : []),
		...(title ? [{ title, path: page.url.pathname }] : [])
	]);

	const graph = $derived([
		...jsonLd,
		...(title
			? [
					{
						'@type': 'BreadcrumbList',
						itemListElement: trail.map((t, i) => ({
							'@type': 'ListItem',
							position: i + 1,
							name: t.title,
							item: site.url + t.path
						}))
					}
				]
			: [])
	]);
	const json = $derived(
		JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta name="author" content={site.name} />
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
	<link rel="canonical" href={url} />
	<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI agents" />

	<meta property="og:type" content={type ?? (title ? 'website' : 'profile')} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={image.alt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	{@html `<script type="application/ld+json">${json}</` + 'script>'}
	{@render children?.()}
</svelte:head>
