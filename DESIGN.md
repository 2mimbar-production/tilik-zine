# Design system Tilik Zine

**Rasa:** playful neo-brutalism dengan hiasan Memphis. Ceria, tegas, seperti stiker: garis tepi tinta, warna rata, bayangan padat miring, pola titik, dan foto halftone.

Sistem ini berlaku untuk beranda dan bingkai ruang baca.

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink` | #14181F | teks, garis, bayangan, tombol utama, kaki laman |
| `--kertas` | #FFF2F6 | latar halaman |
| `--putih` | #FFFFFF | badan kartu, tombol kedua |
| `--kuning` | #FFC116 | pembuka (stabilo judul, lingkaran foto), zine terbaru, latar potret Bin Waris, petikan zine terbaru, favicon |
| `--jingga` | #FF6433 | label, rak, bayangan tombol utama, petikan, buku di ilustrasi |
| `--toska` | #06C9B0 | rak, petikan, sapuan kuas, tanda kutip, bentuk hiasan |
| `--biru` | #1C48E8 | kartu penulis (teks putih), rak, fokus keyboard |

- **Rak di daftar** bergilir otomatis: jingga, toska, biru. Kuning tidak ikut, supaya tetap berarti "zine terbaru".
- **Teks di atas jingga, kuning, toska:** selalu `--ink`. Putih hanya di atas biru dan ink.

## Huruf

- **Montserrat** 800 judul, 700 tombol, label, dan menu, 500 isi, kalimat pasangan, dan keterangan. Minimal 14px.
- Fraunces hanya untuk sampul Pagi yang Baru.

## Bentuk

- **Garis:** 2,5px `--ink`. **Sudut:** kartu 16px, tombol 11px.
- **Bayangan:** padat, ke kanan bawah, tanpa blur. Sorotan 8px, kartu 6px, tombol utama 4px berwarna jingga. Hanya untuk zine, tombol utama, dan kartu penulis. Saat ditekan, benda bergeser ke arah bayangannya.
- **Tombol:** `.btn` ink untuk "Baca zine", `.btn.p` putih tanpa bayangan untuk pilihan kedua dan kembali. Di ponsel, pilihan kedua di daftar menjadi tautan bergaris bawah. Area ketuk minimal 44px.
- **Sampul** (`.cv`) tampil sebagai buku: miring 3 sampai 4 derajat, dengan tebal halaman dari bayangan bertumpuk.

## Hiasan

- **Titik** (`--titik`), **garis kilat** (`.kilat`, cukup sekali, di foto pembuka), **sapuan kuas** di bawah judul (`.sapuan`), serta lingkaran, segitiga, dan bentuk bebas.
- Hiasan berada di belakang atau di tepi. Tidak boleh menutupi teks dan sampul, dan disembunyikan dari pembaca layar.
- **Foto halftone:** hitam putih bertitik 45 derajat, bertepi putih seperti guntingan, paling banyak satu warna aksen. Berkas: `aset/membaca.webp`, dibuat dengan AI; orangnya fiktif dan bukan penulis.

## Hierarki

Urutan perhatian: makna Tilik, zine terbaru, zine lain, petikan, lalu penulis. Setiap tambahan harus menjaga urutan ini.

| Teks | Desktop | Ponsel |
|---|---|---|
| Judul pembuka | 58px | 36px |
| Judul bagian | 50px | 32px |
| Judul sorotan | 46px | 30px |
| Judul zine di daftar | 27px | 19px |
| Kalimat pasangan di daftar | 20px | 17px |

## Susunan beranda

Beranda hanya digulir ke bawah: tanpa menu, tanpa kartu geser. Menggeser halaman hanya ada di dalam zine.

1. **Logo.**
2. **Pembuka:** makna Tilik sebagai judul dan nama Bin Waris, tanpa tombol. Di ponsel 390x760, tepi kartu sorotan harus mengintip di bawah foto supaya orang terus menggulir.
3. **Sorotan** (`.sorot`): satu zine terbaru.
4. **Zine lainnya** (`#lain`): tersusun ke bawah, urut dari yang terbaru. Satu kolom di ponsel, dua di desktop.
5. **Dari dalam zine** (`#petikan`): tiga kalimat pendek Bin Waris dari zine yang berbeda, dikutip apa adanya. Setiap kartu membuka zine asalnya. Jangan lebih dari tiga; kalau zine bertambah, ganti salah satunya. Jangan menulis kalimat keterangan yang dibuat-buat di sini.
6. **Siapa Bin Waris?** Potret, tanda tangan, dan kutipan penulis.
7. **Kaki laman:** logo 2Mimbar dan satu kalimat penyaji, di tengah, tanpa hiasan.

