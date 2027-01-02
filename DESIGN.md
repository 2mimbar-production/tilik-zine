# Design system Tilik Zine

**Rasa:** playful neo-brutalism dengan hiasan Memphis. Ceria, tegas, seperti stiker: garis tepi tinta, warna rata, bayangan padat miring, pola titik, dan foto halftone.

Sistem ini berlaku untuk beranda dan bingkai ruang baca.

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink` | #14181F | teks, garis, bayangan, tombol utama, kaki laman |
| `--kertas` | #FFF2F6 | latar halaman |
| `--putih` | #FFFFFF | badan kartu, tombol kedua |
| `--kuning` | #FFC116 | kartu sorotan, stabilo judul, tombol menu dan kembali, favicon |
| `--jingga` | #FF6433 | label, rak, kartu peran, buku di ilustrasi |
| `--toska` | #06C9B0 | rak, kartu peran, sapuan kuas, bentuk hiasan |
| `--biru` | #1C48E8 | kartu penulis (teks putih), rak, fokus keyboard |

- **Rak di daftar** bergilir otomatis: jingga, toska, biru, kuning.
- **Teks di atas jingga, kuning, toska:** selalu `--ink`. Putih hanya di atas biru dan ink.

## Huruf

- **Montserrat** 800 judul, 700 tombol, label, dan menu, 500 isi, kalimat pasangan, dan keterangan. Minimal 14px.
- Fraunces hanya untuk sampul Pagi yang Baru.

## Bentuk

- **Garis:** 2,5px `--ink`. **Sudut:** kartu 16px, tombol 11px.
- **Bayangan:** padat, ke kanan bawah, tanpa blur. Sorotan 8px, kartu 6px, tombol putih dan kuning 3px. Saat ditekan, benda bergeser ke arah bayangannya.
- **Tombol:** `.btn` ink untuk "Baca zine", `.btn.p` putih untuk pilihan kedua, `.btn.k` kuning untuk menu, geser, dan kembali. Area ketuk minimal 44px.
- **Sampul** (`.cv`) tampil sebagai buku: miring 3 sampai 4 derajat, dengan tebal halaman dari bayangan bertumpuk.

## Hiasan

- **Titik** (`--titik`), **garis kilat** (`.kilat`), **sapuan kuas** di bawah judul (`.sapuan`), serta lingkaran, segitiga, dan gelombang.
- Hiasan berada di belakang atau di tepi. Tidak boleh menutupi teks dan sampul, dan disembunyikan dari pembaca layar.
- **Foto halftone:** hitam putih bertitik 45 derajat, bertepi putih seperti guntingan, paling banyak satu warna aksen. Berkas: `aset/membaca.webp` dan `aset/tumpukan-buku.webp`. Keduanya dibuat dengan AI; orangnya fiktif dan bukan penulis.

## Susunan beranda

1. **Bilah atas:** logo dan menu. Di ponsel, menu dibuka lewat tombol.
2. **Pembuka:** makna Tilik sebagai judul, nama Bin Waris, dan tombol "Baca zine terbaru". Di ponsel 390x760, judul dan tombol ini harus terlihat tanpa menggulir.
3. **Sorotan** (`.sorot`): satu zine terbaru.
4. **Zine lainnya** (`#lain`): kartu yang digeser ke samping, urut dari yang terbaru. Tombol geser hanya muncul kalau kartunya tidak muat.
5. **Di balik Tilik:** Tilik rumahnya, Bin Waris penulisnya, Media 2 Mimbar penyajinya.
6. **Kutipan penulis dan kaki laman.**

**Kalimat pasangan** mempertemukan bacaan lama dengan persoalan kini: "[yang ditilik], untuk [zaman ini]." Satu kalimat, tanpa kotak.

**Saat zine baru terbit:** pindahkan zine di sorotan menjadi `<li class="z kartu">` pertama di daftar, lalu isi sorotan dengan zine baru dan arahkan tombol "Baca zine terbaru" ke sana. Sampul 4:5 memakai kelas `cv s`, sampul 5:7 cukup `cv`.

## Identitas

- **Mata:** ciri khas Tilik. Dipakai di logo, favicon, dan ilustrasi, melirik ke kiri (masa lalu) lalu ke kanan (zaman ini).
- **Tanda tangan Bin Waris** (`aset/tanda-tangan-bin-waris.svg`, versi putih untuk latar gelap): cap penulis. Selalu ada di halaman penutup tiap zine, dan di kartu penulis beranda. Jangan dimiringkan, diberi garis tepi, atau diwarnai selain ink dan putih.
- **Logo 2Mimbar** (`aset/2mimbar-*.svg`): di kaki laman, putih di atas ink, bersama kalimat "Laman ini disajikan untuk Anda oleh Media 2 Mimbar". Ikonnya saja boleh dipakai dalam warna ink di kartu peran.
- **Favicon:** `aset/favicon.svg` dan `aset/apple-touch-icon.png` (180x180).
- **Gambar pratinjau:** `aset/pratinjau.png` (1200x630), berisi logo, kalimat makna, dan foto halftone.
- **Isi zine dan versi buku** punya gaya masing-masing dan tidak mengikuti sistem ini.
