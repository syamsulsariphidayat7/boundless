<script lang="ts">
	import { onMount } from 'svelte';
	import { Spring } from 'svelte/motion';
	import { t } from '$lib/i18n';
	import { personal } from '$lib/data/personal';
	import { booted } from '$lib/boot';
	import { elementProgress, mapRange, prefersReducedMotion } from '$lib/scroll';
	import Button from './ui/Button.svelte';
	import KineticText from './KineticText.svelte';
	import HeroTerminal from './HeroTerminal.svelte';
	import SocialLinks from './SocialLinks.svelte';
	import Magnetic from './Magnetic.svelte';
	import HologramGlobe from './HologramGlobe.svelte';

	/* WebGL 3D di-code-split (sama seperti sumber): three.js tidak
	   menghalangi render awal halaman. */
	type StarfieldComponent = typeof import('./Starfield3D.svelte').default;
	let Starfield3D = $state<StarfieldComponent | null>(null);
	onMount(async () => {
		Starfield3D = (await import('./Starfield3D.svelte')).default;
	});

	/**
	 * HeroSection (port) — gerbang boot: animasi masuk menunggu sinyal
	 * LoadingScreen (store $booted) + fallback 5 dtk. Parallax kursor
	 * berlapis via svelte/motion Spring; parallax scroll via progress elemen.
	 */
	let section: HTMLElement | null = $state(null);
	let reduce = $state(false);
	let fallback = $state(false);
	const heroIn = $derived($booted || fallback);

	onMount(() => {
		reduce = prefersReducedMotion();
		const id = setTimeout(() => (fallback = true), 5000);
		return () => clearTimeout(id);
	});

	/* Peran berputar */
	let roleIndex = $state(0);
	$effect(() => {
		const len = $t.hero.roles.length;
		const id = setInterval(() => (roleIndex = (roleIndex + 1) % len), 2600);
		return () => clearInterval(id);
	});
	const role = $derived($t.hero.roles[roleIndex % $t.hero.roles.length]);

	/* ---- Parallax kursor (kedalaman berlapis) ---- */
	const smx = new Spring(0, { stiffness: 55, damping: 18, precision: 0.001 });
	const smy = new Spring(0, { stiffness: 55, damping: 18, precision: 0.001 });
	const glowX = $derived(smx.current * 36);
	const glowY = $derived(smy.current * 30);
	const cardX = $derived(smx.current * 16);
	const cardY = $derived(smy.current * 12);
	const chipX = $derived(smx.current * 30);
	const chipY = $derived(smy.current * 22);

	function onMouseMove(e: MouseEvent) {
		if (!section || reduce) return;
		const rect = section.getBoundingClientRect();
		smx.target = (e.clientX - rect.left) / rect.width - 0.5;
		smy.target = (e.clientY - rect.top) / rect.height - 0.5;
	}

	/* ---- Parallax scroll ---- */
	const sp = elementProgress(() => section, ['start start', 'end start']);
	const textY = $derived(mapRange($sp, [0, 1], [0, 130]));
	const textOpacity = $derived(mapRange($sp, [0, 0.65], [1, 0]));
	const visualY = $derived(mapRange($sp, [0, 1], [0, 70]));
	const visualScale = $derived(mapRange($sp, [0, 1], [1, 0.92]));
	const gridOpacity = $derived(mapRange($sp, [0, 0.55], [1, 0]));

	/* Gaya tangga masuk hero (delay per elemen, sama seperti sumber) */
	const ease = 'cubic-bezier(0.25,0.46,0.45,0.94)';
	function entrance(delay: number, y = 24, duration = 0.6): string {
		return `opacity:${heroIn ? 1 : 0}; transform: translateY(${heroIn ? 0 : y}px); transition: opacity ${duration}s ${ease} ${delay}s, transform ${duration}s ${ease} ${delay}s;`;
	}
</script>

<section
	id="start"
	bind:this={section}
	onmousemove={onMouseMove}
	class="relative flex min-h-screen items-center overflow-hidden"
