<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
		class: className = '',
		label,
		cornerClassName = 'border-primary-500/60',
		size = 'sm'
	}: {
		children: Snippet;
		class?: string;
		label?: string;
		cornerClassName?: string;
		size?: 'sm' | 'md';
	} = $props();

	const len = $derived(size === 'sm' ? 'h-3 w-3' : 'h-4 w-4');
	const corner = $derived(`absolute ${len} ${cornerClassName}`);
</script>

<!-- Bingkai HUD dengan 4 bracket sudut + label opsional -->
<div class="relative {className}">
	{#if label}
		<span
			class="absolute -top-2 left-3 z-10 inline-flex items-center gap-1.5 rounded border border-primary-500/30 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-medium tracking-widest text-primary-600 backdrop-blur-md dark:bg-slate-950/70 dark:text-primary-400"
		>
			{label}
		</span>
	{/if}
	<span aria-hidden="true" class="{corner} left-0 top-0 border-l-2 border-t-2"></span>
	<span aria-hidden="true" class="{corner} right-0 top-0 border-r-2 border-t-2"></span>
	<span aria-hidden="true" class="{corner} bottom-0 left-0 border-b-2 border-l-2"></span>
	<span aria-hidden="true" class="{corner} bottom-0 right-0 border-b-2 border-r-2"></span>
	{@render children()}
</div>
