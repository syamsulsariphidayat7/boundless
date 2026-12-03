<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { prefersReducedMotion } from '$lib/scroll';

	/**
	 * TiltCard (port) — tilt 3D mengikuti kursor (spring) + glare spotlight.
	 * Glare memakai CSS var --gx/--gy yang ditulis handler mouse.
	 */
	let {
		children,
		class: className = '',
		intensity = 7,
		glare = true,
		glareOpacity = 0.12
	}: {
		children: Snippet;
		class?: string;
		intensity?: number;
		glare?: boolean;
		glareOpacity?: number;
	} = $props();

	let el: HTMLDivElement | null = $state(null);
	const srx = new Spring(0, { stiffness: 160, damping: 18, precision: 0.01 });
	const sry = new Spring(0, { stiffness: 160, damping: 18, precision: 0.01 });
	let gx = $state(50);
	let gy = $state(50);

	function onMouseMove(e: MouseEvent) {
		if (!el || prefersReducedMotion()) return;
		const rect = el.getBoundingClientRect();
		const px = (e.clientX - rect.left) / rect.width;
		const py = (e.clientY - rect.top) / rect.height;
		sry.target = (px - 0.5) * intensity * 2;
		srx.target = (0.5 - py) * intensity * 2;
		gx = px * 100;
		gy = py * 100;
	}
	function onMouseLeave() {
		srx.target = 0;
		sry.target = 0;
		gx = 50;
		gy = 50;
	}
</script>

<div
	bind:this={el}
	data-sound="card"
	onmousemove={onMouseMove}
	onmouseleave={onMouseLeave}
	style="transform: perspective(1000px) rotateX({srx.current}deg) rotateY({sry.current}deg); transform-style: preserve-3d;"
	class="group relative {className}"
>
	{@render children()}
	{#if glare}
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
			style="background: radial-gradient(480px circle at {gx}% {gy}%, rgba(255,255,255,{glareOpacity}), transparent 65%);"
		></div>
	{/if}
</div>
