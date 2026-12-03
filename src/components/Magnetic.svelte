<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { prefersReducedMotion } from '$lib/scroll';

	let {
		children,
		strength = 0.3,
		class: className = ''
	}: { children: Snippet; strength?: number; class?: string } = $props();

	const sx = new Spring(0, { stiffness: 150, damping: 15, precision: 0.01 });
	const sy = new Spring(0, { stiffness: 150, damping: 15, precision: 0.01 });
	let el: HTMLDivElement | null = $state(null);

	function onMouseMove(e: MouseEvent) {
		if (!el || prefersReducedMotion()) return;
		const rect = el.getBoundingClientRect();
		sx.target = (e.clientX - (rect.left + rect.width / 2)) * strength;
		sy.target = (e.clientY - (rect.top + rect.height / 2)) * strength;
	}
	function onMouseLeave() {
		sx.target = 0;
		sy.target = 0;
	}
</script>

<div
	bind:this={el}
	onmousemove={onMouseMove}
	onmouseleave={onMouseLeave}
	style="transform: translate({sx.current}px, {sy.current}px);"
	class={className}
>
	{@render children()}
</div>
