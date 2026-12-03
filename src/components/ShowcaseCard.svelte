<script lang="ts">
	import { t, projectText } from '$lib/i18n';
	import type { Project } from '$lib/data/projects';
	import { clamp01, mapRange } from '$lib/scroll';
	import Badge from './ui/Badge.svelte';

	/**
	 * Kartu showcase besar — reveal gambar scrubbed + parallax gambar +
	 * dock-focus (membesar saat melewati tengah layar), semuanya diturunkan
	 * dari progress scroll section yang diteruskan induk.
	 */
	let {
		project,
		index,
		centerP,
		progress,
		reduce = false
	}: {
		project: Project;
		index: number;
		centerP: number;
		progress: number;
		reduce?: boolean;
	} = $props();

	const text = $derived(projectText($t, project));

	const cP = $derived(Math.min(0.85, Math.max(0.15, centerP)));
	const winStart = $derived(Math.max(0, cP - 0.3));
	const winEnd = $derived(Math.min(1, cP + 0.12));
	const local = $derived(
		winEnd === winStart ? 1 : clamp01((progress - winStart) / (winEnd - winStart))
	);
	const clipPct = $derived(mapRange(local, [0, 0.45], [100, 0]));
	const imgPct = $derived(mapRange(local, [0.15, 0.5, 0.85], [-8, 0, 8]));
	const focus = $derived(mapRange(local, [0.2, 0.5, 0.8], [1, 1.06, 1]));
</script>

<article
	data-cursor="VIEW"
	style="transform: scale({reduce ? 1 : focus});"
	class="group relative flex h-[52vh] min-h-[22rem] w-[74vw] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_44px_-12px_rgba(2,6,23,0.22),0_0_22px_rgba(45,212,191,0.07)] will-change-transform sm:w-[52vw] lg:w-[36vw] dark:border-slate-800 dark:bg-slate-900"
>
	<div aria-hidden="true" class="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary-500/70 to-transparent"></div>
	<span aria-hidden="true" class="absolute left-3 top-3 z-10 h-4 w-4 border-l-2 border-t-2 border-primary-400/70"></span>
	<span aria-hidden="true" class="absolute right-3 top-3 z-10 h-4 w-4 border-r-2 border-t-2 border-primary-400/70"></span>
	<span aria-hidden="true" class="absolute bottom-3 left-3 z-10 h-4 w-4 border-b-2 border-l-2 border-primary-400/70"></span>
	<span aria-hidden="true" class="absolute bottom-3 right-3 z-10 h-4 w-4 border-b-2 border-r-2 border-primary-400/70"></span>

	<!-- Nomor ghost -->
	<span
		aria-hidden="true"
		class="pointer-events-none absolute right-6 top-3 z-10 select-none font-mono text-[6rem] font-black leading-none text-primary-500/15 dark:text-primary-400/15"
	>
		0{index + 1}
	</span>

	<!-- Gambar dengan reveal scrubbed -->
	<div
		style="clip-path: inset({reduce ? 0 : clipPct}% 0% 0% 0%);"
		class="relative flex-1 overflow-hidden"
	>
		<div class="absolute inset-0">
			<div style="transform: translateY({reduce ? 0 : imgPct}%);" class="h-full w-full">
				<img
					src={project.image}
					alt={text.title}
					loading="lazy"
					class="h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-[1.16]"
				/>
			</div>
		</div>
		<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent"></div>
		<span class="absolute left-4 top-4 flex items-center gap-1.5 rounded-md border border-primary-400/30 bg-slate-950/60 px-2 py-1 font-mono text-[10px] tracking-wider text-primary-300 backdrop-blur-sm">
			<span class="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]"></span>
			PRJ-0{index + 1}
		</span>
		<span class="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.3em] text-white/70">
			ID:0x0{index + 1}
		</span>
	</div>

	<!-- Konten -->
	<div class="relative z-[1] border-t border-slate-200/70 bg-white/85 p-6 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/90">
		<h3 class="text-xl font-bold text-slate-900 transition-colors group-hover:text-primary-600 dark:text-slate-100 dark:group-hover:text-primary-400">
			{text.title}
		</h3>
		<p class="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{text.description}</p>
		<div class="mt-3.5 flex flex-wrap gap-2">
			{#each project.tags.slice(0, 3) as tag (tag)}
				<Badge>{tag}</Badge>
			{/each}
		</div>
		<div class="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3.5 dark:border-slate-800">
			{#if project.liveUrl}
				<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">
					Demo
					<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
					</svg>
				</a>
			{/if}
			{#if project.repoUrl}
				<a href={project.repoUrl} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:underline hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
					Repo
				</a>
			{/if}
			<span class="ml-auto font-mono text-[11px] text-slate-400">{project.tags.length} tech</span>
		</div>
	</div>
</article>
