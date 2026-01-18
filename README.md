<div align="center">

  # 🌐 WebinAja
  ### *Professional Digital Agency Landing Page*

  [![Node.js Version](https://img.shields.io/badge/Node.js-v18+-green?style=for-the-badge&logo=nodedotjs)](https://nodejs.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
  [![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)](https://www.mysql.com)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  <p align="center">
    Solusi digital modern untuk agensi, dibangun dengan arsitektur MVC yang rapi dan performa tinggi.
    <br />
    <a href="#-fitur-utama"><strong>Explore Fitur »</strong></a>
    <br />
    <br />
    <a href="http://localhost:3000">View Demo</a>
    ·
    <a href="https://github.com/username/WebinAja/issues">Report Bug</a>
  </p>
</div>

---

## 📖 Tentang Project
**WebinAja** adalah landing page satu halaman (*one-page*) yang dirancang untuk jasa pembuatan website. Fokus utama project ini adalah memberikan pengalaman pengguna yang mulus dengan **Smooth Scrolling**, **Dark Mode**, dan integrasi **WhatsApp** yang instan.

> [!IMPORTANT]
> Project ini menggunakan **Tailwind CSS v4**. Pastikan Anda menjalankan compiler CSS sebelum menjalankan aplikasi.

---

## 📦 Fitur Utama
- 🎨 **Modern UI**: Desain futuristik dengan Tailwind CSS v4.
- 🌓 **Mode Gelap**: Toggle tema manual dan otomatis sesuai sistem.
- 📱 **Fully Responsive**: Tampilan sempurna di HP, Tablet, dan PC.
- ⚡ **Infinite Scroll**: Portfolio dinamis yang bergerak tanpa henti.
- 📩 **Contact Logic**: Form tersimpan ke MySQL & redirect otomatis ke WhatsApp.
- 🏗️ **Struktur MVC**: Kode yang terorganisir di folder `controllers`, `routes`, dan `views`.

---

## 🛠️ Tech Stack
| Bagian | Teknologi |
| --- | --- |
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **View Engine** | EJS |
| **Database** | MySQL |
| **Styling** | Tailwind CSS v4 |

---

## 🚀 Cara Menjalankan Project

### 1. Clone & Install
```bash
git clone [https://github.com/username/WebinAja.git](https://github.com/username/WebinAja.git)
cd WebinAja
npm install
```
### 2. Konfigurasi Environment (.env)
```bash
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=webinaja_db
WA_NUMBER=628... # Nomor WA Admin
```
### 3. Persiapan Database (MySQL)
Nyalakan MySQL (XAMPP/Laragon) dan buat database beserta tabelnya :
```bash
CREATE DATABASE webinaja_db;
USE webinaja_db;

CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
### 4. 4️⃣ Build Tailwind CSS v4
Lakukan kompilasi CSS agar class-class Tailwind aktif :
```bash
npm run dev:css
```
### 5. Jalankan App
```bash
# Menggunakan nodemon (Development)
npm run dev

# Menggunakan node biasa
node app.js
```
📁 Struktur Folder (MVC)
```bash
WebinAja/
├── config/             # Pengaturan aplikasi & variabel global
├── controllers/        # Logika bisnis (Handle form & database)
├── database/           # Konfigurasi koneksi MySQL
├── public/             # Asset statis publik
│   ├── css/            # Hasil build Tailwind CSS
│   └── media/          # Gambar, icon, dan video iklan
├── routes/             # Pengaturan alur URL (Routing)
├── src/                # File mentah CSS (Tailwind Input)
├── views/              # Template tampilan (EJS)
│   └── partials/       # Komponen reusable (Navbar, Footer)
├── .env                # Data rahasia (Database, Port, WA)
├── app.js              # Entry point utama aplikasi
└── tailwind.config.js  # Konfigurasi Tailwind CSS
```
📄 License
Didistribusikan di bawah Lisensi MIT. Lihat file LICENSE untuk informasi lebih lanjut.

<div align="center"> <p>Dibuat dengan ❤️ oleh <strong>Gansputra</strong></p> </div>
