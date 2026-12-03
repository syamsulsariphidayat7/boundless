# Boundless

Situs pribadi Syamsul — satu halaman utama + halaman proyek, dwibahasa (ID/EN), PWA, estetika gelap.

## Stack

- **SvelteKit 2 + Svelte 5** (runes) + TypeScript
- **Tailwind CSS 4**
- **Three.js** (starfield 3D) + **Lenis** (smooth scroll)
- **Serwist** — service worker PWA (precache penuh)
- Output **statis 100%** (`adapter-static`, prerender semua rute) — tanpa server

## Menjalankan

```bash
pnpm install
pnpm dev        # server pengembangan
pnpm build      # hasil produksi di folder build/
pnpm preview    # pratinjau hasil build
pnpm check      # svelte-check (harus 0 error)
```

## Struktur

- `src/lib/data/` — **satu-satunya sumber konten** (profil, proyek, teks situs). Komponen tidak menulis konten langsung; semua lewat lapisan ini, supaya nanti bisa diganti API tanpa mengubah komponen.
- `src/lib/i18n.ts` — kamus ID/EN + store bahasa (tersimpan di `localStorage`, kunci `pf-lang`).
- `src/components/` — komponen UI per bagian halaman.
- `src/routes/` — `/` (beranda) dan `/projects` (daftar + modal detail).
- `static/` — aset publik (gambar proyek, ikon, font Inter self-host, `resume.pdf`).

## Deploy

Hasil `build/` adalah situs statis utuh — bisa di-host di static host mana pun (Vercel, Cloudflare Pages, Netlify, server statis biasa). Domain produksi: `boundless.my.id`.
