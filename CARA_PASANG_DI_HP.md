# 📱 Cara Pasang Aplikasi di HP Android & iOS

## 🚀 CARA TERMUDAH: Pakai GitHub Pages (GRATIS)

### Langkah 1: Buat Akun GitHub (jika belum punya)
1. Buka https://github.com
2. Klik "Sign up" dan buat akun gratis

### Langkah 2: Upload File ke GitHub
1. Buka https://github.com/new
2. Isi nama repository: `gombal-shearly` (atau nama lain)
3. Pilih **Public**
4. Centang "Add a README file"
5. Klik "Create repository"

### Langkah 3: Upload File Aplikasi
1. Di halaman repository yang baru dibuat, klik **"uploading an existing file"**
2. Drag & drop semua file dari folder `kefo`:
   - index.html
   - app.js
   - styles.css
   - manifest.json
   - service-worker.js
   - searly.jpg
   - folder image (jika ada)
3. Scroll ke bawah, ketik pesan: `Upload aplikasi gombal`
4. Klik **"Commit changes"**

### Langkah 4: Aktifkan GitHub Pages
1. Di repository, klik **Settings** (di menu atas)
2. Scroll ke bagian **Pages** (di sidebar kiri)
3. Di bagian **Source**, pilih **"main"** branch
4. Klik **Save**
5. Tunggu 1-2 menit, lalu refresh halaman
6. Akan muncul link: `https://USERNAME.github.io/gombal-shearly/`

### Langkah 5: Buka di HP
1. Buka browser di HP (Chrome untuk Android, Safari untuk iOS)
2. Ketik link: `https://USERNAME.github.io/gombal-shearly/`
3. Aplikasi akan terbuka!

---

## 📲 Cara Install sebagai Aplikasi di HP

### Untuk Android (Chrome):
1. Buka link aplikasi di Chrome
2. Tunggu sampai halaman selesai loading
3. Akan muncul popup "Add to Home screen" → Klik **"Add"**
   - Atau: Klik menu (3 titik) → **"Add to Home screen"**
4. Aplikasi akan muncul di home screen seperti aplikasi biasa!

### Untuk iOS (Safari):
1. Buka link aplikasi di Safari (WAJIB Safari, bukan Chrome)
2. Klik tombol **Share** (kotak dengan panah ke atas)
3. Scroll ke bawah, pilih **"Add to Home Screen"**
4. Klik **"Add"**
5. Aplikasi akan muncul di home screen!

---

## 🌐 ALTERNATIF: Pakai Netlify Drop (LEBIH MUDAH!)

### Langkah 1: Buka Netlify Drop
1. Buka https://app.netlify.com/drop
2. **TIDAK PERLU DAFTAR!** Langsung bisa pakai

### Langkah 2: Upload File
1. Drag & drop semua file dari folder `kefo` ke halaman Netlify Drop
2. Tunggu beberapa detik
3. Akan muncul link: `https://random-name-123.netlify.app`

### Langkah 3: Buka di HP
1. Buka link tersebut di browser HP
2. Install seperti cara di atas!

---

## 💻 Cara Lokal (Tanpa Internet, untuk Testing)

### Di Windows:
1. Buka PowerShell di folder `kefo`
2. Ketik: `python -m http.server 8000`
   - Jika belum ada Python, download dari python.org
3. Buka browser, ketik: `http://localhost:8000`

### Untuk Buka di HP (harus satu WiFi):
1. Cari IP komputer:
   - Buka PowerShell, ketik: `ipconfig`
   - Cari "IPv4 Address" (misalnya: 192.168.1.100)
2. Di HP, pastikan WiFi sama dengan komputer
3. Buka browser HP, ketik: `http://192.168.1.100:8000`

---

## ✅ Checklist Sebelum Deploy

Pastikan file-file ini ada:
- ✅ index.html
- ✅ app.js
- ✅ styles.css
- ✅ manifest.json
- ✅ service-worker.js
- ✅ searly.jpg (foto Shearly)

---

## 🎯 Tips

1. **Link GitHub Pages**: Setelah deploy, link akan seperti: `https://username.github.io/gombal-shearly/`
2. **Kirim ke Shearly**: Copy link dan kirim via WhatsApp/Line
3. **QR Code**: Bisa buat QR code dari link untuk lebih mudah
4. **Update**: Setelah update file, commit lagi di GitHub, tunggu 1-2 menit

---

## ❓ Masalah?

**Aplikasi tidak muncul di home screen?**
- Pastikan buka di Chrome (Android) atau Safari (iOS)
- Pastikan link menggunakan HTTPS (bukan HTTP)

**Foto tidak muncul?**
- Pastikan file `searly.jpg` sudah di-upload
- Cek nama file harus sama persis: `searly.jpg`

**Service Worker error?**
- Pastikan menggunakan HTTPS (GitHub Pages/Netlify sudah HTTPS)
- Clear cache browser dan reload

---

**Selamat! Aplikasi sudah bisa dibuka di HP! 🎉**

