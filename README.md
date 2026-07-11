# Portofolio Kebudayaan Melayu Riau

Website portofolio statis (HTML, CSS, JavaScript murni — tanpa framework, tanpa backend,
tanpa database) bertema **Kebudayaan Melayu Riau**, siap di-deploy ke **Vercel**.

## 📁 Struktur Proyek

```
project/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── logo-riau.png      ← lambang Provinsi Riau (latar transparan)
├── vercel.json
└── README.md
```

## 🚀 Cara Deploy ke GitHub + Vercel

### 1. Unggah ke GitHub
```bash
git init
git add .
git commit -m "Portofolio Kebudayaan Melayu Riau"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

### 2. Deploy di Vercel
1. Buka [vercel.com](https://vercel.com) dan login (bisa dengan akun GitHub).
2. Klik **Add New → Project**.
3. Pilih repository GitHub yang baru saja diunggah.
4. Pada pengaturan build, biarkan **Framework Preset = Other** dan **Build Command / Output
   Directory dikosongkan** — proyek ini adalah situs statis murni sehingga tidak perlu proses build.
5. Klik **Deploy**. Setelah selesai, situs dapat diakses melalui domain `*.vercel.app` yang diberikan.

Alternatif tercepat: seret (drag & drop) folder `project` langsung ke dashboard Vercel
("Deploy" → pilih folder), tanpa perlu GitHub.

## 🎨 Tema & Desain

- **Palet warna:** Hijau Melayu `#0B7A3B`, Kuning Emas `#FFD700`, Putih, Hitam.
- **Tipografi:** Playfair Display (judul) & Poppins (isi), dimuat via Google Fonts.
- **Ikon:** Font Awesome 6 (CDN).
- **Motif visual:** siluet layar perahu dari lambang Provinsi Riau digunakan berulang
  sebagai elemen dekoratif (hero, loading screen) untuk memperkuat identitas visual.

## 🖼️ Sumber Gambar

Logo/lambang Provinsi Riau pada header & hero diambil dari file yang dilampirkan pengguna
(`assets/images/logo-riau.png`, telah diproses agar latar belakang transparan).

Seluruh foto lain (kartu Budaya & Galeri) dimuat langsung dari **Wikimedia Commons**
menggunakan endpoint resmi `Special:FilePath` (selalu mengarah ke file asli, berlisensi bebas
pakai/CC), sehingga tidak ada gambar *placeholder*. Daftar sumber:

| Item | Nama File Wikimedia Commons | Tautan Halaman Sumber |
|---|---|---|
| Istana Siak | `Istana Siak.jpg` | https://commons.wikimedia.org/wiki/File:Istana_Siak.jpg |
| Rumah Adat Melayu | `Rumah Melayu Bangkinang.JPG` | https://commons.wikimedia.org/wiki/File:Rumah_Melayu_Bangkinang.JPG |
| Tari Zapin | `Zapin.jpg` | https://commons.wikimedia.org/wiki/File:Zapin.jpg |
| Tari Persembahan | `Tari Persembahan Melayu, Riau.jpg` | https://commons.wikimedia.org/wiki/File:Tari_Persembahan_Melayu,_Riau.jpg |
| Baju Kurung | `Baju kurung Melayu.JPG` | https://commons.wikimedia.org/wiki/File:Baju_kurung_Melayu.JPG |
| Baju Teluk Belanga | `Baju melayu teluk belanga.jpg` | https://commons.wikimedia.org/wiki/File:Baju_melayu_teluk_belanga.jpg |
| Bolu Kemojo | `Bolu Kemojo.jpg` | https://commons.wikimedia.org/wiki/File:Bolu_Kemojo.jpg |
| Asam Pedas | `ASAM PEDAS IKAN PARI SEDAP.jpg` | https://commons.wikimedia.org/wiki/File:ASAM_PEDAS_IKAN_PARI_SEDAP.jpg |
| Gulai / Olahan Ikan Patin | `Tempoyak Ikan Patin 1.JPG` | https://commons.wikimedia.org/wiki/File:Tempoyak_Ikan_Patin_1.JPG |
| Gambus | `Gambus Kutai.jpg` | https://commons.wikimedia.org/wiki/File:Gambus_Kutai.jpg |
| Keris Melayu | `Keris Melayu.jpg` | https://commons.wikimedia.org/wiki/File:Keris_Melayu.jpg |
| Festival Pacu Jalur | `Pacu Jalur 3.jpg` | https://commons.wikimedia.org/wiki/File:Pacu_Jalur_3.jpg |
| Motif Songket/Kain Tenun | `Kain batik motif sekar jagad.jpg` | https://commons.wikimedia.org/wiki/File:Kain_batik_motif_sekar_jagad.jpg |

> **Catatan jujur:** Beberapa dish/alat spesifik (Mie Sagu, Kompang) tidak memiliki foto
> berlisensi bebas yang secara spesifik cocok di Wikimedia Commons pada saat pembuatan situs
> ini, sehingga kartu untuk kedua item tersebut menggunakan **ilustrasi ikon** bergaya
> konsisten dengan desain situs, bukan foto asli. Silakan ganti dengan foto pribadi/berlisensi
> Anda sendiri di `js/script.js` (cari properti `illustration`) apabila diperlukan. Foto
> "Gulai Ikan Patin" dan "Asam Pedas" juga merupakan foto olahan ikan patin/ikan Melayu
> yang representatif (bukan foto persis hidangan dengan nama identik), sebagaimana dicatat
> pada kolom deskripsi masing-masing.

Karena gambar dimuat langsung dari Wikimedia Commons (bukan disalin ke folder proyek),
pastikan domain `commons.wikimedia.org` dapat diakses oleh pengunjung situs (tidak diblokir
firewall/browser). Jika ingin sepenuhnya *self-hosted*, unduh gambar dari tautan pada tabel di
atas dan letakkan di `assets/images/`, lalu ubah path pada `js/script.js`.

## ✅ Kompatibilitas Vercel

- 100% HTML/CSS/JS murni — tanpa Node.js, tanpa build step, tanpa backend/database.
- Seluruh path aset bersifat relatif.
- `vercel.json` sudah disertakan untuk konfigurasi cache header static file.
- Tidak ada dependensi npm; CDN yang digunakan (Google Fonts & Font Awesome) diakses langsung
  dari browser pengunjung.

## ✨ Fitur

- Sticky navbar yang berubah warna saat discroll + menu hamburger responsif.
- Hero dengan efek *typing*, *fade in*, dan gambar mengambang (*floating*).
- Filter kategori pada bagian Budaya (Makanan, Pakaian, Rumah Adat, Tarian, Alat Musik, Senjata).
- Galeri grid dengan *lightbox* (zoom, next, previous, dukungan tombol panah keyboard & Esc).
- Scroll reveal animation pada hampir seluruh elemen konten.
- Loading screen bertema perahu layar.
- Validasi form kontak sisi klien (nama, email, pesan) tanpa backend.
- Tombol *back to top*.
