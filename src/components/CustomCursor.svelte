<script lang="ts">
	import { onMount } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { prefersReducedMotion } from '$lib/scroll';

	/**
	 * Pointer "Normal+" (port): kursor bawaan TETAP tampil; satu ring tipis
	 * teal mengikuti mouse dengan spring longgar. Hover interaktif: ring
	 * membesar 1,5x sambil memudar; klik: menyusut ke 0,85x. Hanya pointer
	 * halus & non-reduced-motion. Spring framer → svelte/motion Spring.
	 */
	let enabled = $state(false);
	let hovering = $state(false);
	let pressed = $state(false);

	const ringX = new Spring(-100, { stiffness: 260, damping: 26, precision: 0.01 });
	const ringY = new Spring(-100, { stiffness: 260, damping: 26, precision: 0.01 });
	const smoothScale = new Spring(1, { stiffness: 300, damping: 24, precision: 0.001 });
	const smoothOpacity = new Spring(1, { stiffness: 300, damping: 28, precision: 0.001 });

	$effect(() => {
		smoothScale.target = pressed ? 0.85 : hovering ? 1.5 : 1;
		smoothOpacity.target = hovering && !pressed ? 0.55 : 1;
	});

	onMount(() => {
		enabled = !prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches;
		if (!enabled) return;
		let hoveringNow = false;
		const onMove = (e: MouseEvent) => {
			ringX.target = e.clientX;
			ringY.target = e.clientY;
			const target = e.target as HTMLElement | null;
			const interactive = !!target?.closest?.('a, button, [data-cursor], [role="button"]');
			if (interactive !== hoveringNow) {
				hoveringNow = interactive;
				hovering = interactive;
			}
		};
		const onDown = () => (pressed = true);
		const onUp = () => (pressed = false);
		window.addEventListener('mousemove', onMove, { passive: true });
		window.addEventListener('mousedown', onDown);
		window.addEventListener('mouseup', onUp);
		return () => {
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('mousedown', onDown);
			window.removeEventListener('mouseup', onUp);
		};
	});
</script>

{#if enabled}
	<div
		aria-hidden="true"
		class="cursor-ring pointer-events-none fixed left-0 top-0 z-[95]"
		style="transform: translate({ringX.current}px, {ringY.current}px) translate(-50%, -50%) scale({smoothScale.current}); opacity: {smoothOpacity.current};"
	></div>
{/if}
