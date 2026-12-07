<script module lang="ts">
	export interface Stat {
		label: string;
		value: number;
	}
</script>

<script lang="ts">
	import { Spring } from 'svelte/motion';
	import { mapRange, prefersReducedMotion } from '$lib/scroll';
	import { inview } from '$lib/inview';

	/* Satu item statistik: hitung naik saat terlihat + drift parallax berjenjang. */
	let {
		item,
		index,
		progress,
		total
	}: { item: Stat; index: number; progress: number; total: number } = $props();

	let visible = $state(false);
	let value = $state(0);
	let reduce = $state(false);

	const mid = $derived((total - 1) / 2);
	const drift = $derived(mapRange(progress, [0, 1], [(index - mid) * -46, (index - mid) * 46]));
	const springDrift = new Spring(0, { stiffness: 110, damping: 24, precision: 0.01 });
	$effect(() => {
		springDrift.target = drift;
	});

	$effect(() => {
		if (!visible) return;
		reduce = prefersReducedMotion();
		let raf = 0;
		const duration = 1300;
		const start = performance.now();
		const tickFn = (now: number) => {
			const p = Math.min(1, (now - start) / duration);
			const eased = 1 - Math.pow(1 - p, 3);
			value = Math.round(eased * item.value);
			if (p < 1) raf = requestAnimationFrame(tickFn);
		};
		raf = requestAnimationFrame(tickFn);
		return () => cancelAnimationFrame(raf);
	});
</script>

<div
	use:inview={{ onenter: () => (visible = true), rootMargin: '-50px' }}
	style="opacity:{visible ? 1 : 0}; transform: translateY({visible ? 0 : 20}px); transition: opacity 0.5s ease {index * 0.1}s, transform 0.5s ease {index * 0.1}s;"
	class="group relative text-center"
>
	<div style="transform: translateY({reduce ? 0 : springDrift.current}px);">
		<span class="text-gradient block text-4xl font-bold tabular-nums sm:text-5xl">{value}</span>
		<span class="mt-1.5 block text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</span>
	</div>
</div>
