<script lang="ts">
	import { inview } from '$lib/inview';

	let {
		text,
		class: className = '',
		delay = 0,
		stagger = 0.05
	}: { text: string; class?: string; delay?: number; stagger?: number } = $props();

	const words = $derived(text.split(' '));
	let visible = $state(false);
</script>

<!-- Reveal teks per kata: tiap kata meluncur naik dari balik mask saat masuk viewport -->
<span
	use:inview={{ onenter: () => (visible = true), rootMargin: '-60px' }}
	class={className}
	aria-label={text}
>
	{#each words as word, i (i)}
		<span class="inline-block overflow-hidden pb-1 align-bottom">
			<span
				class="inline-block will-change-transform"
				style="transform: translateY({visible ? '0%' : '110%'}); opacity:{visible
					? 1
					: 0}; transition: transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94) {delay +
					i * stagger}s, opacity 0.55s cubic-bezier(0.25,0.46,0.45,0.94) {delay + i * stagger}s;"
				>{word}{i < words.length - 1 ? ' ' : ''}</span
			>
		</span>
	{/each}
</span>
