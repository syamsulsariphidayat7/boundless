<script lang="ts">
	import { onMount } from 'svelte';
	import { personal } from '$lib/data/personal';
	import { markBootDone } from '$lib/boot';
	import { prefersReducedMotion } from '$lib/scroll';
	import { uiSound, soundOn } from '$lib/uiSound';
	import HologramGlobe from './HologramGlobe.svelte';

	const BOOT_LINES = [
		'> init core modules ............... OK',
		'> load stack: sveltekit/ts ........ OK',
		'> establish secure link ........... OK',
		'> mount terminal.ui ............... OK',
		'> system online — welcome'
	];

	/**
	 * LoadingScreen (port) — boot hologram: globe wireframe + ring progress
	 * SVG, persentase easing, log boot, lalu tirai sinema membuka dua panel.
	 * Sinyal boot untuk hero dikirim +500ms setelah tirai mulai membuka
	 * (total + 460 + 500) agar tangga hero terlihat utuh.
	 * Suara boot (fase 2): chip SOUND ON/OFF + tick tiap milestone 25% +
	 * chime di 100%, hanya setelah audio ter-unlock oleh gestur (autoplay).
	 */
	let phase = $state<'boot' | 'exit' | 'gone'>('boot');
	let visible = $state(0);
	let progress = $state(0);

	let milestone = 25;
	let chimePlayed = false;
	let unlockedOnce = false;

	const R = 52;
	const CIRC = 2 * Math.PI * R;
	const offset = $derived(CIRC * (1 - progress / 100));

	/* Suara boot: aktifkan lewat gestur (chip) → sweep + tick + chime */
	function toggleSound() {
		if (uiSound.enabled) {
			uiSound.disable();
		} else {
			uiSound.enable();
			uiSound.bootSweep();
			/* Seed milestone ke nilai berikutnya agar tidak ada double-tick saat enable tengah jalan */
			milestone = Math.max(25, Math.ceil(progress / 25) * 25);
		}
	}

	onMount(() => {
		/* Tandai fase boot aktif → gestur pertama (unlock) memutar boot sweep */
		uiSound.setBootActive(true);
		const reduce = prefersReducedMotion();
		const total = reduce ? 1100 : 2350;
		const start = performance.now();
		let raf = 0;
		const tick = (now: number) => {
			const p = Math.min(1, (now - start) / total);
			const eased = 1 - Math.pow(1 - p, 3);
			const pct = Math.round(eased * 100);
			progress = pct;
			/* Frame pertama setelah audio ter-unlock → seed milestone (cegah double-tick) */
			if (uiSound.isUnlocked() && !unlockedOnce) {
				unlockedOnce = true;
				milestone = Math.max(25, Math.ceil(pct / 25) * 25);
			}
			/* Sinkron suara dengan progress — hanya bila audio sudah ter-unlock (autoplay) */
			if (uiSound.enabled && uiSound.isUnlocked()) {
				if (pct >= 100 && !chimePlayed) {
					uiSound.chime();
					chimePlayed = true;
				} else if (pct >= milestone) {
					uiSound.tick();
					milestone += 25;
				}
			}
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		const hide = setTimeout(() => (phase = 'exit'), total + 460);
		const signal = setTimeout(markBootDone, total + 460 + 500);
		const remove = setTimeout(() => (phase = 'gone'), total + 460 + 800);
		const interval = setInterval(
			() => (visible = Math.min(visible + 1, BOOT_LINES.length)),
			reduce ? 90 : 200
		);
		return () => {
			uiSound.setBootActive(false);
			cancelAnimationFrame(raf);
			clearTimeout(hide);
			clearTimeout(signal);
			clearTimeout(remove);
			clearInterval(interval);
		};
	});
</script>

{#if phase !== 'gone'}
	<!-- Tirai atas & bawah — membuka saat loading selesai -->
	<div
		aria-hidden="true"
		class="fixed inset-x-0 top-0 z-[100] h-1/2 bg-slate-950"
		style="transform: translateY({phase === 'exit' ? '-100%' : '0%'}); transition: transform 0.75s cubic-bezier(0.76, 0, 0.24, 1);"
	></div>
	<div
		aria-hidden="true"
		class="fixed inset-x-0 bottom-0 z-[100] h-1/2 bg-slate-950"
		style="transform: translateY({phase === 'exit' ? '100%' : '0%'}); transition: transform 0.75s cubic-bezier(0.76, 0, 0.24, 1);"
	></div>

	<!-- Konten boot -->
	<div
		class="fixed inset-0 z-[101] flex items-center justify-center overflow-hidden bg-slate-950"
		style="opacity:{phase === 'exit' ? 0 : 1}; transform: scale({phase === 'exit'
			? 0.92
			: 1}); transition: opacity 0.4s ease-in, transform 0.4s ease-in;"
	>
		<div
			aria-hidden="true"
			class="cyber-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
		></div>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-3xl"
		></div>
		<!-- Sapuan scanline -->
		<div
			aria-hidden="true"
			class="scan-bar pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-primary-400/[0.06] to-transparent"
			style="animation-duration: 1.5s;"
		></div>

		<div class="relative flex flex-col items-center">
			<!-- Core: globe hologram + ring progress -->
			<div class="relative grid h-44 w-44 place-items-center">
				<div aria-hidden="true" class="absolute inset-0 rounded-full bg-primary-500/5 blur-xl"></div>
				<HologramGlobe class="relative h-40 w-40" />
				<svg aria-hidden="true" class="absolute -inset-2 h-48 w-48 -rotate-90" viewBox="0 0 130 130" fill="none">
					<defs>
						<linearGradient id="boot-ring" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0%" stop-color="#2dd4bf" />
							<stop offset="100%" stop-color="#818cf8" />
						</linearGradient>
					</defs>
					<circle cx="65" cy="65" r={R} stroke="rgba(45,212,191,0.14)" stroke-width="1.5" />
					<circle
						cx="65"
						cy="65"
						r={R}
						stroke="url(#boot-ring)"
						stroke-width="2.5"
						stroke-linecap="round"
						stroke-dasharray={CIRC}
						stroke-dashoffset={offset}
						style="filter: drop-shadow(0 0 6px rgba(45,212,191,0.5));"
					/>
				</svg>
			</div>

			<!-- Persentase besar -->
			<div class="mt-3 font-mono text-5xl font-black tabular-nums tracking-tight text-slate-100">
				{progress}<span class="text-primary-400">%</span>
			</div>

			<!-- Log boot -->
			<div class="mt-4 min-h-[6.5rem] w-[min(88vw,380px)] font-mono text-[11px] leading-relaxed">
				{#each BOOT_LINES.slice(0, visible) as line, i (i)}
					<p class="animate-role-in {i === BOOT_LINES.length - 1 ? 'text-emerald-400' : 'text-slate-400'}">{line}</p>
				{/each}
				<span class="animate-blink text-primary-400">▌</span>
			</div>

			<!-- Bar progress -->
			<div class="mt-3 h-1 w-[min(88vw,380px)] overflow-hidden rounded-full bg-slate-800/80">
				<div
					style="width: {progress}%;"
					class="h-full rounded-full bg-gradient-to-r from-primary-500 via-teal-400 to-primary-400 shadow-[0_0_10px_rgba(45,212,191,0.6)]"
				></div>
			</div>

			<!-- Brand + versi -->
			<div class="mt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-slate-500">
				<span class="h-px w-6 bg-gradient-to-r from-transparent to-primary-500/60"></span>
				{personal.brand.toUpperCase()} {'//'} PORTFOLIO
				<span class="h-px w-6 bg-gradient-to-l from-transparent to-primary-500/60"></span>
			</div>
			<p class="mt-1 font-mono text-[9px] tracking-[0.25em] text-slate-600">v3.0.0 — SYSTEM.READY</p>
		</div>

		<!-- Chip suara — aktifkan via gestur (kebijakan autoplay browser) -->
		<button
			type="button"
			onclick={toggleSound}
			aria-pressed={$soundOn}
			data-sound-toggle
			data-cursor="TOGGLE"
			class="absolute bottom-5 right-5 z-10 flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] backdrop-blur-sm transition-colors {$soundOn
				? 'border-primary-500/40 bg-primary-500/10 text-primary-300'
				: 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-primary-500/40 hover:text-primary-300'}"
		>
			<span class="relative flex h-1.5 w-1.5 {$soundOn ? '' : 'opacity-40'}">
				{#if $soundOn}
					<span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
				{/if}
				<span class="relative inline-flex h-1.5 w-1.5 rounded-full {$soundOn ? 'bg-emerald-400' : 'bg-slate-500'}"></span>
			</span>
			SOUND: {$soundOn ? 'ON' : 'OFF'}
		</button>
	</div>
{/if}
