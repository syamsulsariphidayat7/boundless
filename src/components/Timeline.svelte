<script lang="ts">
	import { inview } from '$lib/inview';
	import { clamp01, mapRange } from '$lib/scroll';

	interface TimelineItem {
		year: string;
		title: string;
		company: string;
		description: string;
	}

	/**
	 * Timeline (port) — mode scrub: item menyala bertahap mengikuti progress
	 * scroll induk; tanpa progress: reveal per item saat masuk viewport.
	 */
	let {
		items,
		progress,
		total = items.length
	}: { items: TimelineItem[]; progress?: number; total?: number } = $props();

	let visibleItems = $state<boolean[]>([]);

	function entryStyle(index: number): string {
		if (progress !== undefined) {
			const local = clamp01((progress - index / total) / (0.8 / total));
			const opacity = mapRange(local, [0.25, 1], [0.3, 1]);
			const scale = mapRange(local, [0, 1], [0.97, 1]);
			return `opacity:${opacity}; transform: scale(${scale});`;
		}
		const v = visibleItems[index];
		return `opacity:${v ? 1 : 0}; transform: translateX(${v ? 0 : -24}px); transition: opacity 0.55s cubic-bezier(0.25,0.46,0.45,0.94) ${index * 0.12}s, transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94) ${index * 0.12}s;`;
	}
</script>

<div class="max-w-2xl">
	{#each items as item, index (index)}
		{@const isLast = index === items.length - 1}
		<div
			use:inview={{
				onenter: () => (visibleItems[index] = true),
				rootMargin: '-100px'
			}}
			style={entryStyle(index)}
			class="group relative pb-10 pl-12 last:pb-0"
		>
			{#if !isLast}
				<span class="absolute bottom-0 left-[11px] top-8 w-px bg-gradient-to-b from-primary-500/50 via-slate-200 to-transparent dark:via-slate-800"></span>
			{/if}
			<span class="absolute left-0 top-1.5 grid h-6 w-6 place-items-center">
				<span class="animate-pulse-ring absolute h-6 w-6 rounded-full bg-primary-500/20"></span>
				<span class="relative h-3 w-3 rounded-full bg-gradient-to-br from-primary-500 to-teal-400 ring-2 ring-white dark:ring-slate-950"></span>
			</span>

			<div class="rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur-sm transition-all duration-300 group-hover:border-primary-500/40 group-hover:shadow-lg group-hover:shadow-primary-500/5 dark:border-slate-800 dark:bg-slate-900/50">
				<div class="flex flex-wrap items-center gap-2.5">
					<span class="rounded-full bg-primary-500/10 px-3 py-1 font-mono text-xs font-semibold text-primary-700 dark:text-primary-300">
						{item.year}
					</span>
					<span class="text-sm font-medium text-slate-500 dark:text-slate-400">{item.company}</span>
				</div>
				<h3 class="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
			</div>
		</div>
	{/each}
</div>
