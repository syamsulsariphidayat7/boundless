<script lang="ts">
	import { t, projectText } from '$lib/i18n';
	import type { Project } from '$lib/data/projects';
	import { elementProgress, mapRange, prefersReducedMotion } from '$lib/scroll';
	import { inview } from '$lib/inview';
	import Badge from './ui/Badge.svelte';

	/**
	 * ProjectCard (port) — kartu proyek untuk grid fallback reduced-motion.
	 * Tilt 3D + glare mengikuti kursor (transisi CSS menggantikan spring),
	 * parallax gambar internal mengikuti scroll.
	 */
	let { project, index }: { project: Project; index: number } = $props();

	const text = $derived(projectText($t, project));
	let card: HTMLDivElement | null = $state(null);
	let visible = $state(false);
	let rx = $state(0);
	let ry = $state(0);
	let gx = $state(50);
	let gy = $state(50);
	let hovering = $state(false);

	const p = elementProgress(() => card, ['start end', 'end start']);
	const imgY = $derived(mapRange($p, [0, 1], [-12, 12]));

	function onMouseMove(e: MouseEvent) {
		if (!card || prefersReducedMotion()) return;
		const rect = card.getBoundingClientRect();
		const px = (e.clientX - rect.left) / rect.width;
		const py = (e.clientY - rect.top) / rect.height;
		ry = (px - 0.5) * 14;
		rx = (0.5 - py) * 14;
		gx = px * 100;
		gy = py * 100;
	}
	function onMouseLeave() {
		rx = 0;
		ry = 0;
		gx = 50;
		gy = 50;
		hovering = false;
	}
</script>

<div
	use:inview={{ onenter: () => (visible = true), rootMargin: '-50px' }}
	style="opacity:{visible ? 1 : 0}; transform: translateY({visible ? 0 : 30}px); transition: opacity 0.5s ease {index * 0.1}s, transform 0.5s ease {index * 0.1}s;"
	class="h-full"
>
	<div
		bind:this={card}
		onmousemove={onMouseMove}
		onmouseenter={() => (hovering = true)}
		onmouseleave={onMouseLeave}
		style="transform: perspective(1000px) rotateX({rx}deg) rotateY({ry}deg); transition: transform 0.35s ease-out;"
		class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-primary-500/50 hover:shadow-[0_0_36px_rgba(20,184,166,0.18)] dark:border-slate-800 dark:bg-slate-900"
	>
		<div class="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary-500/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
		<span aria-hidden="true" class="absolute left-2.5 top-2.5 z-10 h-3 w-3 border-l-2 border-t-2 border-primary-400/60"></span>
		<span aria-hidden="true" class="absolute right-2.5 top-2.5 z-10 h-3 w-3 border-r-2 border-t-2 border-primary-400/60"></span>

		<div class="relative aspect-video shrink-0 overflow-hidden">
			<div class="absolute inset-x-0 -inset-y-[14%] will-change-transform">
				<div style="transform: translateY({imgY}%);" class="h-full w-full">
					<img
						src={project.image}
						alt={text.title}
						loading="lazy"
						class="h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-[1.18]"
					/>
				</div>
			</div>
			<div
				aria-hidden="true"
				class="duotone absolute inset-0"
				style="--duotone-img: url({project.image});"
			></div>
			<div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
			<span class="absolute left-3 top-3 flex items-center gap-1.5 rounded-md border border-primary-400/30 bg-slate-950/60 px-2 py-1 font-mono text-[10px] font-medium tracking-wider text-primary-300 backdrop-blur-sm">
				<span class="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]"></span>
				PRJ-{String(index + 1).padStart(2, '0')}
			</span>
			<div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></div>
			<div class="absolute bottom-3 right-3 flex translate-y-1 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
				{#if project.liveUrl}
					<a
						href={project.liveUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Demo {text.title}"
						class="grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-primary-500"
					>
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
						</svg>
					</a>
				{/if}
				{#if project.repoUrl}
					<a
						href={project.repoUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Kode {project.title}"
						class="grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-primary-500"
					>
						<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
						</svg>
					</a>
				{/if}
			</div>
		</div>

		<div class="relative flex flex-1 flex-col p-6">
			<h3 class="text-lg font-semibold text-slate-900 transition-colors group-hover:text-primary-600 dark:text-slate-100 dark:group-hover:text-primary-400">
				{project.title}
			</h3>
			<p class="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{text.description}</p>
			<div class="mb-5 mt-4 flex flex-wrap gap-2">
				{#each project.tags as tag (tag)}
					<Badge>{tag}</Badge>
				{/each}
			</div>
			<div class="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
				<div class="flex items-center gap-4">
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
				</div>
				<span class="font-mono text-xs text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary-500">&rarr;</span>
			</div>
		</div>

		<!-- Glare spotlight -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 {hovering ? 'opacity-100' : 'opacity-0'}"
			style="background: radial-gradient(460px circle at {gx}% {gy}%, rgba(255,255,255,0.09), transparent 60%);"
		></div>
	</div>
</div>
