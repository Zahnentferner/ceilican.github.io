<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} | Dr. Bruno Woltzenlogel Paleo</title><meta name="robots" content="noindex" /></svelte:head>

<div class="page-head">
	<h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
	<p><a href="/">Go to the home page</a></p>
</div>
