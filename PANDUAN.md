# Panduan Mengedit Website Agian

Website ini terdiri dari 3 file dan 1 folder foto. Tidak perlu instalasi apa pun.

```
agian-landing/
├── index.html      ← teks dan susunan halaman
├── style.css       ← warna, font, ukuran, animasi
├── script.js       ← data paket, harga, kontak, lokasi, logika
├── PANDUAN.md      ← file ini
└── assets/
    ├── img/        ← TEMPAT FOTO (satu folder per paket, lihat bagian 1)
    └── video/      ← file video .mp4 (lihat bagian 2g)
```

**Cara membuka:** klik dua kali `index.html`. Setelah mengedit file apa pun, simpan lalu refresh browser (tekan `Ctrl + Shift + R` supaya tampilan lama tidak tersangkut).

**Cara mengedit:** pakai editor teks seperti VS Code atau Notepad++. Hindari Word. Saat mengedit, jangan hapus tanda kutip `'`, koma `,`, atau kurung `[ ]`, karena itu bagian dari kodenya.

---

## 1. Memasukkan foto

Setiap paket punya **folder foto sendiri** di dalam `assets/img/`, jadi foto Maternity, Photo ID, dan lainnya tidak tercampur. Semua folder sudah dibuat, tinggal diisi. Format boleh `.jpg`, `.jpeg`, `.png`, atau `.webp` (ekstensi huruf kecil). Di panduan ini ditulis `.jpg`, tapi boleh diganti, misalnya `1.png`. File `.jpg` paling cepat dimuat karena dicoba lebih dulu.

```
assets/img/
├── hero/            ← 4 foto bagian atas halaman
├── galeri/          ← 12 foto galeri yang berjalan
├── couple/          ← 4 foto paket Couple
├── maternity/       ← 4 foto paket Maternity
├── photo-id/        ← 4 foto paket Photo ID
└── ... (satu folder per paket)
```

Di dalam tiap folder, beri nama file **`1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`**.
- `1.jpg` = foto di kartu paket dan foto utama saat paket diklik.
- `2.jpg` sampai `4.jpg` = foto lain yang muncul sebagai thumbnail di jendela detail.

Kalau suatu file belum ada, website memakai foto demo, jadi Anda bisa mengisi sedikit demi sedikit. Foto demo untuk tiap paket sudah dibuat berbeda satu sama lain, tapi tidak selalu sesuai tema paketnya. Itu hanya sementara.

**Ukuran saran:** lebar sekitar 1200 px, ukuran file di bawah 400 KB per foto supaya website cepat. Perbandingan portrait 4:5 paling pas, foto lain tetap dipotong otomatis dengan rapi.

### Foto bagian atas dan galeri
| Bagian | Folder | Nama file |
|---|---|---|
| Foto atas (hero) | `assets/img/hero/` | `1.jpg` sampai `4.jpg` |
| Galeri berjalan | `assets/img/galeri/` | `1.jpg` sampai `12.jpg` (1-6 baris atas, 7-12 baris bawah) |

### Foto tiap paket
| Paket | Folder | Nama file |
|---|---|---|
| Couple | `assets/img/couple/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Group | `assets/img/group/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Graduation | `assets/img/graduation/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Family | `assets/img/family/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Maternity | `assets/img/maternity/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Kids | `assets/img/kids/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Photo ID | `assets/img/photo-id/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Ulang Tahun | `assets/img/ulang-tahun/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Pet & Owner | `assets/img/pet-owner/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Lebaran Package | `assets/img/lebaran/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Prewedding | `assets/img/prewedding/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Engagement | `assets/img/engagement/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Honeymoon | `assets/img/honeymoon/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Photobooth your event | `assets/img/photobooth/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Wedding Organizer | `assets/img/wedding-organizer/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| Wedding Decoration | `assets/img/wedding-decoration/` | `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |

Total: 4 + 12 + 64 = 80 foto. Mulailah dari `1.jpg` tiap paket (16 foto) dan foto hero, sisanya menyusul.

**Menambah paket baru:** buat folder baru di `assets/img/` dengan nama yang sama dengan slug paket di `PACKAGES` (lihat bagian 2d), lalu isi `1.jpg` sampai `4.jpg`.

**Kalau foto tidak muncul:** cek nama folder dan file persis sama (huruf kecil semua, tanpa spasi), ekstensinya huruf kecil (`.jpg`, `.jpeg`, `.png`, atau `.webp`, bukan `.JPG`), dan foto ada di folder paket yang benar.

---

## 2. Mengedit data di `script.js`

Semua pengaturan ada di bagian atas `script.js`. Cari nama-nama di bawah ini dengan `Ctrl + F`.

### a. Nomor WhatsApp: `WA_NUMBER`
```js
const WA_NUMBER = '6281234567890';
```
Format `62` + nomor tanpa angka 0 di depan. Contoh nomor 0812-3456-7890 menjadi `6281234567890`. Nomor ini dipakai semua tombol WhatsApp dan ikon telepon.

