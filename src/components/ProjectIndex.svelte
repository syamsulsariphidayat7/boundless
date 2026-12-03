<script lang="ts">
	import { fade } from 'svelte/transition';
	import { t, projectText } from '$lib/i18n';
	import { projects, type Project } from '$lib/data/projects';
	import { startSmoothScroll, stopSmoothScroll } from '$lib/scroll';
	import { inview } from '$lib/inview';
	import Badge from './ui/Badge.svelte';

	const total = projects.length;

	/**
	 * ProjectIndex (port) — list baris index proyek + modal detail.
	 * Baris: nomor mono, thumbnail, judul, ringkasan, 4 tag pertama,
	 * label PRJ-0X, lingkaran panah berputar 45° saat hover.
	 * Modal: header terminal, gambar, Badge, tombol Demo/Kode,
	 * PREV/NEXT + navigasi panah keyboard, scroll dikunci selama terbuka.
	 */
	let open = $state<number | null>(null);
	let rowVisible = $state<boolean[]>([]);

	const active = $derived(open !== null ? projects[open] : null);
	const activeText = $derived(active ? projectText($t, active) : null);

	function close() {
		open = null;
	}
	function step(dir: 1 | -1) {
		if (open !== null) open = (open + dir + total) % total;
	}

	$effect(() => {
		if (open === null) return;
		stopSmoothScroll();
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') close();
			if (e.key === 'ArrowRight') step(1);
			if (e.key === 'ArrowLeft') step(-1);
		};
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('keydown', onKey);
			startSmoothScroll();
		};
	});

	function rowText(project: Project) {
		return projectText($t, project);
	}
</script>

<!-- Kepala index -->
<div class="flex items-center justify-between px-1 pb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
	<span>{$t.projectsPage.indexHead}</span>
	<span>{String(total).padStart(2, '0')} {$t.projectsPage.items}</span>
</div>

<!-- List baris -->
<div class="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white/60 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/40">
	{#each projects as project, i (project.id)}
		{@const text = rowText(project)}
		<button
			type="button"
			onclick={() => (open = i)}
			data-cursor="OPEN"
			use:inview={{ onenter: () => (rowVisible[i] = true), rootMargin: '-40px' }}
			style="opacity:{rowVisible[i] ? 1 : 0}; transform: translateY({rowVisible[i]
				? 0
				: 24}px); transition: opacity 0.45s ease {i * 0.05}s, transform 0.45s ease {i * 0.05}s;"
			class="group flex w-full items-center gap-4 px-4 py-4 text-left transition-colors duration-200 hover:bg-primary-500/5 sm:gap-6 sm:px-6"
		>
			<span class="w-8 shrink-0 font-mono text-sm font-medium text-primary-500">
				{String(i + 1).padStart(2, '0')}
			</span>

			<img
				src={project.image}
				alt=""
				loading="lazy"
				class="h-12 w-[4.5rem] shrink-0 rounded-lg object-cover sm:h-14 sm:w-24"
			/>

			<span class="min-w-0 flex-1">
				<span class="block truncate text-base font-semibold text-slate-900 transition-colors group-hover:text-primary-500 dark:text-slate-100">
					{text.title}
				</span>
				<span class="mt-0.5 block truncate text-sm text-slate-500 dark:text-slate-400">
					{text.description}
				</span>
				<span class="mt-1 block truncate font-mono text-[11px] tracking-wide text-slate-400">
					{project.tags.slice(0, 4).join(' · ')}
				</span>
			</span>

			<span class="hidden shrink-0 font-mono text-[11px] tracking-widest text-slate-400 md:block">
				PRJ-{String(i + 1).padStart(2, '0')}
			</span>

			<span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary-500/30 text-primary-500 transition-transform duration-300 group-hover:rotate-45">
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
				</svg>
			</span>
		</button>
	{/each}
</div>

<!-- Modal detail proyek -->
{#if active && open !== null && activeText}
	<div transition:fade={{ duration: 200 }} class="fixed inset-0 z-[85] flex items-center justify-center p-4">
		<div
			class="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
			onclick={close}
			aria-hidden="true"
		></div>
		<div
			role="dialog"
			aria-modal="true"
			aria-label={active.title}
			class="animate-modal-pop relative w-full max-w-2xl overflow-hidden rounded-2xl border border-primary-500/25 bg-white shadow-2xl shadow-primary-500/10 dark:bg-slate-900"
		>
			<!-- Header terminal -->
			<div class="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
				<span class="flex items-center gap-1.5">
					<span class="h-2.5 w-2.5 rounded-full bg-red-400/80"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-yellow-400/80"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
					<span class="ml-2 font-mono text-[10px] text-slate-400">
						proyek_0{open + 1}.tsx — {active.id}
					</span>
				</span>
				<button
					type="button"
					onclick={close}
					data-cursor="CLOSE"
					aria-label="Tutup"
					class="grid h-7 w-7 place-items-center rounded-md border border-slate-200 font-mono text-xs text-slate-500 transition-colors hover:border-primary-500/40 hover:text-primary-500 dark:border-slate-700 dark:text-slate-400"
				>
					✕
				</button>
			</div>

			<!-- Isi -->
			<div class="max-h-[70vh] overflow-y-auto">
				<div class="relative aspect-video overflow-hidden">
					<img src={active.image} alt={activeText.title} class="h-full w-full object-cover" />
					<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
					<span class="absolute left-4 top-4 font-mono text-[11px] tracking-[0.3em] text-primary-300">
						PRJ-{String(open + 1).padStart(2, '0')}
					</span>
				</div>
				<div class="p-6">
					<h3 class="text-2xl font-bold text-slate-900 dark:text-slate-100">{activeText.title}</h3>
					<p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{activeText.description}</p>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each active.tags as tag (tag)}
							<Badge>{tag}</Badge>
						{/each}
					</div>
					<div class="mt-6 flex flex-wrap gap-3">
						{#if active.liveUrl}
							<a
								href={active.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-teal-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-primary-500/25 transition-shadow hover:shadow-primary-500/40"
							>
								{$t.projectsPage.demo}
								<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
								</svg>
							</a>
						{/if}
						{#if active.repoUrl}
							<a
								href={active.repoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-primary-500/40 hover:text-primary-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-primary-300"
							>
								{$t.projectsPage.code}
							</a>
						{/if}
					</div>
				</div>
			</div>

			<!-- Navigasi prev/next -->
			<div class="flex items-center justify-between border-t border-slate-200 px-4 py-3 dark:border-slate-800">
				<button
					type="button"
					onclick={() => step(-1)}
					class="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-slate-500 transition-colors hover:text-primary-500 dark:text-slate-400"
				>
					<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
					</svg>
					PREV
				</button>
				<span class="font-mono text-xs tracking-widest text-slate-400">0{open + 1} / 0{total}</span>
				<button
					type="button"
					onclick={() => step(1)}
					class="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-slate-500 transition-colors hover:text-primary-500 dark:text-slate-400"
				>
					NEXT
					<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
					</svg>
				</button>
			</div>
		</div>
	</div>
{/if}
