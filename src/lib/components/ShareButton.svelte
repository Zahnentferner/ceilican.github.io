<script lang="ts">
	let { title, url, label = 'Share' }: { title: string; url: string; label?: string } = $props();

	let status = $state('');
	let timer: ReturnType<typeof setTimeout>;

	/** Opens the share sheet of the device, or copies the link where there is none. */
	async function share() {
		if (navigator.share) {
			try {
				return await navigator.share({ title, url });
			} catch (error) {
				if ((error as Error).name === 'AbortError') return;
			}
		}
		try {
			await navigator.clipboard.writeText(url);
			status = 'Link copied';
		} catch {
			status = 'Copying failed';
		}
		clearTimeout(timer);
		timer = setTimeout(() => (status = ''), 2000);
	}
</script>

<button class="pill" type="button" onclick={share}><span aria-live="polite">{status || label}</span></button>
