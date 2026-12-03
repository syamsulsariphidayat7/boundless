<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';
	import { projects } from '$lib/data/projects';
	import { elementProgress, prefersReducedMotion } from '$lib/scroll';
	import SectionHeading from './SectionHeading.svelte';
	import DecryptText from './DecryptText.svelte';
	import ProjectCard from './ProjectCard.svelte';
	import ShowcaseCard from './ShowcaseCard.svelte';
	import Button from './ui/Button.svelte';

	const FEATURED = projects.slice(0, 2);

	/**
	 * HorizontalProjects (port) — section Karya pinned: track digeser X
	 * mengikuti progress scroll section (h-[165vh], sticky 100vh).
	 * Fallback grid biasa untuk prefers-reduced-motion.
	 */
	let section: HTMLElement | null = $state(null);
	let track: HTMLDivElement | null = $state(null);
	let range = $state(0);
	let centers = $state<number[]>([]);
	let reduce = $state(false);

	const progress = elementProgress(() => section, ['start start', 'end end']);
	const x = $derived(-range * $progress);

	const idx = $derived.by(() => {
		if (range > 0 && centers.length === FEATURED.length) {
			let best = 0;
			let bd = Infinity;
			for (let i = 0; i < centers.length; i++) {
				const d = Math.abs($progress - centers[i]);
				if (d < bd) {
					bd = d;
					best = i;
				}
			}
			return best;
		}
		return Math.min(FEATURED.length - 1, Math.max(0, Math.round($progress * (FEATURED.length - 1))));
	});

	onMount(() => {
		reduce = prefersReducedMotion();
		const measure = () => {
			if (!track) return;
			const winW = window.innerWidth;
			const trackRect = track.getBoundingClientRect();
			/* getBoundingClientRect terpengaruh transform X saat ini — pulihkan
			   posisi layout dengan mengompensasi pergeseran track sekarang. */
			const currentX = -range * $progress;
			const layoutLeft = trackRect.left - currentX;
			range = Math.max(0, track.scrollWidth - winW);
			const cs: number[] = [];
			for (let i = 0; i < FEATURED.length; i++) {
				const el = track.children[i] as HTMLElement | undefined;
				if (!el) break;
				const r = el.getBoundingClientRect();
				const centered =
					(r.left - currentX - layoutLeft + r.width / 2 - winW / 2) /
					Math.max(1, track.scrollWidth - winW);
				cs.push(Math.min(1, Math.max(0, centered)));
			}
			centers = cs;
		};
		measure();
		window.addEventListener('resize', measure);
		return () => window.removeEventListener('resize', measure);
	});
</script>

{#if reduce}
	<section id="work" class="relative overflow-hidden">
		<div class="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
			<SectionHeading eyebrow={$t.showcase.eyebrow} description={$t.showcase.desc}>
				{#snippet title()}
					{$t.showcase.titleA} <span class="text-gradient">{$t.showcase.titleB}</span>
				{/snippet}
			</SectionHeading>
			<div class="mt-12 grid gap-6 md:grid-cols-2">
				{#each FEATURED as project, index (project.id)}
					<ProjectCard {project} {index} />
				{/each}
			</div>
			<div class="mt-12 text-center">
				<Button href="/projects" variant="outline">
					{$t.showcase.viewAll}
					<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
					</svg>
				</Button>
			</div>
		</div>
	</section>
{:else}
	<section id="work" bind:this={section} class="relative h-[165vh]">
		<div class="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24">
			<div
				aria-hidden="true"
				class="cyber-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
			></div>
			<div aria-hidden="true" class="pointer-events-none absolute -left-32 top-16 h-72 w-72 rounded-full bg-primary-500/10 blur-3xl"></div>
			<div aria-hidden="true" class="pointer-events-none absolute -right-32 bottom-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"></div>

			<!-- Header overlay -->
			<div class="pointer-events-none absolute left-[6vw] top-20 z-10 lg:top-24">
				<p class="font-mono text-sm font-medium text-primary-600 dark:text-primary-400">
					<span class="text-slate-400">[</span> {'//'} {$t.showcase.eyebrow.replace(/^\/\/\s*/, '')}
					<span class="text-slate-400">]</span>
				</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
					{$t.showcase.titleA} <span class="text-gradient">{$t.showcase.titleB}</span>
				</h2>
				<p class="mt-2 font-mono text-[11px] tracking-[0.25em] text-slate-400">
					SCROLL <span class="text-primary-500">▸</span> {$t.showcase.scrollHint}
				</p>
			</div>

			<!-- Track kartu — digeser X mengikuti progress scroll -->
			<div
				bind:this={track}
				style="transform: translateX({x}px);"
				class="flex w-max items-center gap-8 pl-[6vw] pr-[16vw] lg:gap-12"
			>
				{#each FEATURED as project, index (project.id)}
					<ShowcaseCard
						{project}
						{index}
						progress={$progress}
						centerP={centers[index] !== undefined ? centers[index] : (index + 0.5) / FEATURED.length}
					/>
				{/each}

				<!-- Panel CTA penutup -->
				<a
					href="/projects"
					data-cursor="OPEN"
					class="group relative flex h-[52vh] min-h-[22rem] w-[70vw] shrink-0 flex-col items-center justify-center gap-5 overflow-hidden rounded-2xl border border-primary-500/25 bg-gradient-to-br from-primary-600/10 via-transparent to-teal-500/10 p-8 text-center sm:w-[38vw] lg:w-[26vw]"
				>
					<div aria-hidden="true" class="circuit pointer-events-none absolute inset-0 opacity-40"></div>
					<div aria-hidden="true" class="pointer-events-none absolute -top-10 right-0 h-40 w-40 rounded-full bg-primary-500/10 blur-3xl"></div>
					<p class="font-mono text-xs tracking-widest text-primary-600 dark:text-primary-400">
						{$t.showcase.ctaMono}
					</p>
					<h3 class="text-2xl font-bold leading-snug text-slate-900 dark:text-slate-100">
						{$t.showcase.ctaLine1}
						<br />
						<span class="text-gradient"><DecryptText text={$t.showcase.ctaAccent} /></span>
					</h3>
					<span class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-teal-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-primary-500/25 transition-all duration-300 group-hover:translate-x-1 group-hover:shadow-primary-500/40">
						{projects.length} {$t.showcase.countSuffix}
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
						</svg>
					</span>
				</a>
			</div>

			<!-- Progress bar + index — simetris 6vw agar benar-benar di tengah -->
			<div class="absolute bottom-6 left-[6vw] right-[6vw] z-10">
				<div class="mx-auto flex max-w-3xl items-end justify-between font-mono text-[11px] tracking-[0.25em] text-slate-400">
					<span>SCROLL <span class="text-primary-500">▸</span></span>
					<span class="text-primary-600 dark:text-primary-400">0{idx + 1} / 0{FEATURED.length}</span>
				</div>
				<div class="mx-auto mt-2 h-px max-w-3xl bg-slate-300/60 dark:bg-slate-700/60">
					<div
						style="transform: scaleX({$progress});"
						class="h-px origin-left bg-primary-500 shadow-[0_0_8px_rgba(20,184,166,0.8)]"
					></div>
				</div>
			</div>
		</div>
	</section>
{/if}