>
	<!-- WebGL 3D: partikel bintang + core wireframe -->
	{#if Starfield3D}
		<Starfield3D
			corePosition={[0, 0.5, -3.5]}
			class="z-0 opacity-95 dark:opacity-100 [mask-image:radial-gradient(ellipse_78%_72%_at_50%_45%,black_32%,transparent_82%)]"
		/>
	{/if}

	<div aria-hidden="true" class="shooting-star"></div>
	<div aria-hidden="true" class="shooting-star shooting-star--alt"></div>

	<!-- Grid 3D perspektif ala Tron -->
	<div
		style="opacity:{reduce ? 1 : gridOpacity};"
		class="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
	>
		<div class="cyber-grid-3d"></div>
		<div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-primary-500/15 via-primary-500/5 to-transparent"></div>
	</div>

	<!-- Blob dekoratif — ikut parallax kursor -->
	<div style="transform: translate({glowX}px, {glowY}px);">
		<div class="animate-float-delayed pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-primary-400/20 blur-3xl dark:bg-primary-500/10"></div>
	</div>
	<div style="transform: translate({glowX}px, {glowY}px);">
		<div class="animate-float pointer-events-none absolute -bottom-32 -right-32 h-[26rem] w-[26rem] rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10"></div>
	</div>

	<div class="relative mx-auto grid w-full max-w-[90rem] items-center gap-16 px-4 pb-24 pt-32 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
		<!-- ===== KIRI: teks ===== -->
		<div style={reduce ? undefined : `transform: translateY(${textY}px); opacity:${textOpacity};`}>
			<div style={entrance(0, 24, 0.6)}>
				<!-- Badge status terminal -->
				<span
					style={entrance(0.1, 10, 0.5)}
					class="inline-flex items-center gap-1.5 rounded-md border border-primary-500/30 bg-slate-950/5 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-primary-700 dark:bg-primary-500/10 dark:text-primary-300"
				>
					<span class="relative flex h-2 w-2">
						<span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60"></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
					</span>
					<span class="text-slate-400">[</span>
					AVAILABLE
					<span class="text-slate-400">{'//'}</span>
					OPEN FOR WORK
					<span class="text-slate-400">]</span>
					<span class="animate-blink text-primary-400">▌</span>
				</span>

				<h1 class="mb-4 mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
					<KineticText text="{$t.hero.greeting} {personal.name}" class="text-gradient-animate" />
				</h1>

				<!-- Role berputar -->
				<div class="mb-7 h-10" aria-live="polite">
					<p class="font-mono text-lg text-slate-500 dark:text-slate-400 sm:text-xl">
						<span class="text-glow text-primary-500">&gt; </span>
						{#key role}
							<span class="animate-role-in inline-block text-slate-700 dark:text-slate-200">{role}</span>
						{/key}
						<span class="animate-blink text-primary-500">_</span>
					</p>
				</div>

				<p style={entrance(0.35, 20)} class="mb-9 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
					{$t.hero.bio}
				</p>

				<div style={entrance(0.5, 20)} class="mb-8 flex flex-wrap items-center gap-4">
					<Magnetic strength={0.18}>
						<Button href="#work">
							{$t.hero.viewProjects}
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
							</svg>
						</Button>
					</Magnetic>
					<Magnetic strength={0.18}>
						<Button href="#contact" variant="outline">{$t.hero.contactMe}</Button>
					</Magnetic>
				</div>

				<div style={entrance(0.65, 20)} class="flex items-center gap-3">
					<span class="font-mono text-xs text-slate-400">{$t.hero.follow}</span>
					<SocialLinks />
				</div>
			</div>
		</div>

		<!-- ===== KANAN: visual terminal (geser kiri di dalam kolomnya) ===== -->
		<div
			style="opacity:{heroIn ? 1 : 0}; transform: scale({heroIn ? 1 : 0.92}); transition: opacity 0.8s {ease} 0.7s, transform 0.8s {ease} 0.7s;"
			class="relative mx-auto hidden w-full max-w-sm md:block lg:mx-0 lg:max-w-md"
		>
			<div style={reduce ? undefined : `transform: translateY(${visualY}px) scale(${visualScale});`} class="relative">
				<!-- Halo lembut -->
				<div class="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-primary-500/25 via-teal-400/15 to-indigo-500/20 blur-2xl"></div>

				<!-- Bingkai HUD tenang: ring persegi tipis + 4 bracket sudut berdenyut pelan -->
				<div style="transform: translate({glowX}px, {glowY}px);" aria-hidden="true" class="pointer-events-none absolute inset-0">
					<div class="absolute -inset-3 rounded-[1.9rem] border border-primary-500/20"></div>
					<div class="absolute -inset-5">
						<span class="animate-bracket-pulse absolute left-0 top-0 h-6 w-6 rounded-tl-[1.1rem] border-l-2 border-t-2 border-primary-400/70"></span>
						<span class="animate-bracket-pulse absolute right-0 top-0 h-6 w-6 rounded-tr-[1.1rem] border-r-2 border-t-2 border-primary-400/70" style="animation-delay: 1s;"></span>
						<span class="animate-bracket-pulse absolute bottom-0 left-0 h-6 w-6 rounded-bl-[1.1rem] border-b-2 border-l-2 border-primary-400/70" style="animation-delay: 2s;"></span>
						<span class="animate-bracket-pulse absolute bottom-0 right-0 h-6 w-6 rounded-br-[1.1rem] border-b-2 border-r-2 border-primary-400/70" style="animation-delay: 3s;"></span>
					</div>
				</div>

				<!-- Visual utama: TERMINAL -->
				<div style="transform: translate({cardX}px, {cardY}px);" class="relative">
					<HeroTerminal
						size="lg"
						class="animate-float-delayed glass relative w-full rounded-[1.5rem] shadow-2xl shadow-primary-500/20"
					/>
				</div>

				<!-- Globe hologram kecil — bisa di-drag -->
				<div style="transform: translate({chipX}px, {chipY}px);" class="absolute -top-14 right-0 z-10 lg:-right-3">
					<div class="animate-float">
						<HologramGlobe draggable class="h-24 w-24 drop-shadow-[0_0_18px_rgba(45,212,191,0.35)] lg:h-28 lg:w-28" />
					</div>
				</div>

				<!-- Chip teknologi: pembungkus WAJIB will-change-transform agar jadi
				     containing block sejak frame pertama (fix bug posisi sumber). -->
				<div style="transform: translate({chipX}px, {chipY}px);" class="will-change-transform">
					<div class="animate-float glass absolute -left-5 top-10 rounded-full px-3.5 py-1.5 font-mono text-xs text-slate-700 shadow-lg shadow-slate-900/5 dark:text-slate-200">
						⚡ SvelteKit
					</div>
				</div>
				<div style="transform: translate({chipX}px, {chipY}px);" class="will-change-transform">
					<div class="animate-float-delayed glass absolute -left-8 top-1/3 rounded-full px-3.5 py-1.5 font-mono text-xs text-slate-700 shadow-lg shadow-slate-900/5 dark:text-slate-200">
						{'{ TS }'}
					</div>
				</div>
				<div style="transform: translate({chipX}px, {chipY}px);" class="will-change-transform">
					<div class="animate-float glass absolute -bottom-6 right-6 rounded-full px-3.5 py-1.5 font-mono text-xs text-slate-700 shadow-lg shadow-slate-900/5 dark:text-slate-200">
						Tailwind
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Indikator scroll -->
	<Magnetic strength={0.35} class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
		<a
			href="#work"
			style="opacity:{heroIn ? 1 : 0}; transition: opacity 1s ease 1.2s;"
			class="flex flex-col items-center gap-2 text-slate-400"
			aria-label="Scroll ke karya"
		>
			<span class="font-mono text-[10px] uppercase tracking-widest">scroll</span>
			<span class="animate-cue-bob flex h-9 w-5 justify-center rounded-full border-2 border-current pt-1.5">
				<span class="animate-cue-dot h-1.5 w-1 rounded-full bg-current"></span>
			</span>
		</a>
	</Magnetic>
</section>
