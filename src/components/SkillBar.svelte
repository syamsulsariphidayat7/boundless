<script lang="ts">
	import { inview } from '$lib/inview';
	import { clamp01 } from '$lib/scroll';

	/**
	 * SkillBar (port) — mode scrub: isi bar mengikuti progress scroll induk
	 * (angka 0..1 diteruskan sebagai prop) dengan jendela stagger per bar.
	 * Tanpa progress: animasi saat masuk viewport (transisi CSS transform).
	 */
	let {
		name,
		level,
		index,
		progress,
		total = 1
	}: {
		name: string;
		level: number;
		index: number;
		progress?: number;
		total?: number;
	} = $props();

	let visible = $state(false);
	const local = $derived(
		progress === undefined ? 0 : clamp01((progress - index / total) / (1 / total))
	);
	const width = $derived(
		progress !== undefined ? local * level : visible ? level : 0
	);
</script>

<div use:inview={{ onenter: () => (visible = true), rootMargin: '-50px' }} class="group space-y-2">
	<div class="flex items-center justify-between text-sm">
		<span class="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
			<span class="font-mono text-primary-500">▸</span>
			{name}
		</span>
		<span class="font-mono text-xs font-medium tabular-nums text-primary-600 dark:text-primary-400">
			[{level}%]
		</span>
	</div>
	<div class="relative h-2.5 overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/70 dark:bg-slate-800/70 dark:ring-slate-700/50">
		<div
			style="transform: scaleX({width / 100}); {progress === undefined
				? `transition: transform 0.9s ease-out ${index * 0.06}s;`
				: ''}"
			class="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-primary-600 via-teal-400 to-primary-500 transition-shadow duration-300 group-hover:shadow-[0_0_12px_rgba(20,184,166,0.5)]"
		>
			<span class="shimmer"></span>
		</div>
		<span
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_9px,rgba(255,255,255,0.25)_9px,rgba(255,255,255,0.25)_10px)] dark:bg-[repeating-linear-gradient(90deg,transparent_0,transparent_9px,rgba(2,6,23,0.25)_9px,rgba(2,6,23,0.25)_10px)]"
		></span>
	</div>
</div>
