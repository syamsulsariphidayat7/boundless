<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { t } from '$lib/i18n';
	import { personal } from '$lib/data/personal';

	interface BeforeInstallPromptEvent extends Event {
		prompt: () => void;
	}

	let deferredPrompt = $state<BeforeInstallPromptEvent | null>(null);
	let show = $state(false);
	let dismissed = $state(false);

	onMount(() => {
		dismissed = !!localStorage.getItem('pwa-dismissed');
		function handler(e: Event) {
			e.preventDefault();
			deferredPrompt = e as BeforeInstallPromptEvent;
			show = true;
		}
		window.addEventListener('beforeinstallprompt', handler);
		return () => window.removeEventListener('beforeinstallprompt', handler);
	});

	function handleInstall() {
		if (!deferredPrompt) return;
		deferredPrompt.prompt();
		show = false;
	}

	function handleDismiss() {
		show = false;
		dismissed = true;
		localStorage.setItem('pwa-dismissed', 'true');
	}
</script>

{#if !dismissed && show}
	<div
		transition:fly={{ y: 80, duration: 300, opacity: 0 }}
		class="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-md md:bottom-6 md:left-auto md:right-6 md:mx-0"
	>
		<div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900">
			<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600">
				<svg class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
				</svg>
			</div>
			<div class="min-w-0 flex-1">
				<p class="text-sm font-semibold text-slate-900 dark:text-slate-100">
					{$t.install.title} {personal.brand}
				</p>
				<p class="truncate text-xs text-slate-500 dark:text-slate-400">{$t.install.subtitle}</p>
			</div>
			<button
				type="button"
				onclick={handleInstall}
				class="shrink-0 rounded-xl bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
			>
				{$t.install.install}
			</button>
			<button
				type="button"
				onclick={handleDismiss}
				class="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-300"
				aria-label="Tutup"
			>
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>
	</div>
{/if}
