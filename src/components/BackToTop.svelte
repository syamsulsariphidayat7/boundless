<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { scrollToTop } from '$lib/scroll';

	let show = $state(false);
	let progress = $state(0);

	onMount(() => {
		function onScroll() {
			const y = window.scrollY;
			show = y > 300;
			const doc = document.documentElement.scrollHeight - window.innerHeight;
			progress = doc > 0 ? Math.min(1, y / doc) : 0;
		}
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	const R = 21;
	const C = 2 * Math.PI * R;
</script>

{#if show}
	<button
		type="button"
		transition:fade={{ duration: 200 }}
		onclick={scrollToTop}
		class="fixed bottom-20 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-slate-200 bg-white/80 shadow-lg backdrop-blur-md transition-all hover:border-primary-500/50 hover:shadow-xl md:bottom-6 md:right-6 dark:border-slate-700 dark:bg-slate-900/80"
		aria-label="Kembali ke atas"
	>
		<svg class="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" fill="none">
			<defs>
				<linearGradient id="top-grad" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stop-color="var(--color-primary-500)" />
					<stop offset="100%" stop-color="var(--color-teal-400)" />
				</linearGradient>
			</defs>
			<circle cx="24" cy="24" r={R} stroke="currentColor" stroke-opacity="0.15" stroke-width="3" />
			<circle
				cx="24"
				cy="24"
				r={R}
				stroke="url(#top-grad)"
				stroke-width="3"
				stroke-linecap="round"
				stroke-dasharray={C}
				stroke-dashoffset={C * (1 - progress)}
			/>
		</svg>
		<svg class="h-5 w-5 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
		</svg>
	</button>
{/if}
