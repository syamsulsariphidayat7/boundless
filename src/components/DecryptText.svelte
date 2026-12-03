<script lang="ts">
	import { prefersReducedMotion } from '$lib/scroll';

	const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';

	let {
		text,
		class: className = '',
		speed = 26
	}: { text: string; class?: string; speed?: number } = $props();

	let display = $state('');
	let timer: ReturnType<typeof setTimeout> | null = null;

	/* Ikuti teks terbaru (mis. label nav aktif bertambah bracket) */
	$effect(() => {
		display = text;
		if (timer) clearTimeout(timer);
	});

	function run() {
		if (prefersReducedMotion()) return;
		if (timer) clearTimeout(timer);
		let frame = 0;
		const total = text.length;
		const settle = Math.max(8, Math.floor(total * 0.6));
		const step = () => {
			frame += 1;
			let out = '';
			for (let i = 0; i < total; i++) {
				const ch = text[i];
				if (ch === ' ') {
					out += ' ';
					continue;
				}
				if (i < Math.floor((total * frame) / settle)) out += text[i];
				else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
			}
			display = out;
			if (frame < settle) timer = setTimeout(step, speed);
			else display = text;
		};
		step();
	}

	function reset() {
		if (timer) clearTimeout(timer);
		display = text;
	}
</script>

<span onmouseenter={run} onmouseleave={reset} aria-label={text} class={className}>{display}</span>
