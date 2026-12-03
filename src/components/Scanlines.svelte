<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/scroll';

	/* Overlay CRT: scanlines statis + garis scan berjalan. Nonaktif saat reduced-motion. */
	let reduced = $state(false);
	onMount(() => {
		reduced = prefersReducedMotion();
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onChange = () => (reduced = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});
</script>

{#if !reduced}
	<div aria-hidden="true" class="pointer-events-none fixed inset-0 z-[14]">
		<div class="scanlines absolute inset-0"></div>
		<div class="scan-bar"></div>
	</div>
{/if}
