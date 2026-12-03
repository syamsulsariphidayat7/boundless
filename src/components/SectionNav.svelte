<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/scroll';

	const SECTIONS = [
		{ id: 'start', label: 'START', num: '01' },
		{ id: 'work', label: 'KARYA', num: '02' },
		{ id: 'services', label: 'LAYANAN', num: '03' },
		{ id: 'about', label: 'TENTANG', num: '04' },
		{ id: 'stats', label: 'DATA', num: '05' },
		{ id: 'contact', label: 'KONTAK', num: '06' }
	];

	/* Minimap section ala HUD di tepi kanan (desktop). */
	let active = $state('');
	let reduce = $state(false);

	onMount(() => {
		reduce = prefersReducedMotion();
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.filter((e) => e.isIntersecting);
				if (!visible.length) return;
				const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
				active = top.target.id;
			},
			{ rootMargin: '-45% 0px -45% 0px', threshold: 0 }
		);
		SECTIONS.forEach((s) => {
			const el = document.getElementById(s.id);
			if (el) observer.observe(el);
		});
		return () => observer.disconnect();
	});
</script>

{#if !reduce}
	<nav
		aria-label="Navigasi section"
		class="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
	>
		{#each SECTIONS as s (s.id)}
			{@const isActive = active === s.id}
			<a
				href="#{s.id}"
				aria-current={isActive ? 'true' : undefined}
				class="group flex items-center gap-2.5 py-0.5"
			>
				<span
					class="font-mono text-[10px] tracking-widest transition-all duration-300 {isActive
						? 'text-primary-500 opacity-100'
						: 'text-slate-400 opacity-0 group-hover:opacity-100'}"
				>
					{s.num}
				</span>
				<span
					class="font-mono text-[10px] tracking-[0.25em] transition-all duration-300 {isActive
						? 'text-primary-500 opacity-100'
						: 'text-slate-400/80 opacity-0 group-hover:text-slate-500 group-hover:opacity-100 dark:group-hover:text-slate-300'}"
				>
					{s.label}
				</span>
				<span
					class="h-px transition-all duration-300 {isActive
						? 'w-8 bg-primary-500 shadow-[0_0_8px_rgba(20,184,166,0.8)]'
						: 'w-5 bg-slate-300 group-hover:w-8 group-hover:bg-slate-400 dark:bg-slate-700'}"
				></span>
			</a>
		{/each}
	</nav>
{/if}
