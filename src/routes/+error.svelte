<script lang="ts">
	import { t } from '$lib/i18n';
	import Button from '$components/ui/Button.svelte';
	import GlitchText from '$components/GlitchText.svelte';
</script>

<svelte:head>
	<title>Syamsul — Portofolio</title>
</svelte:head>

<div class="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
	<div
		aria-hidden="true"
		class="cyber-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
	></div>
	<div class="relative text-center">
		<p class="font-mono text-sm font-medium tracking-widest text-primary-600 dark:text-primary-400">
			<span class="text-slate-400">[</span> ERROR 404 <span class="text-slate-400">{'//'}</span> SIGNAL LOST <span class="text-slate-400">]</span>
		</p>
		<h1 class="mt-4 text-8xl font-bold tracking-tighter sm:text-9xl">
			<GlitchText text="404" auto class="text-gradient-animate" />
		</h1>
		<h2 class="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
			{$t.notFound.title}
		</h2>
		<p class="mx-auto mt-3 max-w-md font-mono text-sm leading-relaxed text-slate-500 dark:text-slate-400">
			<span class="text-primary-500">&gt;</span> request: resource
			<br />
			<span class="text-primary-500">&gt;</span> status: <span class="text-red-500">404_NOT_FOUND</span>
			<br />
			{$t.notFound.body}
		</p>
		<div class="mt-8">
			<Button href="/">
				<span class="font-mono">&lt;- REBOOT // {$t.notFound.back}</span>
			</Button>
		</div>
	</div>
</div>
