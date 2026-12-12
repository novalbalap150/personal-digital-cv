# Personal Digital CV - Noval Rizki Bahtiar

> **Modern Futuristic Technology Portfolio**  
> Proyek Portofolio Digital & Curriculum Vitae Interaktif untuk Mahasiswa D4 Teknik Telekomunikasi.

![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-00f2fe?style=flat-square)
![Status](https://img.shields.io/badge/Status-Ready%20for%20Deployment-success?style=flat-square)
![License](https://img.shields.io/badge/License-Academic-blue?style=flat-square)

---

## 📌 Ringkasan Proyek

Website ini dibangun untuk memenuhi tugas perkuliahan **Manajemen Jaringan Telekomunikasi**, dengan mengadopsi konsep **"Modern Futuristic Technology Portfolio"**. 

Website dirancang dengan estetika bertema teknologi gelap (*dark futuristic*), mengombinasikan warna latar *navy* gelap dan hitam pekat dengan aksen visual *electric blue* dan *cyan*. Dilengkapi efek *glassmorphism* elegan, tata letak grid teknologi, dan interaktivitas tingkat tinggi yang mencerminkan profil seorang calon insinyur telekomunikasi dan pengembang IoT.

---

## 🎨 Konsep Desain & Estetika Visual

* **Warna Utama (Dark Mode):** Deep Void Navy (`#050813`), Dark Slate (`#0a1122`), dan Surface Navy (`#0e172c`).
* **Aksen Futuristik:** Electric Blue (`#3b82f6` / `#2563eb`) dan Neon Cyan (`#00f2fe` / `#38bdf8`).
* **Tipografi:** 
  * *Body & Headings:* **Plus Jakarta Sans** (Google Fonts) – bersih, modern, dan mudah dibaca.
  * *Code & HUD Badges:* **JetBrains Mono** (Google Fonts) – memberikan sentuhan teknologi presisi.
* **Komponen Visual:**
  * *Glassmorphism Panel* dengan efek `backdrop-filter: blur(14px)`.
  * *Background Grid* halus dan *ambient glowing orbs*.
  * Elemen HUD telemetry, badge indikator status, dan garis koneksi teknologi.

---

## ⚡ Fitur Interaktif & Fungsionalitas

1. **Dark & Light Mode Switcher:**
   * Pilihan tema disimpan pada `localStorage` browser.
   * Transisi warna halus dengan CSS variables.
2. **Navigasi Sticky & Mobile Hamburger Menu:**
   * Navbar tetap di atas dengan efek blur (*frosted glass*).
   * Menu hamburger interaktif untuk perangkat mobile dan tablet (aksesibel via tombol ARIA dan keyboard `Escape`).
3. **Smooth Scrolling & Active Section Spy:**
   * Perpindahan antar bagian halaman terasa halus (*smooth scroll*).
   * Tautan navigasi aktif secara otomatis menyesuaikan bagian layar yang sedang dibaca (*IntersectionObserver*).
4. **Typing Animation (Hero Section):**
   * Animasi pengetikan dinamis yang memperkenalkan fokus keahlian tanpa mengganggu keterbacaan.
5. **Filter Kategori Proyek:**
   * Menyaring kartu proyek secara instan berdasarkan kategori: `Semua Proyek`, `Internet of Things`, `Networking`, dan `Telecommunications`.
6. **Modal Detail Proyek Interaktif:**
   * Setiap proyek dilengkapi tombol **View Details** yang membuka jendela pop-up informatif berisi ringkasan, metodologi pengerjaan, dan tumpukan teknologi (*tech stack*).
7. **Modal Preview Sertifikat:**
   * Pratinjau sertifikat kompetensi berbasis grafik vektor SVG.
8. **Opsi Unduh & Cetak CV:**
   * Dialog unduh CV yang menyediakan opsi cetak langsung/simpan PDF ramah cetak (*print-friendly stylesheet*), serta opsi unduh berkas teks CV terstruktur.
9. **Validasi Formulir Kontak Client-Side & Aksi Mailto:**
   * Validasi masukan nama, email (pola regex), subjek, dan panjang pesan secara *real-time*.
   * Mengirimkan pesan menggunakan protokol `mailto:` tanpa memerlukan dependensi backend atau API berbayar.
10. **Tombol Back to Top:**
    * Tombol mengambang (*floating*) yang muncul otomatis saat menggulir ke bawah, membawa pengguna kembali ke puncak halaman dengan satu klik.

---

## 📂 Struktur File & Folder

```text
├── index.html                   # Berkas utama struktur semantik HTML5
├── style.css                    # Berkas stylesheet CSS3 (variabel tema, responsive, glassmorphism)
├── script.js                    # Logika interaktif Vanilla JavaScript (ES6+)
├── assets/                      # Folder aset gambar & grafis
│   ├── avatar-placeholder.svg   # Grafis vektor foto profil berbingkai teknologi HUD
│   └── certificate-placeholder.svg # Grafis vektor representasi sertifikat terverifikasi
├── AGENTS.md                    # Panduan agen OpenCode untuk pemeliharaan repo
└── README.md                    # Dokumentasi lengkap proyek
```

---

## 🚀 Cara Menjalankan Secara Lokal

Website ini merupakan aplikasi web statis murni sehingga **tidak memerlukan langkah kompilasi atau instalasi dependensi (tanpa npm / node_modules)**.

### Opsi 1: Menggunakan Python (Tersedia secara bawaan di sebagian besar sistem)
Buka terminal / PowerShell pada folder proyek, lalu jalankan:
```bash
python -m http.server 8000
```
Buka browser dan akses: `http://localhost:8000`

### Opsi 2: Menggunakan Node / npx serve
```bash
npx serve .
```

### Opsi 3: Menggunakan Ekstensi VS Code
Jika menggunakan VS Code, pasang ekstensi **Live Server**, klik kanan pada file `index.html` dan pilih **"Open with Live Server"**.

---

## 🌐 Panduan Publikasi / Deployment

### 1. Publikasi ke GitHub Pages
1. Inisialisasi git dan buat repositori di GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit personal digital cv"
   git branch -M main
   git remote add origin https://github.com/USERNAME/digital-cv.git
   git push -u origin main
   ```
2. Buka repositori di GitHub > **Settings** > **Pages**.
3. Pada bagian **Build and deployment** > **Source**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Website akan aktif dalam hitungan detik di URL `https://USERNAME.github.io/digital-cv/`.

### 2. Publikasi ke Vercel
1. Buat akun di [Vercel](https://vercel.com) dan hubungkan dengan akun GitHub Anda.
2. Klik **Add New Project** > pilih repositori GitHub Anda.
3. Karena proyek ini adalah *pure static*, Vercel akan otomatis mendeteksi konfigurasi tanpa perlu build command.
4. Klik **Deploy**. Website langsung daring dengan domain gratis `.vercel.app` dan sertifikat SSL otomatis.

---

## ✏️ Panduan Penyesuaian Data (Customization)

Semua data pada website menggunakan format **placeholder terstruktur** yang mudah dicari dan diganti menggunakan teks editor:

| Bagian | Lokasi di `index.html` | Keterangan yang Dapat Disesuaikan |
|---|---|---|
| **Foto Profil** | `<img src="assets/avatar-placeholder.svg">` | Ganti dengan file foto formal Anda (format JPG/PNG/WebP) di folder `assets/`. |
| **Pendidikan** | Bagian `#education` | Ganti `[Nama Perguruan Tinggi]`, `[Tahun Masuk - Sekarang]`, dan catatan capaian akademik. |
| **Pengalaman** | Bagian `#experience` | Ganti nama organisasi mahasiswa, kepanitiaan, atau tempat magang/asisten praktikum. |
| **Sertifikasi** | Bagian `#certificates` | Ganti nama sertifikat, lembaga penerbit resmi, dan ID kredensial. |
| **Kontak & Sosmed** | Bagian `#contact` & Footer | Ganti tautan GitHub, profil LinkedIn, dan alamat email kampus/pribadi resmi Anda. |

---

## 👨‍💻 Pengembang

* **Nama:** Noval Rizki Bahtiar
* **Program Studi:** D4 - Teknik Telekomunikasi
* **Spesialisasi:** Sistem Telekomunikasi, Jaringan Komputer, & Internet of Things (IoT)
