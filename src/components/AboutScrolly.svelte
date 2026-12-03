<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';
	import { personal } from '$lib/data/personal';
	import { elementProgress, mapRange, prefersReducedMotion } from '$lib/scroll';
	import { inview } from '$lib/inview';
	import SkillBar from './SkillBar.svelte';
	import Timeline from './Timeline.svelte';

	/**
	 * AboutScrolly (port) — scrollytelling "Tentang": skill bar terisi &
	 * timeline menyala mengikuti scroll (scrubbed, progress dipetakan
	 * [0.05, 0.75] → [0, 1]). Fallback reveal biasa saat reduced-motion.
	 */
	let container: HTMLDivElement | null = $state(null);
	let reduce = $state(false);
	let visible = $state(false);
	onMount(() => (reduce = prefersReducedMotion()));

	const raw = elementProgress(() => container, ['start end', 'end start']);
	const progress = $derived(mapRange($raw, [0.05, 0.75], [0, 1]));
	const scrubbed = $derived(reduce ? undefined : progress);
</script>

<div
	bind:this={container}
	use:inview={{ onenter: () => (visible = true), rootMargin: '-80px' }}
	style="opacity:{visible ? 1 : 0}; transform: translateY({visible ? 0 : 40}px); transition: opacity 0.6s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94);"
	class="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16"
>
	<div>
		<div class="mb-6 flex items-center justify-between">
			<h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">{$t.about.skills}</h3>
			<span class="font-mono text-xs text-slate-400">
				{personal.skills.length} {$t.about.technologies}
			</span>
		</div>
		<div class="grid gap-5 sm:grid-cols-2">
			{#each personal.skills as skill, index (skill.name)}
				<SkillBar
					name={skill.name}
					level={skill.level}
					{index}
					progress={scrubbed}
					total={personal.skills.length}
				/>
			{/each}
		</div>
	</div>

	<div>
		<h3 class="mb-6 text-xl font-semibold text-slate-900 dark:text-slate-100">{$t.about.experience}</h3>
		<Timeline
			items={personal.timeline.map((item, i) => ({ ...item, ...$t.data.timeline[i] }))}
			progress={scrubbed}
			total={personal.timeline.length}
		/>
	</div>
</div>
