<script lang="ts">
	import { elementProgress } from '$lib/scroll';
	import StatItem, { type Stat } from './StatItem.svelte';

	let { items }: { items: Stat[] } = $props();

	let container: HTMLDivElement | null = $state(null);
	const progress = elementProgress(() => container, ['start end', 'end start']);
</script>

<div bind:this={container} class="mx-auto grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-4">
	{#each items as item, index (item.label)}
		<StatItem {item} {index} progress={$progress} total={items.length} />
	{/each}
</div>
