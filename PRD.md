# PRD.md — Kedai Atap Rumah 2 (Etalase & Menu Digital)

## 1. Informasi Proyek
* **Nama:** Kedai Atap Rumah 2
* **Tipe:** Portofolio web, konsep *redesign* (bukan situs resmi; cantumkan di footer)
* **Lokasi:** Samarinda, Kalimantan Timur
* **Bahasa antarmuka:** Indonesia
* **Konsep:** Satu kedai, dua suasana. Pengunjung bisa melihat tempat yang sama saat siang dan malam, lalu cepat menemukan menu, jam buka, dan jalan ke sana.

## 2. Pengguna & Kebutuhan
*Asumsi awal, perlu divalidasi.* Mayoritas pengunjung membuka situs dari ponsel.

| Pengguna | Ingin tahu | Harus bisa |
| :--- | :--- | :--- |
| Calon pengunjung | Buka atau tidak, di mana | Melihat status buka dan membuka Maps dari layar pertama |
| Pemilih menu | Menu dan harga | Membaca nama + harga tanpa membuka modal |
| Perencana kumpul | Suasana, kapasitas, fasilitas | Melihat foto asli dan mengirim pesan WhatsApp |

Tujuan portofolio (transisi tema, gerak *scroll*, 3D) tidak boleh menghambat tiga kebutuhan di atas.

## 3. Metrik Keberhasilan
**Kegunaan** (uji dengan 5 orang, di ponsel):
* Minimal 4 dari 5 menemukan harga satu menu dalam 15 detik.
* Minimal 4 dari 5 menemukan jam buka dan lokasi dalam 15 detik.

**Teknis** (Lighthouse mobile dan perangkat kelas menengah):
* LCP < 2,5 dtk, INP < 200 ms, CLS < 0,1.
* Gerak *scroll* mulus, target 60 FPS.
* Tanpa kedipan tema saat halaman dimuat maupun saat diganti.
* Responsif 375px–1440px+, kontras teks WCAG 2.2 AA.

## 4. Struktur Halaman
Urutan mengikuti kebutuhan pengunjung:

1. **Hero:** foto kedai, nama, status buka, tombol "Lihat menu" dan "Petunjuk arah".
2. **Menu:** 12 item dalam 4 kategori.
3. **Suasana:** foto besar dan keterangan tempat.
4. **Galeri:** foto yang digeser sendiri oleh pengunjung.
5. **Kunjungi:** alamat, jam buka per hari, Maps, WhatsApp.

## 5. Ruang Lingkup V1

### Termasuk
* **Navigasi:** tautan ke Menu, Suasana, Kunjungi. Navbar tersembunyi saat scroll turun dan muncul saat scroll naik; tetap dapat difokuskan dengan keyboard. Di ponsel ada bar bawah tetap: Menu, Arah, WhatsApp.
* **Tema Siang/Malam:**
  * Kunjungan pertama mengikuti waktu Samarinda (WITA): malam pukul 18.00–05.59.
  * Pilihan manual disimpan dan selalu menang atas waktu otomatis.
  * Mengubah palet dan foto *Hero* serta *Suasana*.
* **Status buka:** dihitung dari jam operasional dalam WITA, ditulis lengkap ("Buka, tutup pukul 23.00").
* **Menu:** pindah cepat antar-kategori (*Coffee, Non-Coffee, Heavy Meals, Snacks*) dengan indikator aktif `layoutId`. Semua item tetap ada di halaman.
* **Detail menu:** modal hanya berisi info tambahan (deskripsi, pilihan panas/dingin, alergen). Bisa ditutup dengan tombol, `Esc`, ketuk latar, dan tombol *back*.
* **Objek 3D:** satu cangkir, hanya di transisi *Hero* → *Menu*, berhenti sebelum daftar menu agar tidak menutupi teks.
* **Galeri:** galeri melingkar interaktif (React Bits `CircularGallery`, dimuat dinamis `ssr: false`, `autoScroll={0}`) dengan foto mengikuti tema siang/malam. Roda mouse hanya menangani gestur horizontal sehingga *scroll* vertikal tidak dibajak; di ponsel geser vertikal tetap berjalan. Jika WebGL gagal atau `prefers-reduced-motion` aktif, tampilkan galeri *scroll-snap* horizontal biasa dengan keterangan yang selalu terlihat.
* **Reservasi:** tautan WhatsApp dengan pesan terisi ("Halo, saya mau reservasi untuk … orang pada …") dan tautan Google Maps.

### Tidak Termasuk
* Keranjang, *checkout*, pembayaran.
* CMS atau dasbor admin (data statis di file lokal).
* Login, registrasi, blog.
* *Marquee* berjalan otomatis dan efek *tilt* kartu.

## 6. Aksesibilitas
* Semua fungsi bisa dipakai dengan keyboard; fokus terlihat jelas.
* Target sentuh minimal 44×44px.
* Modal mengunci fokus dan mengembalikannya ke pemicu saat ditutup.
* `prefers-reduced-motion`: objek 3D diganti gambar diam, parallax mati, ganti tema tanpa *scale*.
* Setiap foto punya `alt`; status dan tema tidak hanya dibedakan lewat warna.

## 7. Kebutuhan Konten
* Foto asli kedai. Pasangan siang/malam difoto dari posisi tripod yang sama; tanpa ini *crossfade* akan terlihat berbayang.
* Hindari foto stok dan foto buatan AI.
* Nama menu, harga, jam buka, alamat, dan nomor WhatsApp harus dari pemilik. Data contoh diberi label jelas.
* Jangan menulis klaim yang belum terverifikasi (misalnya "rooftop" atau "biji kopi lokal").

### Data contoh yang perlu diganti
* **Nomor WhatsApp:** `6281200000000` di `src/data/info.ts` (dipakai pada tautan reservasi dan footer).
* **Link Maps:** `https://maps.google.com/?q=Samarinda+Ulu+Kalimantan+Timur` beserta koordinat contoh `(-0.4785, 117.1365)` di `src/data/info.ts`.
* **Alamat:** `Jl. Kedondong Dalam No. 18, Samarinda Ulu (Data contoh)` di `src/data/info.ts`.
* **Foto:** seluruh URL foto contoh Unsplash di `src/data/info.ts` (Hero dan Ambience), `src/data/gallery.ts` (galeri), dan `src/data/menu.ts` (menu).
* **Jadwal buka:** `08:00` sampai `23:00` untuk Senin sampai Minggu di `src/data/info.ts` juga masih data contoh.

## 8. Tech Stack
* Next.js (App Router, TypeScript), Tailwind CSS
* Framer Motion (`useScroll`, `useTransform`, `layoutId`, `AnimatePresence`, `useReducedMotion`)
* 3D: *image sequence* di Canvas (disarankan) atau React Three Fiber *low-poly*, dimuat setelah konten utama; animasi `requestAnimationFrame` dijeda saat objek di luar layar/tab tersembunyi dan seluruh resource GPU di-dispose saat unmount
* Lucide React, `next/image` (WebP/AVIF)
* React Bits `CircularGallery` (salinan dengan lisensi MIT + Commons Clause, di `src/components/ui/CircularGallery/`)