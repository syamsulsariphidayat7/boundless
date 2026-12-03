<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/scroll';

	/**
	 * Marquee (port) — teks berjalan kecepatan KONSTAN 32s (.animate-marquee).
	 * Sisa efek: kemiringan 3D statis + pause saat hover.
	 */
	let { items, class: className = '' }: { items: string[]; class?: string } = $props();

	const doubled = $derived([...items, ...items]);
	let reduce = $state(false);
	onMount(() => (reduce = prefersReducedMotion()));
</script>

<div
	aria-hidden="true"
	class="group relative select-none overflow-hidden border-y border-slate-200 bg-white/85 py-6 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70 {className}"
>
	<div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent sm:w-28 dark:from-slate-950"></div>
	<div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent sm:w-28 dark:from-slate-950"></div>

	<div
		class="relative"
		style="transform: perspective(900px) rotateX({reduce ? 0 : 10}deg);"
	>
		<div class="animate-marquee flex w-max items-center gap-10 group-hover:[animation-play-state:paused]">
			{#each doubled as item, i (i)}
				<span class="flex items-center gap-10">
					<span
						class="font-mono text-sm font-medium tracking-wider text-slate-500 transition-colors hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 {item.startsWith(
							'0x'
						)
							? 'text-primary-500/80'
							: 'uppercase'}"
					>
						{item}
					</span>
					<span class="font-mono text-[10px] text-primary-500/70">{'//'}</span>
				</span>
			{/each}
		</div>
	</div>
</div>
