# Handoff Proyek: Landing Page Agian (untuk dilanjutkan di tempat lain)

Terakhir diperbarui: 23 Desember 2026. Dokumen ini merangkum kondisi proyek supaya bisa dilanjutkan oleh orang atau asisten AI lain tanpa mengulang dari awal.

## 1. Ringkasan proyek
Prototype website landing page sederhana untuk didemokan ke klien. Satu owner dengan tiga brand:
- **Agian Studio**: studio foto.
- **Agian Production**: fotografi pernikahan.
- **Alecca Wedding Organizer**: wedding organizer dan dekorasi.

Stack: **HTML, CSS, JavaScript murni** (tanpa library dan tanpa build). Kemungkinan pindah ke tech stack lain di masa depan, jadi logika dibuat terpisah per bagian dan mudah dipindah.

Referensi gaya: https://codecuy.my.id/ (yang bisa dibaca hanya teksnya, jadi gayanya ditafsirkan: latar putih, judul tebal besar di tengah, tombol hitam berbentuk pil, deretan gambar bersudut membulat). Pemilik proyek sudah menyatakan **suka dengan desain saat ini**.

## 2. Isi layanan
**Photo Studio (Agian Studio):** Couple, Group, Graduation, Family, Maternity, Kids, Photo ID, Ulang Tahun, Pet & Owner, Lebaran Package.
**Wedding:** Prewedding, Engagement, Honeymoon, Photobooth your event (dipasang ke Agian Production); Wedding Organizer, Wedding Decoration (dipasang ke Alecca WO). Pembagian ini asumsi saya, bisa diubah di kolom pertama `PACKAGES`.
Harga semua **contoh**, ditampilkan sebagai "Mulai dari".

## 3. Struktur file
```
agian-landing/
├── index.html      susunan halaman dan teks
├── style.css       warna, font, animasi, responsive
├── script.js       data, logika, animasi
├── PANDUAN.md      panduan mengedit untuk pemilik (Bahasa Indonesia)
├── docs/           dokumen desain, rencana kerja, handoff ini
└── assets/
    ├── img/<slug>/1..4.<ext>   foto per paket (16 folder)
    ├── img/hero/1..4           foto bagian atas
    ├── img/galeri/1..12        foto galeri berjalan
    ├── img/video/1..N          gambar sampul kartu video
    └── video/                  file .mp4
```

## 4. Bagian halaman (id section)
`#beranda` hero, `#brand` tiga kartu brand, `#paket` tab brand + grid paket + jendela detail, `#galeri` dua baris foto berjalan (marquee), `#video` grid kartu video, `#angka` "Tentang kami" + angka statistik, `#kontak` footer (CTA, dua peta Google Maps, ikon kontak).
Header: menu desktop; di lebar ≤900px berubah jadi tombol garis tiga (hamburger) dengan panel menu.

## 5. Cara kerja `script.js` (nama penting)
**Konfigurasi di bagian atas:** `WA_NUMBER`, `IMG_DIR`, `CONTACT` (telepon, email, tiktok, daftar instagram), `LOCATIONS` (dua lokasi + query Google Maps), `VIDEOS`, `BRANDS` (kalimat per tab), `PACKAGES`, `VARIANTS`.
`PACKAGES` per baris: `[brand, slug, nama, harga, deskripsi, [isi Basic], idFotoUnsplash]`.
**Lainnya:** `EXTRAS` (isi tambahan Plus dan Premium per brand), `VNOTE`, `EXTS = ['jpg','jpeg','png','webp']`.

**Fungsi utama:**
- `loadImg(img, slug, u, bases, onMiss)`: mencoba file lokal (tiap ekstensi, tiap folder dasar), lalu foto demo, lalu menyembunyikan gambar. Foto paket: `assets/img/<slug>/<n>.<ext>`.
- `roll(el, value, suffix)`: angka berputar (rolling numbers) untuk statistik dan harga.
- `setBrand(brand)` + `render(brand)`: ganti tab, kartu lama keluar (exit animation), kartu baru muncul berurutan (stagger). Warna aksen berubah halus lewat `@property --accent`.
- `openDetail(p, card)`, `closeDetail()`, `showPhoto(k)`, `setVariant(k)`: jendela detail paket dengan transisi shared element (View Transitions API, nama transisi `pkg`), 4 foto + thumbnail (panah, keyboard, geser), pilihan Basic/Plus/Premium yang mengubah harga (pengali 1, 1.6, 2.4, dibulatkan ribuan) dan daftar isi (Plus = Basic + tambahan Plus; Premium = Plus + tambahan Premium).
- `openVideo(v, card)`, `closeVideo()`: jendela video dengan transisi shared element (nama `vid`). `src` berupa tautan Reels Instagram (iframe `https://www.instagram.com/reel/<kode>/embed`) atau file video (`<video controls autoplay>`, bersuara setelah klik). `src` kosong menampilkan pesan "Video belum diisi".
- `toggleMenu(open)`: menu hamburger.
- Footer dirender dari `LOCATIONS` dan `CONTACT` (ikon SVG inline: Instagram, TikTok, email, telepon).

