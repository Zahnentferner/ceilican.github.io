<script lang="ts">
	import { onMount } from 'svelte';
	import type { PDFViewer } from 'pdfjs-dist/web/pdf_viewer.mjs';

	let { src, title }: { src: string; title: string } = $props();

	let reader: HTMLElement;
	let container: HTMLDivElement;
	let viewer: PDFViewer | undefined;
	let page = $state(1);
	let pages = $state(0);
	let failed = $state(false);

	onMount(() => {
		const abort = new AbortController();
		let destroy = () => {};

		(async () => {
			const pdfjs = await import('pdfjs-dist');
			// pdf_viewer.mjs expects the library as a global.
			Object.assign(globalThis, { pdfjsLib: pdfjs });
			const [{ EventBus, PDFLinkService, PDFViewer }, worker] = await Promise.all([
				import('pdfjs-dist/web/pdf_viewer.mjs'),
				import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
				import('pdfjs-dist/web/pdf_viewer.css')
			]);
			if (abort.signal.aborted) return;
			pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

			const eventBus = new EventBus();
			const linkService = new PDFLinkService({ eventBus, externalLinkTarget: 2 });
			const instance = new PDFViewer({ container, eventBus, linkService });
			linkService.setViewer(instance);
			eventBus.on('pagesinit', () => (instance.currentScaleValue = 'page-width'));
			eventBus.on('pagechanging', (e: { pageNumber: number }) => (page = e.pageNumber));

			const task = pdfjs.getDocument({ url: src, wasmUrl: '/pdfjs/' });
			destroy = () => void task.destroy();
			const document = await task.promise;
			if (abort.signal.aborted) return;
			instance.setDocument(document);
			linkService.setDocument(document);
			viewer = instance;
			pages = document.numPages;
		})().catch((error) => {
			if (abort.signal.aborted) return;
			console.error(error);
			failed = true;
		});

		return () => {
			abort.abort();
			destroy();
		};
	});

	const go = (to: number) => viewer && (viewer.currentPageNumber = Math.min(Math.max(to, 1), pages));
	const fullscreen = () =>
		document.fullscreenElement ? document.exitFullscreen() : reader.requestFullscreen?.();
</script>

<section class="reader" bind:this={reader} aria-label="PDF reader: {title}">
	<div class="toolbar">
		<button class="pill" onclick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">←</button>
		<span class="meta">{pages ? `${page} / ${pages}` : failed ? '' : 'Loading'}</span>
		<button class="pill" onclick={() => go(page + 1)} disabled={page >= pages} aria-label="Next page">→</button>
		<button class="pill" onclick={() => viewer?.decreaseScale()} disabled={!pages} aria-label="Zoom out">−</button>
		<button class="pill" onclick={() => viewer?.increaseScale()} disabled={!pages} aria-label="Zoom in">+</button>
		<button class="pill" onclick={fullscreen} disabled={!pages}>Full screen</button>
	</div>
	<div class="frame">
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (lets the keyboard scroll the document) -->
		<div class="container" bind:this={container} tabindex="0" role="document" aria-label={title}>
			<div class="pdfViewer"></div>
		</div>
		{#if failed}
			<p class="message">The reader could not open this PDF. <a href={src}>Open the file</a> instead.</p>
		{/if}
		<noscript><p class="message"><a href={src}>Open the PDF</a></p></noscript>
	</div>
</section>

<style>
	.reader {
		display: flex;
		flex-direction: column;
		height: min(85vh, 70rem);
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		overflow: hidden;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid var(--border);
	}

	.toolbar .meta {
		min-width: 5rem;
		text-align: center;
	}

	button:disabled {
		opacity: 0.4;
		cursor: default;
	}

	.frame {
		position: relative;
		flex: 1;
		background: light-dark(#e6e2d6, #0e0d09);
	}

	.container {
		position: absolute;
		inset: 0;
		overflow: auto;
		/* pdf.js measures its pages with content-box. */
		line-height: normal;
	}

	.container :global(*) {
		box-sizing: content-box;
	}

	.message {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		padding: 1rem;
	}
</style>
