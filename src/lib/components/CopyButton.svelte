<script lang="ts">
	let { text, label }: { text: string; label: string } = $props();

	let status = $state('');
	let timer: ReturnType<typeof setTimeout>;

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			status = 'Copied';
		} catch {
			status = 'Copying failed';
		}
		clearTimeout(timer);
		timer = setTimeout(() => (status = ''), 2000);
	}
</script>

<button class="pill" type="button" onclick={copy}><span aria-live="polite">{status || label}</span></button>
