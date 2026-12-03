import { writable } from 'svelte/store';

/**
 * bootSignal — sinyal satu arah "loading screen selesai" (tirai mulai
 * membuka). LoadingScreen memanggil markBootDone(); HeroSection
 * berlangganan supaya animasi masuk hero BARU berjalan saat tirai
 * membuka — bukan di balik layar boot.
 */
export const booted = writable(false);

export function markBootDone() {
	booted.set(true);
}
