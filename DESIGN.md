# DESIGN.md — Kedai Atap Rumah 2 (Bolo-Style Campaign & Scroll Choreography)

## 1. Filosofi Visual
* **Campaign Editorial (Bolo-Style):** Setiap *section* terasa seperti poster kampanye brand modern dengan satu blok warna solid layar penuh (*full-bleed color blocking*), bukan halaman satu warna berisi tumpukan kartu generik.
* **One Persistent Hero Object:** Satu objek visual gelas kopi (`CupStage.tsx`) selalu hadir (*sticky/fixed*) dari *Hero* hingga *Visit/CTA*, berpindah posisi, skala, dan rotasi mengikuti progres *scroll*.
* **Depth Layering:** Tipografi display raksasa diletakkan **di belakang** objek kopi agar menciptakan kedalaman ruang yang dramatis.
* **Minimal Text, High Impact:** Pangkas teks panjang di semua *section*. Maksimal 1 headline pendek, 1 kalimat penjelas, dan 1–2 kartu *inset* kecil (angka/badge/foto).
* **Dual Theme Cohesive (Day / Night):** Mode Siang dan Mode Malam mengubah seluruh palet *color blocking* secara selaras sekaligus melakukan *crossfade* foto kafe (`ThemeCrossfadeImage.tsx`) dari siang ke malam.

## 2. Token Warna — Full-Bleed Color Blocking

Setiap *section* menggunakan token latar dan teksnya sendiri lewat CSS Variables di `src/app/globals.css`.

### Mode Siang (`[data-theme="day"]` — Default)
| Section | Background Variable | Kode Hex | Teks Utama | Aksen / Inset |
| :--- | :--- | :--- | :--- | :--- |
| **Hero** | `--sec-hero-bg` | `#C85A32` (Terakota Hangat) | `#FBF6EE` | `#1C1613` |
| **Ambience** | `--sec-ambience-bg` | `#1F3A2E` (Forest / Matcha Tua) | `#F2ECE1` | `#D8A86E` |
| **Menu** | `--sec-menu-bg` | `#EFE7DA` (Krem Hangat) | `#1B1714` | `#C85A32` |
| **Gallery** | `--sec-gallery-bg` | `#243442` (Slate Biru Tua) | `#F4EFE6` | `#E09F5A` |
| **Visit / CTA** | `--sec-visit-bg` | `#C85A32` (Kembali ke Hero) | `#FBF6EE` | `#1C1613` |

### Mode Malam (`[data-theme="night"]`)
| Section | Background Variable | Kode Hex | Teks Utama | Aksen / Inset |
| :--- | :--- | :--- | :--- | :--- |
| **Hero** | `--sec-hero-bg` | `#18120F` (Espresso Pekat) | `#F4ECE2` | `#E09F5A` |
| **Ambience** | `--sec-ambience-bg` | `#111E18` (Night Pine) | `#EDE5D8` | `#C99A5B` |
| **Menu** | `--sec-menu-bg` | `#211B18` (Dark Roast) | `#F2EAE0` | `#E09F5A` |
| **Gallery** | `--sec-gallery-bg` | `#141B22` (Midnight Slate) | `#EDE6DB` | `#D99B52` |
| **Visit / CTA** | `--sec-visit-bg` | `#18120F` (Kembali ke Hero) | `#F4ECE2` | `#E09F5A` |

### Aturan Kontras & Surface
* **Dilarang** menggunakan hitam murni (`#000000`), putih murni (`#FFFFFF`), atau *drop shadow* hitam pekat.
* Gunakan batas tipis `1px` dengan opasitas rendah (`currentColor` di `12%–18%`) untuk memisahkan baris menu atau tombol *inset*.

## 3. Pairing Tipografi
Load lewat `next/font/google` di `src/app/layout.tsx`:
* **Display / Giant Background Title:** `Playfair Display` (Weights: `600`, `700`; *tight tracking* `-0.04em`, *line-height* `0.9`–`0.95`).
* **Body, Harga & UI:** `Plus Jakarta Sans` (Weights: `400`, `500`, `600`, `700`; wajib `tabular-nums` untuk harga dan jam buka).

### Skala Utama
* **Hero Giant Text (di belakang gelas):** `clamp(4.5rem, 15vw, 13rem)`
* **Section Headline (H2):** `clamp(2.5rem, 6vw, 5rem)`
* **Body / Copy Pendek:** `15px–17px` (maksimal `42ch` agar enak dibaca di sisi samping gelas)
* **Badge / Inset Metric (mis. jam buka, signature):** `uppercase`, `tracking-[0.12em]`, `11px–12px`

