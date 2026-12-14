<script lang="ts">
	import { onMount } from 'svelte';

	/* Widget HUD telemetry (desktop): jam live, tanggal, koordinat, status link, equalizer sinyal.
	   Lewat hero (scroll > 600px) panel menyusut jadi strip tipis jam + sinyal
	   supaya tidak menutupi konten (link Demo kartu proyek) di bawahnya. */
	let now = $state<Date | null>(null);
	let scrolled = $state(false);

	onMount(() => {
		now = new Date();
		const id = setInterval(() => (now = new Date()), 1000);
		const onScroll = () => (scrolled = window.scrollY > 600);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			clearInterval(id);
			window.removeEventListener('scroll', onScroll);
		};
	});

	const time = $derived(
		now ? now.toLocaleTimeString('id-ID', { hour12: false }) : '--:--:--'
	);
	const date = $derived(
		now
			? now.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })
			: '--/--/----'
	);
	const bars = [10, 16, 8, 14, 11];
</script>

<div class="fixed bottom-5 left-20 z-30 hidden lg:block">
	<div
		class="glass relative rounded-xl transition-all duration-300 ease-out {scrolled
			? 'px-3 py-2'
			: 'px-4 pb-3 pt-4'}"
	>
		{#if !scrolled}
			<span class="absolute -top-2 left-3 rounded border border-primary-500/30 bg-white/70 px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.25em] text-primary-600 backdrop-blur-md dark:bg-slate-950/70 dark:text-primary-400">
				TELEMETRY
			</span>
		{/if}
		<span aria-hidden="true" class="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-primary-500/60"></span>
		<span aria-hidden="true" class="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-primary-500/60"></span>
		<span aria-hidden="true" class="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-primary-500/60"></span>
		<span aria-hidden="true" class="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-primary-500/60"></span>

		{#if scrolled}
			<div
				aria-hidden="true"
				class="flex items-center gap-2.5 font-mono text-[10px] leading-none text-slate-500 dark:text-slate-400"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(52,211,153,0.9)]"></span>
				<span class="text-slate-800 dark:text-slate-100"
					>{time} <span class="text-primary-500">WIB</span></span
				>
				<span class="flex items-end gap-0.5">
					{#each bars as h, i (i)}
						<span class="eq-bar w-0.5 rounded-sm bg-primary-500/80" style="height:{h}px; animation-delay:{i * 0.13}s"></span>
					{/each}
				</span>
			</div>
		{:else}
			<div aria-hidden="true" class="space-y-1.5 font-mono text-[10px] leading-none text-slate-500 dark:text-slate-400">
				<div class="flex items-center justify-between gap-6">
					<span>TIME</span>
					<span class="text-slate-800 dark:text-slate-100">{time} <span class="text-primary-500">WIB</span></span>
				</div>
				<div class="flex items-center justify-between gap-6">
					<span>DATE</span>
					<span class="text-slate-800 dark:text-slate-100">{date}</span>
				</div>
				<div class="flex items-center justify-between gap-6">
					<span>GPS</span>
					<span class="text-slate-800 dark:text-slate-100">6.2°S / 106.8°E</span>
				</div>
				<div class="flex items-center justify-between gap-6">
					<span>LINK</span>
					<span class="flex items-center gap-1.5 text-emerald-500">
						<span class="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(52,211,153,0.9)]"></span>
						STABLE
					</span>
				</div>
				<div class="flex items-center justify-between gap-6 border-t border-slate-200/70 pt-1.5 dark:border-slate-700/60">
					<span>SIGNAL</span>
					<span class="flex items-end gap-0.5">
						{#each bars as h, i (i)}
							<span class="eq-bar w-0.5 rounded-sm bg-primary-500/80" style="height:{h}px; animation-delay:{i * 0.13}s"></span>
						{/each}
						<span class="ml-1.5 text-primary-500">98.7%</span>
					</span>
				</div>
			</div>
			<p class="mt-1.5 font-mono text-[9px] tracking-wider text-slate-400">
				HINT: tekan <kbd class="rounded border border-primary-500/30 bg-primary-500/10 px-1 text-primary-500">`</kbd> buka terminal
			</p>
		{/if}
	</div>
</div>
