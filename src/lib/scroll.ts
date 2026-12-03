import type Lenis from 'lenis';
import { readable, type Readable } from 'svelte/store';

/* Instance Lenis dibagikan agar komponen lain (mis. modal) bisa pause/play scroll */
let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
	lenisInstance = instance;
}

export function stopSmoothScroll() {
	lenisInstance?.stop();
}

export function startSmoothScroll() {
	lenisInstance?.start();
}

export function scrollToTop() {
	if (lenisInstance) lenisInstance.scrollTo(0);
	else window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function prefersReducedMotion(): boolean {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Interpolasi linear antar titik kunci (setara useTransform framer-motion). */
export function mapRange(v: number, input: number[], output: number[]): number {
	if (v <= input[0]) return output[0];
	for (let i = 1; i < input.length; i++) {
		if (v <= input[i]) {
			const t = (v - input[i - 1]) / (input[i] - input[i - 1]);
			return lerp(output[i - 1], output[i], t);
		}
	}
	return output[output.length - 1];
}

type Point = 'start' | 'center' | 'end';
export type OffsetPair = [string, string];

function parseOffset(token: string): [Point, Point] {
	const [a, b] = token.trim().split(/\s+/) as [Point, Point];
	return [a, b];
}

function pointPos(base: number, size: number, p: Point): number {
	return p === 'start' ? base : p === 'center' ? base + size / 2 : base + size;
}

/**
 * Progress scroll elemen — setara useScroll({ target, offset }) framer-motion.
 * Mengembalikan Readable<number> 0..1 yang diperbarui saat scroll/resize
 * (dijadwalkan via rAF). Offset dalam format framer: ["start end", "end start"].
 */
export function elementProgress(
	getEl: () => HTMLElement | null | undefined,
	offset: OffsetPair = ['start end', 'end start']
): Readable<number> {
	return readable(0, (set) => {
		if (typeof window === 'undefined') return () => {};
		const [o1, o2] = [parseOffset(offset[0]), parseOffset(offset[1])];
		let raf = 0;
		let queued = false;

		const compute = () => {
			queued = false;
			const el = getEl();
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const docTop = rect.top + window.scrollY;
			const vh = window.innerHeight;
			const s1 = pointPos(docTop, rect.height, o1[0]) - pointPos(0, vh, o1[1]);
			const s2 = pointPos(docTop, rect.height, o2[0]) - pointPos(0, vh, o2[1]);
			const y = window.scrollY;
			set(s2 === s1 ? (y >= s2 ? 1 : 0) : clamp01((y - s1) / (s2 - s1)));
		};
		const schedule = () => {
			if (queued) return;
			queued = true;
			raf = requestAnimationFrame(compute);
		};
		compute();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	});
}

/** Progress scroll seluruh halaman (0 di atas, 1 di bawah). */
export function pageProgress(): Readable<number> {
	return readable(0, (set) => {
		if (typeof window === 'undefined') return () => {};
		let queued = false;
		let raf = 0;
		const compute = () => {
			queued = false;
			const doc = document.documentElement.scrollHeight - window.innerHeight;
			set(doc > 0 ? clamp01(window.scrollY / doc) : 0);
		};
		const schedule = () => {
			if (queued) return;
			queued = true;
			raf = requestAnimationFrame(compute);
		};
		compute();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	});
}