## 4. Koreografi Persistent Object (`CupStage.tsx` & `CupDock.tsx`)
Objek gelas kopi berada di layer `fixed` (`pointer-events-none`) dengan `z-index` **di atas** teks raksasa Hero namun **di bawah** tombol interaktif/modal/navbar.

| Section | Posisi Horizontal (Desktop) | Skala | Rotasi / Sudut | Ruang Konten |
| :--- | :--- | :--- | :--- | :--- |
| **Hero** | **Tengah** (`0%`) | `1.0` | `0°` (Tegak di depan teks *"ATAP RUMAH 2"*) | Teks raksasa di belakang, subtitle + CTA di kiri bawah |
| **Ambience** | **Kiri** (`-26%`) | `0.86` | `-8°` (Miring halus ke kanan) | Teks editorial + 1–2 kartu foto *inset* di **kanan** |
| **Menu** | **Kanan** (`+26%`) | `0.82` | `+7°` (Miring halus ke kiri) | Filter kategori + daftar menu tipis di **kiri** |
| **Gallery** | **Kiri** (`-28%`) | `0.78` | `-5°` | Galeri horizontal di **kanan/bawah** |
| **Visit / CTA** | **Tengah** (`0%`) | `0.95` | `0°` | Headline penutup, badge jam buka & tombol Maps/WA |

* **Perilaku Mobile (`< 768px`):** Perkecil skala objek (`0.55–0.65`), kurangi pergeseran horizontal ke tengah-atas atau belakang *section* dengan opasitas sedikit diturunkan agar tidak menutupi teks menu dan tetap nyaman dibaca di layar `375px`.

## 5. Aturan Komponen Anti-Generik
* **Navbar (`Navbar.tsx`):** Transparan penuh di atas Hero tanpa kotak background tebal; berisi logo teks tipis, link navigasi ringkas, dan `ThemeToggle.tsx`. Sembunyi saat scroll turun dan muncul saat scroll naik (tanpa tombol perantara); tetap di DOM dan muncul kembali saat menerima fokus keyboard.
* **Menu (`MenuSection.tsx`):** Gunakan format **baris editorial tipis** (dipisah garis halus bawah `1px`, bukan kotak kartu tebal berjejer). Tampilkan hanya nama menu, 3–4 kata *flavor notes*, dan harga sejajar (`tabular-nums`). Tab filter aktif memakai indikator `layoutId`.
* **Ambience (`Ambience.tsx`):** Maksimal 1–2 foto *inset* dengan `ThemeCrossfadeImage.tsx` (`rounded-2xl`, rasio kontras tinggi) dan teks super singkat.
* **Gallery (`Gallery.tsx`):** Galeri melingkar interaktif `CircularGallery` (React Bits, lisensi MIT + Commons Clause) yang dimuat dinamis `ssr: false` dengan `autoScroll={0}` dan foto mengikuti tema siang/malam. Roda mouse hanya mengonsumsi gestur horizontal agar *scroll* vertikal halaman tetap bebas; di ponsel gestur vertikal diteruskan ke halaman. Fallback berupa galeri *scroll-snap* horizontal dengan keterangan selalu terlihat saat WebGL gagal atau `prefers-reduced-motion` aktif.
* **Visit & Footer:** Headline besar singkat (*"Mampir hari ini."*), badge jam operasional Samarinda, dan tombol CTA Maps/WhatsApp bergaya *pill* tegas.

## 6. Aturan Gerak & Performa
* **Hanya animasikan `transform` (`x`, `y`, `scale`, `rotate`) dan `opacity`** agar stabil di 60 FPS.
* **Easing Standar:** `[0.22, 1, 0.36, 1]` (*smooth editorial ease-out*).
* **Transisi Day ↔ Night:** `0.6s` untuk warna blok & teks; `0.65s` *crossfade* `opacity` + `scale` (`1.03 ↔ 1`) pada `ThemeCrossfadeImage.tsx`.
* **Aksesibilitas:** Wajib patuh pada `<MotionConfig reducedMotion="user">`.
* **Performa 3D (`CupStage.tsx`):** Hentikan `requestAnimationFrame` saat cangkir keluar dari viewport (`IntersectionObserver`) atau tab tersembunyi (`visibilitychange`), lalu lanjutkan saat terlihat kembali. Saat unmount, dispose seluruh geometri, material, texture, environment map, dan renderer.
