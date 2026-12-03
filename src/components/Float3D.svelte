<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/scroll';

	/**
	 * Float3D (port) — ornamen wireframe 3D melayang, murni CSS preserve-3d.
	 * Disembunyikan total untuk prefers-reduced-motion.
	 */
	let {
		variant = 'rings',
		size = 96,
		class: className = ''
	}: { variant?: 'rings' | 'cube'; size?: number; class?: string } = $props();

	let reduce = $state(false);
	onMount(() => {
		reduce = prefersReducedMotion();
	});

	const half = $derived(size / 2);
	const faces = $derived([
		`rotateY(0deg) translateZ(${half}px)`,
		`rotateY(90deg) translateZ(${half}px)`,
		`rotateY(180deg) translateZ(${half}px)`,
		`rotateY(270deg) translateZ(${half}px)`,
		`rotateX(90deg) translateZ(${half}px)`,
		`rotateX(-90deg) translateZ(${half}px)`
	]);
	const ring =
		'absolute inset-0 rounded-full border-2 border-primary-400/35 shadow-[0_0_16px_rgba(45,212,191,0.12)]';
</script>

{#if !reduce}
	<div
		aria-hidden="true"
		class="pointer-events-none select-none {className}"
		style="perspective: {size * 4}px;"
	>
		{#if variant === 'cube'}
			<div class="animate-3d-spin relative" style="width:{size}px; height:{size}px; transform-style: preserve-3d;">
				{#each faces as f (f)}
					<div
						aria-hidden="true"
						class="absolute inset-0 rounded-md border border-primary-400/40 bg-primary-400/[0.04] shadow-[inset_0_0_18px_rgba(45,212,191,0.06)]"
						style="transform: {f};"
					></div>
				{/each}
			</div>
		{:else}
			<div class="animate-3d-spin relative" style="width:{size}px; height:{size}px; transform-style: preserve-3d;">
				<div class="{ring} border-primary-400/45" style="transform: rotateX(72deg);"></div>
				<div class="{ring} border-indigo-400/40" style="transform: rotateY(58deg);"></div>
				<div class="{ring} border-primary-400/25" style="transform: rotateY(122deg) rotateZ(24deg);"></div>
				<div class="{ring} border-teal-400/30" style="transform: rotateX(-70deg) rotateY(20deg);"></div>
				<div
					class="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-primary-400/70 shadow-[0_0_14px_rgba(45,212,191,0.9)]"
					style="transform: translate(-50%, -50%) translateZ(0);"
				></div>
			</div>
		{/if}
	</div>
{/if}