**Gerak saat menggulir:** kartu naik sedikit, sapuan kuas tergambar, dan hiasan pembuka melayang. Kepala Bin Waris menyapu baris bacaan, dan kata-kata terbang dari bukunya; semuanya berhenti saat guliran berhenti. Kata-katanya ada di `.terbang` di `index.html`. Isi tidak pernah disembunyikan, dan geraknya mati kalau pengguna memilih `prefers-reduced-motion`.

**Kalimat pasangan** mempertemukan bacaan lama dengan persoalan kini: "[yang ditilik], untuk [zaman ini]." Satu kalimat, tanpa kotak.

**Saat zine baru terbit:** pindahkan zine di sorotan menjadi `<li class="z kartu">` pertama di daftar, lalu isi sorotan dengan zine baru. Sampul 4:5 memakai kelas `cv s`, sampul 5:7 cukup `cv`.

## Identitas

- **Mata:** ciri khas Tilik. Dipakai di logo, favicon, dan ilustrasi, melirik ke kiri (masa lalu) lalu ke kanan (zaman ini).
- **Tanda tangan Bin Waris** (`aset/tanda-tangan-bin-waris.svg`, versi putih untuk latar gelap): cap penulis. Selalu ada di halaman penutup tiap zine, dan di kartu penulis beranda. Jangan dimiringkan, diberi garis tepi, atau diwarnai selain ink dan putih.
- **Potret Bin Waris** (`aset/bin-waris.webp`): ilustrasi garis di atas kuning. Hanya untuk memperkenalkan penulis. Untuk geraknya ada dua lapisan, `bin-waris-badan.webp` dan `bin-waris-kepala.webp`, yang baru tampil kalau keduanya termuat. Kalau gambarnya diganti, pakai nama berkas baru supaya tidak tercampur dengan simpanan browser.
- **Logo 2Mimbar** (`aset/2mimbar-*.svg`): di kaki laman, putih di atas ink, bersama kalimat "Laman ini disajikan untuk Anda oleh Media 2 Mimbar".
- **Favicon:** `aset/favicon.svg` dan `aset/apple-touch-icon.png` (180x180).
- **Gambar pratinjau:** `aset/pratinjau.png` (1200x630), berisi logo, kalimat makna, dan foto halftone.
- **Isi zine dan versi buku** punya gaya masing-masing dan tidak mengikuti sistem ini.

## Tanggapan dan privasi

- **Ruang baca** punya tombol "Tanggapi" di kanan atas, menuju `tanggapan/#nama-zine`. Isi `zine/` dan `buku/` tidak disentuh.
- **Gaya** ada di `tanggapan/gaya.css`, memakai token yang sama dengan beranda. Halaman ini sengaja lebih tenang: warna hanya untuk tanda dan kabar.
- **Bin Waris** selalu biru dengan tanda "Penulis". Tanda itu berasal dari peran di basis data, bukan dari nama akun.
- **Kuning** untuk kabar dan sematan, **jingga** untuk yang menunggu atau disembunyikan.
- Foto akun Google tidak ditampilkan; cukup huruf pertama namanya.
