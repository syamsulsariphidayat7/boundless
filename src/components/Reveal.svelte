<script lang="ts">
	import type { Snippet } from 'svelte';
	import { inview } from '$lib/inview';

	/**
	 * AnimatedSection (port) — fade-in + naik saat masuk viewport, sekali.
	 * Pengganti framer-motion: transisi CSS yang dipicu IntersectionObserver.
	 */
	let {
		children,
		class: className = '',
		delay = 0,
		y = 40
	}: { children: Snippet; class?: string; delay?: number; y?: number } = $props();

	let visible = $state(false);
</script>

<div
	use:inview={{ onenter: () => (visible = true), rootMargin: '-100px' }}
	class={className}
	style="opacity:{visible ? 1 : 0}; transform:translateY({visible ? 0 : y}px); transition: opacity 0.6s cubic-bezier(0.25,0.46,0.45,0.94) {delay}s, transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94) {delay}s;"
>
	{@render children()}
</div>
