<script lang="ts">
	import { t } from '$lib/i18n';
	import { personal } from '$lib/data/personal';
	import Reveal from '$components/Reveal.svelte';
	import SectionHeading from '$components/SectionHeading.svelte';
	import ProjectIndex from '$components/ProjectIndex.svelte';
	import HologramGlobe from '$components/HologramGlobe.svelte';
	import HudFrame from '$components/HudFrame.svelte';
	import Button from '$components/ui/Button.svelte';
</script>

<svelte:head>
	<title>Proyek — Syamsul</title>
</svelte:head>

<div class="pb-20 pt-24">
	<section class="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
		<!-- Globe hologram interaktif — dekorasi sisi kanan heading -->
		<div class="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 lg:right-10 lg:block">
			<div class="animate-float">
				<HologramGlobe draggable class="h-28 w-28 drop-shadow-[0_0_18px_rgba(45,212,191,0.35)]" />
			</div>
		</div>
		<Reveal>
			<SectionHeading eyebrow={$t.projectsPage.eyebrow} description={$t.projectsPage.desc} align="left">
				{#snippet title()}
					{$t.projectsPage.titleA} <span class="text-gradient">{$t.projectsPage.titleB}</span>
				{/snippet}
			</SectionHeading>
		</Reveal>
	</section>

	<Reveal delay={0.1}>
		<section class="mx-auto max-w-6xl px-4 sm:px-6">
			<ProjectIndex />
		</section>
	</Reveal>

	<Reveal delay={0.2}>
		<section class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
			<HudFrame label="CHANNEL // OPEN" class="h-full">
				<div class="relative overflow-hidden rounded-3xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 via-transparent to-teal-500/10 p-8 text-center sm:p-12">
					<div aria-hidden="true" class="circuit pointer-events-none absolute inset-0 opacity-50"></div>
					<div class="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary-500/10 blur-3xl"></div>
					<p class="font-mono text-xs tracking-widest text-primary-600 dark:text-primary-400">
						<span class="text-slate-400">[</span> INITIATE // CHANNEL OPEN <span class="text-slate-400">]</span>
					</p>
					<h2 class="mt-3 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
						{$t.projectsPage.collabTitle}
					</h2>
					<p class="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">
						{$t.projectsPage.collabBody}
					</p>
					<div class="mt-6">
						<Button href="mailto:{personal.email}?subject={encodeURIComponent($t.projectsPage.collabSubject)}">
							{$t.footer.startChat}
						</Button>
					</div>
				</div>
			</HudFrame>
		</section>
	</Reveal>
</div>
