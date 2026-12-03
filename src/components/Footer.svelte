<script lang="ts">
	import { personal } from '$lib/data/personal';
	import { t, type Dict } from '$lib/i18n';
	import VisitorCounter from './VisitorCounter.svelte';
	import SocialLinks from './SocialLinks.svelte';
	import Magnetic from './Magnetic.svelte';
	import DecryptText from './DecryptText.svelte';
	import Button from './ui/Button.svelte';

	const QUICK_LINKS: { href: string; labelKey: keyof Dict['nav'] }[] = [
		{ href: '/#work', labelKey: 'featured' },
		{ href: '/#about', labelKey: 'about' },
		{ href: '/projects', labelKey: 'projects' },
		{ href: '/#contact', labelKey: 'contact' }
	];

	const year = new Date().getFullYear();
</script>

<footer class="relative z-10 overflow-hidden border-t border-slate-200 dark:border-slate-800">
	<div
		aria-hidden="true"
		class="circuit absolute inset-x-0 top-0 h-10 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
	></div>
	<div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/70 to-transparent"></div>

	<!-- Finale layar penuh -->
	<div class="relative flex min-h-[72vh] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
		<div
			aria-hidden="true"
			class="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary-500/10 blur-3xl"
		></div>
		<p class="font-mono text-xs tracking-[0.3em] text-slate-400">
			<span class="text-primary-500">[</span> END OF TRANSMISSION <span class="text-primary-500">]</span>
		</p>
		<h2 class="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-slate-100">
			<DecryptText text={$t.footer.finaleQ} />
			<br />
			<span class="text-gradient">{$t.footer.finaleTalk}</span>
		</h2>
		<p class="mt-6 max-w-md leading-relaxed text-slate-500 dark:text-slate-400">
			{$t.footer.finaleBody}
		</p>
		<div class="mt-9 flex flex-wrap items-center justify-center gap-4">
			<Magnetic strength={0.2}>
				<Button href="mailto:{personal.email}?subject={encodeURIComponent($t.contact.subject)}">
					{$t.footer.startChat}
					<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
					</svg>
				</Button>
			</Magnetic>
			<Magnetic strength={0.2}>
				<Button href="https://wa.me/{personal.phone.replace(/^0/, '62')}" variant="outline">
					WhatsApp
				</Button>
			</Magnetic>
		</div>
		<SocialLinks class="mt-8 gap-3" />
	</div>

	<!-- Bottom bar -->
	<div class="border-t border-slate-200 dark:border-slate-800">
		<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
			<p>&copy; {year} {personal.name}. {$t.footer.rights}</p>
			<nav class="flex items-center gap-4">
				{#each QUICK_LINKS as l (l.href)}
					<a href={l.href} class="transition-colors hover:text-primary-600 dark:hover:text-primary-400">
						{$t.nav[l.labelKey]}
					</a>
				{/each}
			</nav>
			<div class="flex items-center gap-4">
				<p class="flex items-center gap-1.5 font-mono text-[11px]">
					<span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
					SYS.CORE v2.1 — ONLINE
				</p>
				<VisitorCounter />
			</div>
		</div>
	</div>
</footer>
