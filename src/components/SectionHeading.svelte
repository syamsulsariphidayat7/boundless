<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { inview } from '$lib/inview';
	import { prefersReducedMotion } from '$lib/scroll';

	/**
	 * SectionHeading (port) — eyebrow geser masuk, judul masked reveal,
	 * deskripsi fade. Skew velocity framer diganti spring svelte/motion
	 * yang targetnya dihitung dari kecepatan scroll mentah.
	 */
	let {
		eyebrow,
		title,
		description,
		align = 'center',
		class: className = ''
	}: {
		eyebrow: string;
		title: Snippet;
		description?: Snippet | string;
		align?: 'left' | 'center';
		class?: string;
	} = $props();

	const centered = $derived(align === 'center');
	let visible = $state(false);

	const skew = new Spring(0, { stiffness: 160, damping: 26, precision: 0.01 });
	$effect(() => {
		if (prefersReducedMotion()) return;
		let lastY = window.scrollY;
		let lastT = performance.now();
		let raf = 0;
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(() => {
				const now = performance.now();
				const dt = Math.max(1, now - lastT) / 1000;
				const v = (window.scrollY - lastY) / dt;
				lastY = window.scrollY;
				lastT = now;
				skew.target = Math.max(-4, Math.min(4, (v / 1500) * 4));
			});
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
		};
	});
</script>

<div
	use:inview={{ onenter: () => (visible = true), rootMargin: '-80px' }}
	class="max-w-2xl {centered ? 'mx-auto text-center' : ''} {className}"
>
	<span
		class="inline-flex items-center gap-2 font-mono text-sm font-medium text-primary-600 dark:text-primary-400"
		style="opacity:{visible ? 1 : 0}; transform: translateX({visible
			? 0
			: centered
				? 0
				: -14}px); transition: opacity 0.5s ease, transform 0.5s ease;"
	>
		<span class="h-px w-6 bg-gradient-to-r from-primary-500 to-transparent"></span>
		<span class="text-slate-400 dark:text-slate-500">[</span>
		{eyebrow}
		<span class="text-slate-400 dark:text-slate-500">]</span>
		{#if centered}
			<span class="h-px w-6 bg-gradient-to-l from-primary-500 to-transparent"></span>
		{/if}
	</span>
	<div class="overflow-hidden">
		<h2
			class="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl"
			style="transform: translateY({visible ? '0%' : '115%'}) skewX({skew.current}deg); transition: transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94);"
		>
			{@render title()}
		</h2>
	</div>
	{#if description}
		<p
			class="mt-4 leading-relaxed text-slate-600 dark:text-slate-400"
			style="opacity:{visible ? 1 : 0}; transform: translateY({visible ? 0 : 14}px); transition: opacity 0.5s ease 0.18s, transform 0.5s ease 0.18s;"
		>
			{#if typeof description === 'string'}
				{description}
			{:else}
				{@render description()}
			{/if}
		</p>
	{/if}
</div>
