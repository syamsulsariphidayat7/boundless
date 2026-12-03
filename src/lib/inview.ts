/**
 * Action `inview` — IntersectionObserver sekali tembak (setara
 * useInView(..., { once: true, margin }) framer-motion).
 * Memanggil `onenter` saat elemen masuk viewport; dengan `once: true`
 * (bawaan) observer langsung dilepas.
 */
export interface InviewParams {
	onenter?: () => void;
	once?: boolean;
	rootMargin?: string;
	threshold?: number;
}

export function inview(node: HTMLElement, params: InviewParams = {}) {
	let current = params;
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					current.onenter?.();
					if (current.once !== false) observer.disconnect();
				}
			}
		},
		{ rootMargin: current.rootMargin ?? '0px', threshold: current.threshold ?? 0 }
	);
	observer.observe(node);
	return {
		update(next: InviewParams) {
			current = next;
		},
		destroy() {
			observer.disconnect();
		}
	};
}
