# Gombal untuk Pacar — PWA Prototype

Cara menjalankan lokal:
1. Supaya Service Worker & installability bekerja, jalankan server lokal di folder ini.
   - Python: `python -m http.server 8000`
   - Node: `npx serve -l 5000`
2. Buka `http://localhost:8000` (atau port sesuai server) di ponsel/PC.
3. Untuk menguji di ponsel di jaringan yang sama, temukan IP PC (`ipconfig`) dan buka `http://<your-ip>:8000` di ponsel.
5. Tambah ke Home Screen dari menu browser untuk pengalaman 'app-like'.

Testing offline & SW checks:
- Setelah membuka aplikasi sekali, cek console di DevTools untuk pesan "SW registered" yang menandakan Service Worker aktif.
- Untuk uji offline: setelah load lengkap, matikan jaringan (atau pakai Offline mode di DevTools) lalu reload laman; file yang dicache harus tetap tersedia.
- Jika install prompt tidak muncul, gunakan menu browser -> "Add to Home Screen" (beberapa browser tidak otomatis menampilkan prompt).

Fitur:
- Karakter Lottie animasi
- Tombol "Kirim Gombal" (random)
- Text-to-Speech (TTS)
- Share API / copy to clipboard fallback
- Simpan favorit (localStorage)
- Edit nama pacar (disimpan secara lokal)
- Tombol utama: **Klik Ini** — setiap kali ditekan akan muncul gombalan acak beserta berbagai animasi lucu, reaksi karakter, dan emoji kecil yang menggemaskan.
  - Animasi karakter utama akan berganti-ganti (acak) setiap kali Anda menekan tombol sehingga tampilannya selalu segar dan lucu.
- Pilih tema (pink / purple / dark)
- PWA manifest & service worker

Installasi & distribusi:
- Untuk **Android (Chrome)**: buka situs lalu pilih menu -> "Add to Home screen" atau tekan tombol "Pasang" yang muncul.
- Untuk **iOS (Safari)**: buka situs di Safari -> tekan ikon Bagikan -> pilih "Tambah ke Layar Utama" (browser lain tidak selalu mendukung).
- Untuk membuat aplikasi native di Play Store/App Store (opsional): gunakan PWABuilder, Capacitor, atau Bubblewrap untuk bungkus PWA menjadi APK/IPA; untuk Play Store Anda bisa menggunakan Trusted Web Activity (TWA).
- Untuk memudahkan akses: Anda bisa mengirim link atau QR code ke Shearly agar dia dapat membukanya langsung.

Deploy ke GitHub Pages (cepat):

1. Buat repositori baru di GitHub (mis. `gombal-sheartly`).
2. Jika belum ada, inisialisasi git di folder proyek dan buat commit:

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial: Gombal PWA"
   ```

3. Tambahkan remote dan push (ganti `USERNAME/REPO`):

   ```bash
   git remote add origin git@github.com:USERNAME/REPO.git
   git push -u origin main
   ```

   Jika Anda menggunakan HTTPS remote, ganti URL sesuai format `https://github.com/USERNAME/REPO.git`.

4. Workflow `/.github/workflows/deploy.yml` akan otomatis menjalankan GitHub Actions dan menerbitkan situs ke GitHub Pages setelah push ke `main`.

5. Setelah Action selesai, situs akan tersedia di: `https://USERNAME.github.io/REPO/` (atau di domain khusus jika Anda menambahkannya).

Catatan: jika Anda ingin saya bantu langsung menyiapkan repo dan melakukan push, beri tahu saya (saya butuh URL repo atau akses `gh` CLI).

Catatan:
- Ganti file Lottie di `app.js` jika ingin karakter lain.
- Untuk publish, host di HTTPS (GitHub Pages, Netlify, Vercel).