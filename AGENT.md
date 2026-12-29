# AGENT.md — Aturan Arsitektur & Konvensi Kode

Instruksi wajib bagi AI coding agent untuk proyek **Kedai Atap Rumah 2**.

## 0. Dokumen Acuan
* `PRD.md`: apa yang dibangun dan untuk siapa.
* `DESIGN.md`: tampilan, gerak, dan gaya tulisan.
* `TASKS.md`: urutan pengerjaan.
* Jika kode lama bertentangan dengan dokumen ini, dokumen yang berlaku.

## 1. Tech Stack Terkunci
* Next.js (App Router, `src/`) + TypeScript (strict, tanpa `any`)
* Tailwind CSS (token warna via CSS Variables di `globals.css`)
* Framer Motion (`framer-motion`)
* Three.js (`three`, `@react-three/fiber`, `@react-three/drei`) untuk `Scene3D`
* Lucide React (`lucide-react`)
* Font: `Young Serif` & `Plus Jakarta Sans` via `next/font/google`
* Jangan menambah dependensi lain tanpa persetujuan.

## 2. Struktur Folder
```text
src/
├── app/            # globals.css, layout.tsx, page.tsx
├── components/
│   ├── providers/  # ThemeProvider.tsx, MotionProvider.tsx
│   ├── layout/     # Navbar.tsx, MobileBar.tsx, Footer.tsx
│   ├── sections/   # Hero.tsx, MenuSection.tsx, Ambience.tsx, Gallery.tsx, Visit.tsx
│   └── ui/         # Scene3D.tsx, ThemeCrossfadeImage.tsx, ThemeToggle.tsx, MenuModal.tsx
├── data/           # menu.ts, gallery.ts, info.ts
├── lib/            # motion.ts, time.ts
└── types/          # index.ts
```
Urutan di `page.tsx`: Hero, MenuSection, Ambience, Gallery, Visit.

## 3. Konvensi Kode
* Server Component secara default; `"use client"` hanya untuk bagian interaktif.
* Warna selalu dari token CSS, tanpa hex langsung di komponen.
* Konten (menu, jam, alamat) dari `src/data/`, tidak ditulis di komponen.
* Durasi dan easing dari `src/lib/motion.ts`; perhitungan waktu WITA dari `src/lib/time.ts`.

## 4. Larangan
* *Tilt* kartu, *marquee*, bento grid, *fade-up* per *section*, *scroll-jacking*.
* Data, harga, testimoni, atau klaim karangan tanpa label contoh.

## 5. Cara Kerja
* Kerjakan per fase, lalu berhenti dan laporkan hasilnya sebelum lanjut.
* Jalankan `npm run lint` dan `npm run build` di akhir tiap fase.