import path from 'node:path';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { serwist } from '@serwist/vite';
import { defineConfig } from 'vite';

/* Revisi precache untuk rute HTML (hindari respons precache basi) —
   setara sumber yang memakai hash commit git; proyek ini bukan repo git,
   jadi pakai cap waktu build. */
const revision = Date.now().toString();

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit(),
		serwist({
			swSrc: 'src/sw.ts',
			/* SW ditulis ke output klien SvelteKit; adapter-static menyalinnya
			   ke build/ bersama aset lain. (Menulis langsung ke build/ tidak
			   bisa: adapter mengosongkan build/ setelah plugin Vite selesai,
			   dan glob atas build/ pada clean build belum ada isinya.) */
			swDest: path.resolve('.svelte-kit/output/client/sw.js'),
			globDirectory: path.resolve('.svelte-kit/output/client'),
			globPatterns: ['**/*.{js,css,html,svg,png,jpg,ico,webmanifest,pdf,woff2}'],
			globIgnores: ['sw.js'],
			/* Halaman HTML ter-prerender tidak ada di output klien — daftarkan
			   rutenya eksplisit (sumber juga begitu: hanya "/" ditambah). */
			additionalPrecacheEntries: [
				{ url: '/', revision },
				{ url: '/projects.html', revision }
			],
			injectionPoint: 'self.__SW_MANIFEST',
			rollupFormat: 'iife'
		})
	]
});