### b. Kontak dan sosial media: `CONTACT`
```js
const CONTACT = {
  phoneDisplay: '+62 812-3456-7890',   // tulisan yang muncul saat ikon telepon disorot
  email: 'halo@agianstudio.com',
  tiktok: 'agianstudio',               // tanpa tanda @
  instagram: [
    ['Agian Studio', 'agianstudio'],   // [nama brand, username tanpa @]
    ['Agian Production', 'agianproduction'],
    ['Alecca Wedding Organizer', 'aleccawo']
  ]
};
```
- Tiap baris `instagram` menjadi satu ikon Instagram. Kalau hanya punya satu akun, hapus dua baris lainnya.
- Di footer kontak tampil sebagai ikon saja. Tulisan muncul saat ikon disorot kursor.

### c. Lokasi dan peta: `LOCATIONS`
```js
const LOCATIONS = [
  { name: 'Lokasi 1', address: 'Jl. Contoh No. 12, Kota Bengkulu',
    hours: 'Setiap hari, 09.00 - 18.00', query: 'Pantai Panjang, Bengkulu' },
  { name: 'Lokasi 2', ... }
];
```
- `name`, `address`, `hours` = tulisan yang tampil di footer.
- `query` = kata yang dicari di Google Maps. Isi dengan nama tempat yang ada di Google Maps atau alamat lengkap. Peta dan tombol "Buka di Google Maps" otomatis mengikuti.
- Untuk menambah lokasi, salin satu blok `{ ... }` beserta komanya.
- Peta tampil hanya jika ada koneksi internet.

### d. Daftar paket dan harga: `PACKAGES`
Satu baris = satu paket:
```js
['studio','couple','Couple',350000,'Sesi berdua dengan arahan pose yang santai.',
 ['30 menit sesi','10 foto edit','Semua file asli'],'1529634806980-85c3dd6d34ac'],
```
Urutannya:
1. Brand: `'studio'`, `'production'`, atau `'alecca'`. Menentukan paket muncul di tab mana.
2. Slug = nama folder foto paket di `assets/img/`. Kalau diganti, nama foldernya harus ikut diganti.
3. Nama paket yang tampil.
4. Harga "Mulai dari" (angka saja, tanpa titik). Ini harga Basic.
5. Deskripsi singkat.
6. Daftar isi paket Basic (dalam `[ ]`, dipisah koma).
7. ID foto demo Unsplash. Boleh dibiarkan, tidak dipakai kalau foto asli sudah ada.

- **Menambah paket:** salin satu baris, ubah isinya, pastikan ada koma di ujung baris.
- **Menghapus paket:** hapus satu baris penuh.
- **Memindah paket ke brand lain:** ubah kata pertama.

### e. Pilihan Basic / Plus / Premium: `VARIANTS`, `EXTRAS`, `VNOTE`
```js
const VARIANTS = [['Basic',1],['Plus',1.6],['Premium',2.4]];
```
Angka kedua = pengali harga. Plus 1.6 berarti 1,6 kali harga Basic (dibulatkan ke ribuan). Ubah sesuai kebutuhan.

`EXTRAS` berisi item tambahan per brand:
- Plus = isi Basic + item di daftar kedua.
- Premium = isi Plus + item di daftar ketiga.
- Daftar pertama (`[]`) dibiarkan kosong.

`VNOTE` adalah kalimat singkat di bawah tombol varian.

Catatan: item tambahan berlaku sama untuk semua paket dalam satu brand. Kalau satu paket butuh isi khusus, hubungi pembuat website untuk menambah pengaturannya.

### f. Kalimat di bawah tab brand: `BRANDS`
Kalimat satu baris di bawah tab Agian Studio / Production / Alecca ada di `BRANDS` (`tag`).

### g. Video: `VIDEOS`
Section "Video" membaca daftar `VIDEOS` di `script.js`. Satu baris = satu kartu video:
```js
{ title: 'Highlight Pernikahan', brand: 'Agian Production',
  src: 'https://www.instagram.com/reel/KODEREEL/',   // atau 'assets/video/pernikahan.mp4'
  poster: 'video/1', u: '1519741497674-611481863552' },
```
- `title` dan `brand`: tulisan di kartu.
- `src`: tautan Reels Instagram **atau** file video. Boleh dicampur. Kosongkan (`''`) kalau belum ada, maka muncul pesan "Video belum diisi".
- `poster`: gambar sampul kartu, ditaruh di `assets/img/video/` dengan nama `1`, `2`, `3`, dst. (sesuai nilai `poster`; ekstensi jpg/png/webp). `u` adalah foto demo sementara, boleh dibiarkan.
- **Cover otomatis:** kalau `src` berupa file `.mp4`, kartu otomatis memakai frame pertama video sebagai cover, jadi `poster` tidak wajib. Untuk **Reels Instagram**, cover tidak bisa diambil otomatis (Instagram membatasinya untuk website biasa), jadi siapkan gambar sampulnya sendiri: screenshot atau gambar cover Reels, dipotong rasio 4:5, lalu simpan sebagai `assets/img/video/N.jpg`.

