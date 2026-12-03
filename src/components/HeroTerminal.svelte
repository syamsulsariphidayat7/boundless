<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/scroll';

	type Seg = { t: string; c: string };
	type Line = { segs: Seg[]; speed?: number; pause?: number };

	/* Sesi terminal: perintah + output yang "diketik" oleh mesin (persis sumber) */
	const SCRIPT: Line[] = [
		{
			segs: [
				{ t: '$ ', c: 'text-primary-600 dark:text-primary-400' },
				{ t: 'whoami', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 500
		},
		{
			segs: [{ t: '> syamsul — full-stack developer', c: 'text-slate-500 dark:text-slate-400' }],
			speed: 14,
			pause: 380
		},
		{
			segs: [
				{ t: '$ ', c: 'text-primary-600 dark:text-primary-400' },
				{ t: 'cat ', c: 'text-slate-700 dark:text-slate-200' },
				{ t: 'dev.ts', c: 'text-sky-600 dark:text-sky-400' }
			],
			pause: 500
		},
		{
			segs: [
				{ t: 'const ', c: 'text-purple-600 dark:text-purple-400' },
				{ t: 'dev', c: 'text-sky-600 dark:text-sky-400' },
				{ t: ' = {', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 220
		},
		{
			segs: [
				{ t: '  name: ', c: 'text-purple-600 dark:text-purple-400' },
				{ t: '"Syamsul"', c: 'text-emerald-600 dark:text-emerald-400' },
				{ t: ',', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 220
		},
		{
			segs: [
				{ t: '  stack: [', c: 'text-slate-700 dark:text-slate-200' },
				{ t: '"SvelteKit"', c: 'text-emerald-600 dark:text-emerald-400' },
				{ t: ', ', c: 'text-slate-700 dark:text-slate-200' },
				{ t: '"TS"', c: 'text-emerald-600 dark:text-emerald-400' },
				{ t: ']', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 220
		},
		{
			segs: [
				{ t: '  hireable: ', c: 'text-purple-600 dark:text-purple-400' },
				{ t: 'true', c: 'text-amber-600 dark:text-amber-400' },
				{ t: ',', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 220
		},
		{
			segs: [{ t: '};', c: 'text-slate-700 dark:text-slate-200' }],
			pause: 320
		},
		{
			segs: [
				{ t: '$ ', c: 'text-primary-600 dark:text-primary-400' },
				{ t: 'npm run deploy', c: 'text-slate-700 dark:text-slate-200' }
			],
			pause: 650
		},
		{
			segs: [
				{ t: '✓ build ok', c: 'text-emerald-600 dark:text-emerald-400' },
				{ t: ' · 0 errors · ', c: 'text-slate-500 dark:text-slate-400' },
				{ t: '12.4s', c: 'text-sky-600 dark:text-sky-400' }
			],
			speed: 16,
			pause: 420
		},
		{
			segs: [
				{ t: '✓ live → ', c: 'text-emerald-600 dark:text-emerald-400' },
				{ t: 'boundless.my.id', c: 'text-primary-600 dark:text-primary-400' }
			],
			speed: 16,
			pause: 3400
		}
	];

	const lineLen = (i: number) => SCRIPT[i].segs.reduce((n, s) => n + s.t.length, 0);

	let {
		class: className = '',
		size = 'sm'
	}: { class?: string; size?: 'sm' | 'lg' } = $props();

	const lg = $derived(size === 'lg');
	let root: HTMLDivElement | null = $state(null);
	let reduce = $state(false);
	let active = $state(true);
	let line = $state(0);
	let char = $state(0);
	const done = $derived(line === SCRIPT.length - 1 && char >= lineLen(line));
	const showAll = $derived(reduce || done);

	onMount(() => {
		reduce = prefersReducedMotion();
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onChange = () => (reduce = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	/* Pause saat terminal keluar dari layar */
	$effect(() => {
		if (!root) return;
		const io = new IntersectionObserver(([e]) => (active = e.isIntersecting), { threshold: 0.15 });
		io.observe(root);
		return () => io.disconnect();
	});

	/* Mesin mengetik: state → timeout berikutnya */
	$effect(() => {
		if (reduce || !active) return;
		let t: ReturnType<typeof setTimeout>;
		if (done) {
			t = setTimeout(() => {
				line = 0;
				char = 0;
			}, SCRIPT[SCRIPT.length - 1].pause ?? 3000);
		} else if (char < lineLen(line)) {
			t = setTimeout(() => (char = char + 1), SCRIPT[line].speed ?? 26);
		} else if (line < SCRIPT.length - 1) {
			t = setTimeout(() => {
				line = line + 1;
				char = 0;
			}, SCRIPT[line].pause ?? 300);
		}
		return () => clearTimeout(t);
	});

	/* Potongan segmen yang sudah terketik untuk satu baris */
	function segments(ln: Line, limit: number): { text: string; c: string }[] {
		const out: { text: string; c: string }[] = [];
		let remaining = limit;
		for (const s of ln.segs) {
			const take = Math.max(0, Math.min(s.t.length, remaining));
			remaining -= take;
			if (take > 0) out.push({ text: s.t.slice(0, take), c: s.c });
		}
		return out;
	}
</script>

<div bind:this={root} aria-hidden="true" class={className}>
	<!-- Chrome jendela -->
	<div class={lg ? 'flex items-center gap-2 px-5 pb-0 pt-4' : 'flex items-center gap-1.5 px-4 pb-0 pt-3'}>
		<span class="{lg ? 'h-3 w-3' : 'h-2.5 w-2.5'} rounded-full bg-red-400"></span>
		<span class="{lg ? 'h-3 w-3' : 'h-2.5 w-2.5'} rounded-full bg-yellow-400"></span>
		<span class="{lg ? 'h-3 w-3' : 'h-2.5 w-2.5'} rounded-full bg-emerald-400"></span>
		<span class="ml-2 font-mono {lg ? 'text-[11px]' : 'text-[10px]'} text-slate-400">developer.ts</span>
		<span class="ml-auto font-mono {lg ? 'text-[11px]' : 'text-[10px]'} text-primary-500/70">● REC</span>
	</div>

	<pre
		class={lg
			? 'min-h-[312px] overflow-x-auto px-5 pb-5 pt-3 font-mono text-[13px] leading-loose'
			: 'overflow-x-auto px-4 pb-4 pt-2 font-mono text-[11px] leading-relaxed'}><code
			>{#each SCRIPT as ln, i (i)}{#if showAll || i <= line}<span class="block">{#each segments(ln, showAll ? Infinity : i === line ? char : Infinity) as seg, si (si)}<span class={seg.c}>{seg.text}</span>{/each}{#if !showAll && i === line}<span class="animate-blink ml-0.5 inline-block {lg ? 'h-3.5 w-2' : 'h-3 w-1.5'} translate-y-0.5 bg-primary-500"></span>{/if}</span>{/if}{/each}{#if showAll}<span class="block"><span class="animate-blink ml-0.5 inline-block {lg ? 'h-3.5 w-2' : 'h-3 w-1.5'} translate-y-0.5 bg-primary-500"></span></span>{/if}</code
		></pre>
</div>
