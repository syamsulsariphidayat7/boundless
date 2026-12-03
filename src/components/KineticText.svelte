<script lang="ts">
	import { elementProgress, mapRange, prefersReducedMotion } from '$lib/scroll';

	/**
	 * KineticText (port) — berat huruf mengikuti kursor: kata terdekat
	 * mengental hingga ~900, yang jauh melangsing ke ~560, ditambah boost
	 * scroll. Di sumber ini spring framer-motion; di sini transisi CSS
	 * font-weight di atas font variable Inter.
	 */
	let { text, class: className = '' }: { text: string; class?: string } = $props();

	const words = $derived(text.split(' '));
	let container: HTMLSpanElement | null = $state(null);
	let centers = $state<number[]>([]);
	let wordEls: (HTMLSpanElement | null)[] = [];
	let cursor = $state(-2);
	let reduce = $state(false);

	const progress = elementProgress(() => container, ['start start', 'end start']);
	const boost = $derived(mapRange($progress, [0, 1], [0, 160]));

	function measure() {
		if (!container) return;
		const rect = container.getBoundingClientRect();
		if (rect.width === 0) return;
		centers = wordEls.map((w) => {
			if (!w) return 0.5;
			const r = w.getBoundingClientRect();
			return (r.left - rect.left + r.width / 2) / rect.width;
		});
	}

	$effect(() => {
		reduce = prefersReducedMotion();
		measure();
		window.addEventListener('resize', measure);
		if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});
		return () => window.removeEventListener('resize', measure);
	});

	/* Ukur ulang saat jumlah kata berubah (ganti bahasa) */
	$effect(() => {
		void words.length;
		measure();
	});

	function weight(i: number): number {
		if (reduce) return 600;
		const center = centers[i] ?? 0.5;
		const d = Math.abs(cursor - center);
		const hover = (1 - Math.min(1, d * 2.4)) * 320;
		return Math.round(Math.min(900, Math.max(560, 560 + hover + boost)));
	}

	function onMouseMove(e: MouseEvent) {
		if (!container) return;
		const rect = container.getBoundingClientRect();
		if (rect.width === 0) return;
		cursor = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
	}
</script>

<span
	bind:this={container}
	onmousemove={onMouseMove}
	onmouseleave={() => (cursor = -2)}
	class={className}
>
	{#each words as word, i (i)}
		<span
			bind:this={wordEls[i]}
			style="font-weight:{weight(i)}; transition: font-weight 0.25s ease-out;"
			>{word}</span
		>{' '}
	{/each}
</span>
