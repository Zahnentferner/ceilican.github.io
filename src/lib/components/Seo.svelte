<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';

	type Props = { title?: string; description: string; jsonLd?: object[] };
	let { title, description, jsonLd = [] }: Props = $props();

	const fullTitle = $derived(title ? `${title} | ${site.name}` : site.name);
	const url = $derived(site.url + page.url.pathname);
	const image = `${site.url}/og.png`;

	const graph = $derived([
		...jsonLd,
		...(title
			? [
					{
						'@type': 'BreadcrumbList',
						itemListElement: [
							{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
							{ '@type': 'ListItem', position: 2, name: title, item: url }
						]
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

	<meta property="og:type" content={title ? 'website' : 'profile'} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Portrait and name of {site.name}" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	{@html `<script type="application/ld+json">${json}</` + 'script>'}
</svelte:head>
