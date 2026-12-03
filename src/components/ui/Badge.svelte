<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<span
	class="inline-flex items-center gap-1 rounded-md border border-primary-500/25 bg-primary-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary-700 backdrop-blur-sm dark:text-primary-300"
>
	<span class="text-slate-400/70">[</span>
	{@render children()}
	<span class="text-slate-400/70">]</span>
</span>
