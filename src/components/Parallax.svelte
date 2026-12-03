<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { elementProgress, pageProgress, mapRange, prefersReducedMotion } from '$lib/scroll';

	/**
	 * Parallax (port) — lapisan kedalaman digerakkan progress scroll:
	 * posisi, rotasi, skala, opacity, masing-masing disaring spring
	 * (svelte/motion Spring menggantikan useSpring framer-motion).
	 */
	let {
		children,
		speed = 60,
		rotate = 0,
		scale = 1,
		fade = false,
		horizontal = false,
		class: className = '',
		global: useGlobal = false
	}: {
		children?: Snippet;
		speed?: number;
		rotate?: number;
		scale?: number;
		fade?: boolean;
		horizontal?: boolean;
		class?: string;
		global?: boolean;
	} = $props();

	let el: HTMLDivElement | null = $state(null);
	const localP = elementProgress(() => el, ['start end', 'end start']);
	const globalP = pageProgress();
	const p = $derived(useGlobal ? $globalP : $localP);
	const reduce = typeof window !== 'undefined' ? prefersReducedMotion() : false;

	const sy = new Spring(0, { stiffness: 110, damping: 24, precision: 0.01 });
	const sx = new Spring(0, { stiffness: 110, damping: 24, precision: 0.01 });
	const sr = new Spring(0, { stiffness: 90, damping: 22, precision: 0.01 });
	const ss = new Spring(1, { stiffness: 100, damping: 24, precision: 0.001 });
	const so = new Spring(1, { stiffness: 80, damping: 24, precision: 0.001 });

	$effect(() => {
		sy.target = mapRange(p, [0, 1], [speed, -speed]);
		sx.target = mapRange(p, [0, 1], [speed, -speed]);
		sr.target = mapRange(p, [0, 1], [-rotate, rotate]);
		ss.target = mapRange(p, [0, 1], [1, scale]);
		so.target = mapRange(p, [0, 0.16, 0.84, 1], [0, 1, 1, 0]);
	});

	const transform = $derived(
		reduce
			? undefined
			: `translate(${horizontal ? sx.current : 0}px, ${horizontal ? 0 : sy.current}px)${
					rotate !== 0 ? ` rotate(${sr.current}deg)` : ''
				}${scale !== 1 ? ` scale(${ss.current})` : ''}`
	);
</script>

<div
	bind:this={el}
	class={className}
	style:transform={reduce ? undefined : transform}
	style:opacity={reduce || !fade ? undefined : so.current}
	style:will-change={reduce ? undefined : 'transform'}
>
	{#if children}{@render children()}{/if}
</div>
