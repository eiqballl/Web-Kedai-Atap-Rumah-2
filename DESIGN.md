# DESIGN.md — Kedai Atap Rumah 2

## 1. Arah Visual
**Di bawah atap, dari siang sampai lampu menyala.** Rujukannya benda yang dekat dengan nama kedai dan kotanya: atap seng bercat merah, langit mendung Samarinda, biru senja, dan lampu kuning teras.

* **Siang:** terang, sejuk, foto jadi pusat perhatian.
* **Malam:** biru senja dengan cahaya lampu hangat.
* **Satu elemen khas:** tepi bawah foto *Hero* dipotong mengikuti kemiringan atap pelana yang landai. Garis ini hanya muncul di *Hero* (dan sebagai logo kecil), tidak diulang di tiap *section*.

Keberanian visual ada di foto, garis atap, dan pergantian siang/malam. Sisanya tenang.

## 2. Token Warna

| Peran | Variabel | Siang (default) | Malam |
| :--- | :--- | :--- | :--- |
| Latar halaman | `--bg-base` | `#EDF1F0` | `#152534` |
| Permukaan (modal, bar) | `--bg-surface` | `#FFFFFF` | `#1E3245` |
| Teks utama | `--text-primary` | `#17262E` | `#EDF2F4` |
| Teks sekunder | `--text-secondary` | `#47575F` | `#AFC0CB` |
| Aksen (CTA, tab aktif) | `--accent` | `#9E3B28` | `#F2B84B` |
| Teks di atas aksen | `--on-accent` | `#FFFFFF` | `#152534` |
| Batas kontrol | `--border-control` | `#6F7F85` | `#6E879A` |
| Garis hias | `--border-subtle` | `#D3DCDC` | `#2C4357` |

Kontras teks dan aksen terhadap latar minimal 5,9:1; batas kontrol minimal 3:1. `--border-subtle` hanya untuk hiasan.

## 3. Tipografi (`next/font/google`)
* **Judul:** `Young Serif` 400. Berbadan tebal dan hangat, seperti huruf papan nama. Tanpa *italic* atau *bold* buatan.
* **Isi & UI:** `Plus Jakarta Sans` 400, 600. Harga memakai `tabular-nums`.

| Gaya | Mobile / Desktop | Line-height |
| :--- | :--- | :--- |
| Display | 40 / 72px | 1.05 |
| H2 | 30 / 44px | 1.15 |
| Nama menu | 18 / 20px | 1.35 |
| Isi | 16 / 17px | 1.6 |
| Keterangan | 14px | 1.5 |

Panjang baris maksimal 65 karakter. Teks rata kiri. Huruf kalimat biasa, bukan kapital semua.

## 4. Tata Letak

```text
HERO                          MENU (desktop)
┌──────────────────────┐      ┌─────────┬──────────────────────┐
│ logo      nav  Siang │      │ Coffee  │ Nama ......... Harga │
│      FOTO KEDAI      │      │ Non-Cof │ deskripsi singkat    │
│  ___/‾‾‾‾‾‾‾‾‾\___   │      │ Heavy   │ Nama ......... Harga │
│ Kedai Atap Rumah 2   │      │ Snacks  │ deskripsi singkat    │
│ Buka, tutup 23.00    │      └─────────┴──────────────────────┘
│ [Lihat menu] [Arah]  │      Mobile: kategori jadi bar sticky di atas
└──────────────────────┘
```

* **Container:** `max-w-6xl mx-auto px-5 md:px-10`.
* **Jarak antar-section:** `py-16 md:py-24`. Konten berikutnya harus sedikit terlihat di layar pertama.
* **Menu:** daftar, bukan kisi kartu. Foto kecil hanya jika setiap item dalam kategori itu punya foto asli.
* **Suasana:** satu foto besar dengan 2–3 keterangan di sampingnya, bukan bento penuh kotak kecil.
* **Radius menurut fungsi:** foto `4px`, modal `16px`, tombol `999px`.
* **Kedalaman:** tanpa bayangan pada konten; bayangan hanya untuk modal dan bar tetap.

## 5. Gerak
Gerak dipakai untuk menunjukkan perubahan, bukan menghias.

| Momen | Perilaku | Durasi |
| :--- | :--- | :--- |
| Pembuka Hero | Foto zoom `1.06` → `1`, judul muncul per baris, disusul tombol | ≤ 1,2 detik |
| Hero *scroll* | Parallax halus pada foto *Hero* | mengikuti *scroll* |
| Objek 3D (*Hero* → *Menu*) | Cangkir prosedural *low-poly* bertengger di puncak garis atap dan melayang pelan; di desktop mengikuti kursor maks `±8°`; saat *scroll* ke menu berputar ~`180°`, mengecil, lalu memudar sebelum daftar menu | mengikuti *scroll* |
| Indikator kategori | Bergeser (`layoutId`) mengikuti posisi *scroll* | 250ms |
| Item menu (*hover* / fokus) | Foto item membesar `1.05` | 150ms |
| Modal | Muncul dari bawah dengan *spring* halus dan animasi saat ditutup | *spring* |
| Suasana | Foto besar terbuka mengikuti bentuk garis atap, sekali saja | 600ms |
| Ganti tema | Warna menyebar melingkar dari tombol Siang/Malam (View Transitions API, fallback *crossfade*); foto *crossfade* + *scale* `1.03` → `1` | 600ms |

* **Easing:** `[0.22, 1, 0.36, 1]`.
* Animasi utama hanya memakai `transform` dan `opacity` (kecuali efek pembuka foto *Suasana* dan pergantian tema).
* Tidak ada *marquee*, *scroll-jacking*, atau *fade-up* berulang di setiap *section*.
* `<MotionConfig reducedMotion="user">` tetap dipakai, tetapi tidak mematikan nilai dari `useScroll`. Cangkir 3D diam (gambar cadangan), tanpa parallax, zoom, atau efek melingkar saat `prefers-reduced-motion` aktif (dicek dengan `useReducedMotion()`, dan transisi CSS dengan `@media (prefers-reduced-motion)`).

## 6. Perilaku UX
* **Tanpa kedipan tema:** pasang `data-theme` lewat skrip *inline* di `<head>` sebelum render pertama.
* **Foto dua lapis:** hanya foto tema aktif yang diprioritaskan; pasangannya dimuat setelah halaman siap.
* **Toggle tema:** ikon dan teks "Siang" / "Malam", dengan status terpilih yang terbaca pembaca layar.
* **Teks di atas foto:** utamakan diletakkan di bawah foto. Jika harus menimpa, pakai lapisan gelap dan uji di kedua foto.
* **Bar bawah ponsel:** tidak menutupi konten; hormati `safe-area-inset-bottom`.
* **Gagal muat:** foto punya warna pengganti; jika 3D gagal, halaman tetap utuh tanpanya.

## 7. Gaya Tulisan
* Sapaan santai dan jelas, pakai "kamu".
* Tombol menyebut hasilnya: "Lihat menu", "Petunjuk arah", "Reservasi via WhatsApp".
* Deskripsi menu menyebut bahan dan rasa, bukan pujian kosong.
* Hindari frasa seperti "Rasakan pengalaman tak terlupakan" atau "Lebih dari sekadar kopi".

## 8. Cek Anti-Template
Sebelum rilis, pastikan tidak ada:
* Label kecil kapital di atas setiap judul.
* Satu kata di judul yang diberi warna atau *italic* sendiri.
* Kartu seragam dengan radius dan bayangan sama.
* Gradien hiasan, *glassmorphism*, emoji sebagai ikon.
* Angka statistik atau testimoni karangan.