**Reels Instagram**
- Salin tautan Reels (Share > Copy link) dan tempel di `src`.
- Akun Instagram harus publik. Kalau Reels tidak mau tampil, cek apakah postingannya publik dan tidak dibatasi.
- Pengunjung menekan play di dalam jendela. Tampilan pemutarnya diatur Instagram.
- Perlu koneksi internet.

**File video sendiri**
- Taruh di `assets/video/`, lalu tulis path-nya: `src: 'assets/video/pernikahan.mp4'`.
- Format `.mp4` (H.264) paling aman. Saran: resolusi 720p, durasi di bawah 1 menit, ukuran di bawah 20 MB supaya cepat dibuka.
- Video langsung diputar dengan suara setelah kartu diklik.

**Menambah atau menghapus video:** salin atau hapus satu blok `{ ... }` (jangan lupa koma). Contoh video di `VIDEOS` nomor 1 hanyalah video contoh, ganti dengan video Anda.

---

## 3. Mengedit teks di `index.html`

Cari teksnya dengan `Ctrl + F`, lalu ganti isinya saja (jangan hapus tanda `< >`).

| Bagian | Cari |
|---|---|
| Judul section video | `Lihat hasilnya bergerak` |
| Judul besar di atas | `Foto yang bikin momen Anda terasa lagi.` |
| Kalimat di bawah judul | `Dari sesi keluarga sampai hari pernikahan` |
| Tiga kartu brand | `<section id="brand"` |
| Tulisan "Tentang kami" | `<section id="angka"` |
| Angka statistik | `data-n="1200"` (angkanya) dan teks di sebelahnya |
| Judul ajakan di footer | `Masih ragu memilih?` |
| Item menu | `<nav class="nav">` (desktop) dan `<div class="menu"` (mobile) |
| Judul tab browser | `<title>` |

**Pesan WhatsApp otomatis.** Tombol WhatsApp memakai atribut `data-wa="..."`. Isi di dalam tanda kutip adalah pesan yang sudah terketik saat WhatsApp terbuka. Ubah sesukanya.

**Angka statistik.** Tiap statistik punya `data-n="1200"` (angka yang berputar) dan `data-suffix="+"` (tanda di belakang angka, boleh dikosongkan).

---

## 4. Mengganti tampilan di `style.css`

### Warna tiap brand
Di bagian atas:
```css
body[data-brand=studio]{--accent:#5E8574}
body[data-brand=production]{--accent:#4A6785}
body[data-brand=alecca]{--accent:#B0687D}
```
Ganti kode warna (`#...`). Garis warna di atas kartu brand diatur terpisah di `index.html`, di `style="--c:#5E8574"`.

### Warna dasar dan font
Di blok `:root{ ... }` paling atas:
- `--ink` = warna teks dan tombol hitam.
- `--soft` = warna abu muda untuk latar footer dan kartu.
- `--sans` = nama font. Kalau diganti, ubah juga link Google Fonts di `<head>` pada `index.html`.

### Kecepatan galeri berjalan
Cari `animation:marq 55s` di `style.css`. Angka `55s` adalah durasi satu putaran. Makin kecil makin cepat.

---

## 5. Menaruh website di internet (untuk dibagikan ke klien)

Folder `agian-landing` bisa langsung diunggah ke layanan hosting statis gratis, misalnya:
- Netlify (tarik folder ke netlify.com/drop)
- Cloudflare Pages
- GitHub Pages

Setelah diunggah, Anda mendapat link yang bisa dikirim ke klien. Setiap kali ada perubahan, unggah ulang folder-nya.

---

## 6. Masalah yang sering terjadi

| Masalah | Penyebab dan solusi |
|---|---|
| Website kosong atau paket tidak muncul | Ada tanda kutip atau koma yang terhapus di `script.js`. Buka Console browser (tekan F12) untuk melihat nomor baris yang bermasalah. |
| Foto asli tidak muncul | Cek nama file, ekstensi `.jpg`, dan lokasinya di `assets/img/`. |
| Perubahan tidak terlihat | Simpan file lalu tekan `Ctrl + Shift + R`. |
| Peta tidak muncul | Cek koneksi internet dan isian `query` di `LOCATIONS`. |
| Tombol WhatsApp salah nomor | Cek `WA_NUMBER`, harus diawali `62`. |
| Font berbeda dari desain | Font dimuat dari internet. Tanpa koneksi, website memakai font bawaan perangkat. |

---

## 7. Soal keamanan: inspect element

Kode website (HTML, CSS, JavaScript) memang selalu bisa dilihat siapa pun di browser mereka. Itu sifat semua website dan tidak bisa ditutup.

Yang perlu diketahui: kalau seseorang mengubah sesuatu lewat inspect element, perubahan itu **hanya terjadi di layar orang itu sendiri**, dan hilang saat halaman di-refresh. Website asli dan tampilan yang dilihat orang lain tidak ikut berubah.

Yang benar-benar perlu dijaga adalah akses ke file asli:
- Pakai kata sandi kuat dan aktifkan verifikasi dua langkah di akun hosting (Netlify, GitHub, dsb.).
- Jangan membagikan folder website ke sembarang orang.
- Simpan cadangan folder website di tempat terpisah.