<script lang="ts">
	import Authors from '#lib/components/Authors.svelte';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import PdfReader from '#lib/components/PdfReader.svelte';
	import Section from '#lib/components/Section.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import ShareButton from '#lib/components/ShareButton.svelte';
	import {
		pagePath,
		pageUrl,
		pdfPath,
		recordUrl,
		reference,
		shorten
	} from '#lib/publications.ts';
	import { publicationPage } from '#lib/schema.ts';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const p = $derived(data.publication);
	const record = $derived(recordUrl(p));
	const description = $derived(
		shorten(p.abstract ?? `${p.authors.join(', ')}. ${[p.venue, p.year].filter(Boolean).join(', ')}.`, 200)
	);
	const pages = $derived(p.pages?.split('–') ?? []);
	const containerTag = $derived(
		{
			Journal: 'citation_journal_title',
			Conference: 'citation_conference_title',
			Chapter: 'citation_inbook_title',
			Thesis: 'citation_dissertation_institution',
			Report: 'citation_technical_report_institution'
		}[p.type]
	);
</script>

<Seo
	title={p.title}
	{description}
	type="article"
	image={{ path: `/og/${p.slug}.png`, alt: `${p.title}, by ${p.authors.join(', ')}` }}
	parent={{ title: 'Publications', path: '/publications' }}
	jsonLd={publicationPage(p)}
>
	<!-- Read by Google Scholar, Zotero and other reference managers. -->
	<meta name="citation_title" content={p.title} />
	{#each p.authors.filter((a) => a !== 'et al.') as author}
		<meta name="citation_author" content={author} />
	{/each}
	<meta name="citation_publication_date" content={String(p.year)} />
	{#if containerTag && p.container}<meta name={containerTag} content={p.container} />{/if}
	{#if p.volume}<meta name="citation_volume" content={p.volume} />{/if}
	{#if p.number}<meta name="citation_issue" content={p.number} />{/if}
	{#if pages[0]}<meta name="citation_firstpage" content={pages[0]} />{/if}
	{#if pages[1]}<meta name="citation_lastpage" content={pages[1]} />{/if}
	{#if p.doi}<meta name="citation_doi" content={p.doi} />{/if}
	<meta name="citation_abstract_html_url" content={pageUrl(p)} />
	{#if p.pdf}<meta name="citation_pdf_url" content={site.url + pdfPath(p)} />{/if}
	<meta property="article:published_time" content={String(p.year)} />
	<link rel="alternate" type="application/x-bibtex" href="{pagePath(p)}.bib" />
	<link rel="alternate" type="text/markdown" href="{pagePath(p)}.md" />
</Seo>

<article>
	<div class="page-head">
		<a href="/publications">All publications</a>
		<h1>{p.title}</h1>
		<p class="authors"><Authors authors={p.authors} /></p>
		<p class="meta">{[p.type, p.venue, p.year].filter(Boolean).join(' · ')}</p>
		<div class="actions">
			{#if p.pdf}<a class="pill" href={pdfPath(p)} download="{p.slug}.pdf">Download PDF</a>{/if}
			{#if p.pdfSource}<a class="pill" href={p.pdfSource}>Open PDF at its source</a>{/if}
			{#if record && record !== p.pdfSource}<a class="pill" href={record}>Publisher or archive page</a>{/if}
			<CopyButton text={p.bibtex} label="Copy BibTeX" />
			<ShareButton title={p.title} url={pageUrl(p)} />
		</div>
	</div>

	{#if p.abstract}
		<Section title="Abstract"><p>{p.abstract}</p></Section>
	{/if}

	<Section title="Cite">
		<p class="reference">{reference(p)}</p>
		<pre>{p.bibtex}</pre>
		<div class="actions">
			<CopyButton text={p.bibtex} label="Copy BibTeX" />
			<CopyButton text={reference(p)} label="Copy as text" />
			<a class="pill" href="{pagePath(p)}.bib" download>Download .bib</a>
		</div>
	</Section>

	<div id="read">
		{#if p.pdf}
			{#key p.slug}<PdfReader src={pdfPath(p)} title={p.title} />{/key}
		{:else}
			<Section title="PDF">
				<p>
					{#if p.pdfSource}
						<a href={p.pdfSource}>Read the PDF at its source</a>.
					{:else}
						No PDF is available here yet.
						<a href="mailto:{site.email}?subject={encodeURIComponent(`PDF request: ${p.title}`)}">
							Ask me for a copy
						</a>.
					{/if}
				</p>
			</Section>
		{/if}
	</div>
</article>

<style>
	h1 {
		margin-top: 1rem;
		font-size: clamp(1.9rem, 4.5vw, 2.7rem);
	}

	.page-head .meta {
		margin-top: 0.3rem;
		color: var(--text-dim);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1.25rem;
	}

	.reference {
		overflow-wrap: anywhere;
	}

	pre {
		margin-top: 1rem;
		padding: 1rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		font-family: var(--mono);
		font-size: 0.8rem;
		line-height: 1.6;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}

	#read {
		scroll-margin-top: 4.5rem;
	}
</style>
