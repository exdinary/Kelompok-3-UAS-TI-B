# nanananaga.ent

## Anggota Kelompok 3

| No | Nama Lengkap | NPM |
|----|--------------|-----|
| 1 | Muhammad Aqila Sakha Ghazy | 2606751623 |
| 2 | Nara Fakhrizal Nugraha | 2606751895 |
| 3 | Naufal Gifari | 2606751945 |
| 4 | Nabila Catralia Putri | 2606810292 |
| 5 | Nadia Elvaretta Arinda Safirani | 2606810304 |

- Kelas: 26B
- Mata Kuliah: Teknologi Informasi & Dasar-dasar Pemrograman
- Dosen: Anna Setiyani, S.T., M.M.S.I.
- Tugas: Ujian Akhir Semester (UAS) Gasal T.A. 2026/2027

---

## Deskripsi Project

### Tema yang Dipilih
Tema 7: Company Profile (Artist Management)

### Gambaran Project
**nanananaga.ent** adalah website company profile untuk sebuah agensi hiburan fiktif (NANANANAGA Entertainment). Website ini memperkenalkan agensi, para artisnya, layanan yang ditawarkan, dan berita terbaru, sekaligus membuka pendaftaran audisi bagi calon artis baru lewat program **2027 Global Audition** ("Who will become the next dragon?").

Halaman yang tersedia (8 halaman yang saling terhubung):

| Halaman | File | Isi |
|---------|------|-----|
| Beranda | `index.html` | Menu utama berupa lima foto menu (About, Artist, Services, Audition, News) yang menuju halaman lain |
| About | `about.html` | Profil perusahaan dan timeline perjalanan agensi 2022-2026 |
| Artist | `artist.html` | Tujuh artis agensi, dengan panel profil untuk tiap artis |
| Services | `services.html` | Enam layanan agensi dalam bentuk folder interaktif |
| News | `news.html` | Sepuluh berita terbaru dalam bentuk carousel 3D |
| Audition | `audition.html` | Informasi 2027 Global Audition |
| Qualification | `kualifikasi.html` | Syarat umum, syarat audisi, dan catatan penting |
| Apply | `apply.html` | Formulir pendaftaran audisi |

### Alasan Memilih Tema
Kelompok kami memilih company profile artist management karena dekat dengan bidang Produksi Media dan memberi ruang untuk berkreasi: dari identitas visual, ilustrasi, sampai fitur interaktif. Selain itu, tema ini mencakup banyak jenis konten (profil agensi, profil artis, layanan, berita, pendaftaran) sehingga cocok untuk mencoba berbagai fitur HTML, CSS, dan JavaScript.

### Masalah yang Ingin Diselesaikan
- Agensi atau artis yang belum punya etalase online sulit dikenali oleh calon klien, brand, dan penggemar.
- Informasi tentang artis, layanan, dan berita tersebar atau tidak terkumpul di satu tempat.
- Pendaftaran audisi sering tidak jelas syaratnya dan tidak terstruktur. Website ini menyediakan syarat yang lengkap dan formulir dengan validasi, supaya data pendaftar lebih rapi dan sesuai ketentuan (misalnya usia 14-24 tahun, foto `.png`, video `.mp4`).

### Cara Pembuatan Project
1. Kelompok menentukan tema, nama agensi, dan daftar halaman yang dibutuhkan.
2. Struktur tiap halaman dibuat dengan HTML, lalu ditata dengan CSS. Setiap halaman utama punya file CSS dan JavaScript sendiri (misalnya `style-artist.css` dan `script-artist.js`), sedangkan `style.css` dan `script.js` dipakai untuk beranda.
3. Interaktivitas ditulis dengan JavaScript murni (vanilla JS). Data artis dan berita disimpan dalam array di dalam kode, lalu ditampilkan ke halaman lewat JavaScript.
4. Kode dikerjakan di Visual Studio Code (dengan fitur Live Share untuk kerja bersama), lalu seluruh source code disimpan di satu GitHub repository.
5. Setiap fitur diuji langsung di browser sebelum digabungkan.

### Fitur
1. **Efek interaktif di beranda**: bintang yang bergerak mengikuti mouse, menu yang miring secara 3D saat di-hover, dan judul yang dipecah per huruf.
2. **CD berputar dan timeline animasi (About)**: CD berputar terus, makin cepat saat di-hover, dan berhenti atau berputar lagi saat diklik. Timeline 2022-2026 muncul satu per satu saat halaman di-scroll.
3. **Galeri artis dan panel profil (Artist)**: tujuh artis ditampilkan di rel horizontal yang bisa digeser dengan scroll mouse. Klik kartu artis untuk membuka panel profil (debut, domisili, Instagram, bio, jumlah kolaborasi). Bisa pindah artis dengan tombol panah keyboard dan menutup panel dengan Esc. Ada juga penanda posisi artis (progress bar).
4. **Folder interaktif dan popup (Services)**: klik folder untuk membukanya dan menampilkan 6 layanan. Klik salah satu layanan untuk membuka popup deskripsi dengan tombol prev/next, lengkap dengan tombol kirim email dan salin alamat email.
5. **Carousel 3D berita (News)**: 10 berita tersusun melingkar dan berputar otomatis. Bisa digeser dengan drag atau scroll, dan klik untuk membuka panel detail dengan tombol prev/next. Header menampilkan jam Jakarta real-time.
6. **Animasi bintang acak (Audition, Qualification, Apply)**: 26 bintang dibuat lewat JavaScript dengan posisi, ukuran, dan kecepatan acak, dan bereaksi saat mouse mendekat.
7. **Validasi formulir pendaftaran (Apply)**: memeriksa nama, negara, gender, email, nomor telepon (8-15 digit), link media sosial, tanggal lahir (usia harus 14-24 tahun), serta format foto (`.png`) dan video (`.mp4`). Pesan error tampil di bawah kolom yang salah, dan data pendaftar disimpan di `localStorage`.

### Tools dan Teknologi
- HTML
- CSS
- JavaScript (vanilla JS), tanpa framework atau library tambahan
- SVG inline untuk ilustrasi (misalnya ikon layanan)
- Google Drive sebagai sumber gambar (dimuat lewat URL)
- Visual Studio Code dan Live Share
- Git, GitHub, dan GitHub Pages

---

## Cara Menjalankan Website

1. Download atau clone repository ini.
2. Buka file `index.html` di browser (klik dua kali, atau klik kanan lalu Open with browser). Butuh koneksi internet karena gambar dimuat dari Google Drive.
3. Gunakan menu di beranda untuk berpindah ke halaman lain.

Link demo: https://exdinary.github.io/Kelompok-3-UAS-TI-B/

---

## Struktur Folder

```
Kelompok-3-UAS-TI-B/
├── README.md
├── index.html
├── about.html
├── artist.html
├── services.html
├── news.html
├── audition.html
├── kualifikasi.html
├── apply.html
├── style.css
├── style-about.css
├── style-artist.css
├── style-services.css
├── style-news.css
├── style-audition.css
├── script.js
├── script-about.js
├── script-artist.js
├── script-services.js
├── script-news.js
└── script-audition.js
```
