# AGENTS.md

Aturan kerja untuk agen (dan manusia) yang mengubah repo ini.

## Perintah

```bash
pnpm dev     # pengembangan
pnpm build   # build produksi (adapter-static → build/)
pnpm check   # svelte-check — wajib 0 error sebelum menyatakan selesai
```

Klaim "selesai" hanya sah sesudah `pnpm build` hijau dan `pnpm check` 0 error.

## Aturan data

- Konten (profil, proyek, daftar layanan, marquee) **hanya** boleh hidup di `src/lib/data/`. Komponen dilarang hardcode konten — komponen memanggil lapisan data. Alasannya: sumber data akan diganti API backend nanti, dan komponen tidak boleh ikut berubah.
- Data skill dan riwayat proyek adalah fakta pemiliknya — jangan diubah kecuali diminta eksplisit.

## Aturan i18n

- Semua string UI lewat kamus di `src/lib/i18n.ts` (ID + EN selalu berpasangan).
- Label teknis berikut sengaja tetap Inggris di kedua bahasa: badge ketersediaan hero, log boot LoadingScreen, script HeroTerminal, `SYSTEM.DATA // REAL-TIME`, `TRANSMISSION // SECURE`, `END OF TRANSMISSION`.
- TerminalOverlay (easter egg tombol backtick) sengaja tidak diterjemahkan.

## Aturan tampilan & animasi

- Animasi memakai transisi CSS + `svelte/motion`. Jangan menambah library animasi/framework UI lain.
- Hormati `prefers-reduced-motion` — pola yang sudah ada (boot dipersingkat, showcase jadi grid) wajib dipertahankan.
- Jangan mengubah ukuran kotak/selector elemen generik dengan cara yang melawan layout komponen lain.

## Git

- Commit dibuat lokal; **push hanya manual oleh pemilik dari laptop** (kunci SSH hanya ada di sana). Agen tidak push dari mesin lain.
- Satu perubahan logis per commit; pesan commit singkat dan jelas.
