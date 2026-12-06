nanananaga.ent

Anggota Kelompok 3

| No | Nama Lengkap | NPM |
|----|--------------|-----|
| 1 | Muhammad Aqila Sakha Ghazy | 2606751623 |
| 2 | Nara Fakhrizal Nugraha | 2606751895 |
| 3 | Naufal Gifari | 2606751945 |
| 4 | Nabila Catralia Putri | 2606810292 |
| 5 | Nadia Elvaretta Arinda Safirani | 2606810304 |

Kelas: 26B
Mata Kuliah: Teknologi Informasi & Dasar-dasar Pemrograman
Dosen: Anna Setiyani, S.T., M.M.S.I.
Tugas: Ujian Akhir Semester (UAS) Gasal T.A. 2026/2027

---

## Deskripsi Project

### Tema yang Dipilih
Tema 7: Company Profile (Artist Management)

### Gambaran Project
**nanananaga.ent** adalah website company profile untuk sebuah agensi hiburan fiktif (artist management) dengan tagline *"an agency for the next dragon, still warming up"*. Website ini memperkenalkan agensi, artis-artisnya, layanan yang ditawarkan, dan kabar terbaru, sekaligus membuka pendaftaran audisi bagi calon artis baru lewat program **2027 Global Audition**.

Halaman yang tersedia:

| Halaman | File | Isi |
|---------|------|-----|
| Beranda | `index.html` | Menu utama berupa ikon ilustrasi (CD, kaset, kaleng, koran, TV, telepon) yang menuju halaman lain |
| About | `about.html` | Profil perusahaan dan perjalanan agensi, ditampilkan dengan tab |
| Artists | `artists.html` | Daftar artis dengan filter peran dan popup profil |
| Services | `services.html` | Layanan agensi dalam bentuk folder yang bisa dibuka |
| News | `news.html` | Berita dan proyek terbaru dalam bentuk carousel |
| Audition | `audition.html` | Informasi 2027 Global Audition |
| Qualification | `kualifikasi.html` | Syarat umum dan syarat audisi |
| Apply | `apply.html` | Formulir pendaftaran audisi |

### Alasan Memilih Tema
Kelompok kami memilih company profile artist management karena dekat dengan bidang Produksi Media dan memberi ruang untuk berkreasi: dari identitas visual, ilustrasi, sampai fitur interaktif. Selain itu, tema ini mencakup banyak jenis konten (profil artis, layanan, berita, pendaftaran) sehingga cocok untuk mencoba berbagai fitur HTML, CSS, dan JavaScript.

### Masalah yang Ingin Diselesaikan
- Agensi atau artis yang belum punya etalase online sulit dikenali oleh calon klien, brand, dan penggemar.
- Informasi tentang artis, layanan, dan berita tersebar atau tidak terkumpul di satu tempat.
- Pendaftaran audisi sering tidak jelas syaratnya dan tidak terstruktur. Website ini menyediakan syarat yang lengkap dan formulir dengan validasi, supaya data pendaftar lebih rapi dan sesuai ketentuan (misalnya usia 14-24 tahun, foto `.png`, video `.mp4`).

### Cara Pembuatan Project
1. Kelompok menentukan tema, nama agensi, dan daftar halaman yang dibutuhkan.
2. Struktur halaman dibuat dengan HTML, lalu ditata dengan satu file CSS (`style.css`) dengan identitas warna ungu, hijau neon, hitam, dan putih.
3. Interaktivitas ditulis dengan JavaScript murni (vanilla JS) di `script.js`, dengan data artis dan berita disimpan dalam array di dalam kode.
4. Kode dikerjakan di Visual Studio Code (dengan fitur Live Share untuk kerja bersama), lalu seluruh source code disimpan di satu GitHub repository.
5. Setiap fitur diuji langsung di browser sebelum digabungkan.

### Fitur
1. **Tabs (About)**: klik bubble untuk berpindah panel informasi.
2. **Filter dan modal/popup (Artists)**: artis dapat difilter berdasarkan peran (Vocal, Rap, Dance, Acting), dan klik kartu artis akan memunculkan popup berisi profil singkatnya.
3. **Folder interaktif (Services)**: klik folder untuk menampilkan 6 layanan agensi, lalu klik salah satu layanan untuk membaca deskripsinya.
4. **Carousel berita (News)**: berita bisa digeser dengan tombol prev/next, titik navigasi, atau daftar berita terbaru, dan berputar terus tanpa berhenti.
5. **Animasi bintang acak**: bintang berwarna dibuat lewat JavaScript dengan posisi, ukuran, dan kecepatan yang acak.
6. **Validasi formulir pendaftaran (Apply)**: memeriksa nama, negara, gender, email, nomor telepon (8-15 digit), link media sosial, tanggal lahir (usia harus 14-24 tahun), serta format file foto (`.png`) dan video (`.mp4`). Pesan error tampil di bawah kolom yang salah, dan data pendaftar disimpan di `localStorage`.
7. **Validasi formulir kontak (Contact)**: memeriksa nama, email, dan panjang pesan (minimal 10 karakter), dengan pesan disimpan di `localStorage`.
8. **Animasi CSS**: CD berputar, reel kaset berputar, telepon bergetar, teks pada TV berganti-ganti, dan bintang berkedip. Tampilan juga responsif untuk layar kecil.

### Tools dan Teknologi
- HTML
- CSS
- JavaScript (vanilla JS), tanpa framework atau library tambahan
- SVG inline untuk ikon ilustrasi
- Visual Studio Code dan Live Share
- Git dan GitHub

---

## Cara Menjalankan Website

1. Download atau clone repository ini.
2. Buka file `index.html` di browser (klik dua kali, atau klik kanan lalu Open with browser).
3. Gunakan menu ikon di beranda untuk berpindah ke halaman lain.

Link demo: (https://exdinary.github.io/Kelompok-3-UAS-TI-B/)

---

