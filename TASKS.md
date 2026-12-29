# TASKS.md — Tahapan Pengerjaan Bertahap

Kerjakan dan verifikasi satu fase penuh sebelum pindah ke fase berikutnya. Acuan: `PRD.md` dan `DESIGN.md`. Jika `AGENT.md` berbeda soal komponen atau font, ikuti kedua dokumen tersebut.

## Fase 1: Setup & Fondasi Tema
- [ ] Inisialisasi Next.js (App Router, `src/`, TypeScript strict, Tailwind CSS); instal `framer-motion` dan `lucide-react`.
- [ ] Pasang token warna siang/malam di `src/app/globals.css` (DESIGN §2).
- [ ] Setup `Young Serif` (400) dan `Plus Jakarta Sans` (400, 600) via `next/font/google`, beserta skala tipografi.
- [ ] Buat `src/lib/time.ts`: waktu WITA (`Asia/Makassar`), tema otomatis, dan status buka.
- [ ] Pasang skrip *inline* di `<head>` untuk menetapkan `data-theme` sebelum render pertama.
- [ ] Buat `ThemeProvider.tsx` (pilihan manual disimpan di `localStorage`) dan `ThemeToggle.tsx` (ikon + teks "Siang"/"Malam").
- [ ] Buat `ThemeCrossfadeImage.tsx` (foto aktif diprioritaskan, pasangannya dimuat belakangan).
- [ ] Buat `src/lib/motion.ts` dan pasang `<MotionConfig reducedMotion="user">` lewat komponen *client*.

**Selesai jika:** muat ulang halaman di kedua tema tanpa kedipan.

## Fase 2: Data & Tipe
- [ ] Buat tipe `MenuCategory`, `MenuItem`, `GalleryItem`, `OpeningHours` di `src/types/index.ts`.
- [ ] Isi `src/data/menu.ts`: 12 item (3 per kategori), dengan deskripsi bahan/rasa, opsi panas/dingin, dan alergen.
- [ ] Isi `src/data/gallery.ts`: 5–6 foto dengan `alt`; foto utama punya `daySrc` dan `nightSrc`.
- [ ] Isi `src/data/info.ts`: alamat, jam buka per hari, Maps, WhatsApp.
- [ ] Simpan foto di `public/images/` (tambahkan `images.remotePatterns` hanya jika memakai URL luar).
- [ ] Tandai semua data contoh yang belum dikonfirmasi pemilik.

**Selesai jika:** tidak ada `any`, dan pasangan foto siang/malam sejajar saat ditumpuk.

## Fase 3: Halaman Utama (tanpa 3D)
- [ ] `Navbar.tsx`: tautan Menu, Suasana, Kunjungi + `ThemeToggle`.
- [ ] `MobileBar.tsx`: Menu, Arah, WhatsApp; hormati `safe-area-inset-bottom`.
- [ ] `Hero.tsx`: foto dengan potongan garis atap, nama, status buka, "Lihat menu", "Petunjuk arah".
- [ ] `MenuSection.tsx`: daftar semua item + navigasi kategori *sticky* (`layoutId`).
- [ ] `MenuModal.tsx`: *bottom sheet* di ponsel; kunci fokus; tutup via tombol, `Esc`, latar, dan *back*.
- [ ] `Ambience.tsx`: satu foto besar + 2–3 keterangan.
- [ ] `Gallery.tsx`: geser horizontal dengan *scroll-snap*.
- [ ] `Visit.tsx`: alamat, jam per hari, Maps, "Reservasi via WhatsApp" dengan pesan terisi.
- [ ] `Footer.tsx`: keterangan bahwa ini konsep *redesign*, bukan situs resmi.

**Selesai jika:** semua kebutuhan pengguna di PRD §2 bisa dilakukan di layar 375px.

## Fase 4: Gerak & 3D
- [ ] Transisi tema: warna + *crossfade* + *scale* `1.03` → `1`, 600ms.
- [ ] `Scene3D.tsx`: cangkir bergerak dari *Hero* dan memudar sebelum daftar menu; `pointer-events: none`.
- [ ] Muat 3D setelah konten utama; sediakan gambar diam sebagai cadangan.
- [ ] Jalur *reduced motion*: gambar diam, tanpa parallax dan *scale* (`useReducedMotion`).

**Selesai jika:** halaman tetap utuh saat 3D dimatikan atau gagal dimuat.

## Fase 5: Verifikasi
- [ ] Uji 375px, 768px, 1440px di kedua tema.
- [ ] Uji keyboard, pembaca layar, kontras, dan target sentuh 44px.
- [ ] Lighthouse mobile: LCP < 2,5 dtk, CLS < 0,1; cek INP < 200 ms lewat interaksi nyata di DevTools.
- [ ] Cek kelancaran *scroll* di ponsel kelas menengah.
- [ ] Uji dengan 5 orang: temukan harga, jam buka, dan lokasi (PRD §3).
- [ ] Periksa daftar Cek Anti-Template (DESIGN §8).
- [ ] `npm run lint` dan `npm run build` tanpa *error*.