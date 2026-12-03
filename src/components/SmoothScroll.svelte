<script lang="ts">
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import { prefersReducedMotion, setLenisInstance } from '$lib/scroll';

	/**
	 * SmoothScroll (port) — inisialisasi Lenis (autoRaf, touch native) +
	 * intercept klik anchor satu halaman; instance dibagikan via $lib/scroll
	 * agar modal bisa pause/play. Nonaktif saat prefers-reduced-motion.
	 */
	onMount(() => {
		if (prefersReducedMotion()) return;

		const lenis = new Lenis({
			autoRaf: true,
			duration: 1.15,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true
		});
		setLenisInstance(lenis);

		const onClick = (e: MouseEvent) => {
			const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
			if (!anchor) return;
			const href = anchor.getAttribute('href') || '';
			const [path, hash] = href.split('#');
			if (!hash) return;
			const current = window.location.pathname;
			if (path && path !== current && !(path === '/' && current === '/')) return;
			const target = document.getElementById(hash);
			if (!target) return;
			e.preventDefault();
			lenis.scrollTo(target, { offset: -84 });
			history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${hash}`);
		};

		window.addEventListener('click', onClick);
		return () => {
			window.removeEventListener('click', onClick);
			setLenisInstance(null);
			lenis.destroy();
		};
	});
</script>