**Animasi yang dipakai:** Shared Element, Morph (warna brand), Stagger, Layout Animation (indikator tab), Spring (kurva `linear()` dengan cadangan cubic-bezier), Rolling Numbers, Exit Animation. Semua dimatikan bila pengguna memilih "kurangi gerakan" di perangkat.

## 6. Keputusan penting dan alasannya
- Foto per paket punya folder sendiri supaya tiap paket punya gambar sendiri.
- Sampul kartu video: gambar milik pemilik (di `assets/img/video/`, cadangan `assets/video/`) diutamakan; kalau tidak ada dan `src` mp4, dipakai frame pertama video; kalau tidak ada keduanya, foto demo.
- Cover Reels Instagram **tidak bisa otomatis** dari website statis (butuh akun pengembang Meta, token, dan review aplikasi; satu sumber menyebut kolom thumbnail dihapus dari oEmbed sejak November 2025). Solusinya gambar sampul manual.
- Kode **tidak bisa disembunyikan** dari inspect element/view source (sifat semua website). Perubahan lewat inspect element hanya terjadi di layar orang itu dan hilang saat refresh. Yang perlu dijaga adalah akun hosting (kata sandi kuat, verifikasi dua langkah). Opsional di akhir: minify/obfuscate.
- Fitur booking ditunda; ajakan bertanya lewat tombol WhatsApp (`wa.me/<WA_NUMBER>?text=...`) di tiap paket dan footer.
- Foto demo: Unsplash untuk foto utama, picsum.photos (acak, per paket berbeda) untuk foto ke-2 sampai ke-4.

## 7. Status pengujian (jujur)
- Logika JavaScript diuji dengan simulasi browser (jsdom): render kartu, urutan ekstensi foto, varian paket, ikon kontak, video mp4/Reels/kosong, tutup video, pencarian sampul. 27 pengecekan lulus.
- **Belum diuji di browser sungguhan:** tampilan visual, transisi shared element, marquee, responsive tablet/laptop, peta, pemutaran video, embed Reels.
- ID foto demo Unsplash belum diperiksa satu per satu; kalau gagal, kotak tampil sebagai blok warna.

## 8. Masalah terbuka
1. Pemilik melaporkan **cover video belum muncul** walau gambar sudah ditaruh sesuai panduan. Sudah dilakukan: pencarian sampul diperluas ke `assets/img/video/` dan `assets/video/`. Penyebab yang paling mungkin dan perlu dicek:
   - Letak folder atau nama tidak sama dengan nilai `poster` di `VIDEOS` (`poster: 'video/1'` berarti `assets/img/video/1.<ext>`).
   - Windows menyembunyikan ekstensi, sehingga file jadi `1.jpg.jpg`.
   - Cache browser (tekan `Ctrl + Shift + R`).
   - Cara memastikan: buka langsung `http://<alamat>/assets/img/video/1.jpg`; kalau tidak terbuka, letak/nama salah.
2. Embed Reels perlu dicoba dengan Reels publik asli; belum ada tautan asli di `VIDEOS` (hanya video contoh mp4 dan tiga entri kosong).
3. Semua data masih contoh: nomor WhatsApp, alamat dua lokasi, handle Instagram/TikTok, email, harga, statistik, isi paket.

## 9. Ide lanjutan (belum dikerjakan, tunggu feedback klien)
Form booking (tampilan atau kirim ke WhatsApp), galeri portofolio yang bisa diklik besar, isi Plus/Premium khusus per paket, pindah ke framework (Next.js/Astro) dengan komponen terpisah, minify/obfuscate untuk rilis, hosting (Netlify/Cloudflare Pages), cover Reels otomatis lewat server kecil dengan token Meta.

## 10. Cara menjalankan
Bukan klik dua kali bila ingin diakses perangkat lain: pakai ekstensi **Live Server** di VS Code atau `python -m http.server 8000 --bind 0.0.0.0`, lalu buka `http://<IP-laptop>:<port>` dari perangkat lain di jaringan yang sama (izinkan firewall untuk jaringan Private).

## 11. Teks siap tempel untuk asisten AI lain
> Saya melanjutkan proyek landing page statis (HTML/CSS/JS murni) untuk Agian Studio, Agian Production, dan Alecca Wedding Organizer. Baca `docs/HANDOFF.md`, `PANDUAN.md`, lalu `index.html`, `style.css`, `script.js`. Jaga gaya desain saat ini (putih bersih, tombol hitam pil, animasi spring/shared element) karena pemilik sudah menyukainya. Jangan menambah library kecuali diminta. Selalu jelaskan perubahan dalam Bahasa Indonesia, dan jujur tentang apa yang belum diuji di browser sungguhan. Tugas saya sekarang: ____
