# Design system Tilik Zine

**Rasa:** ceria, tegas, seperti stiker. Garis tepi tinta, warna rata, bayangan padat di bawah.

Sistem ini berlaku untuk beranda dan bingkai ruang baca.

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink` | #14181F | teks, garis, bayangan, tombol utama, kaki laman |
| `--kertas` | #FFF2F6 | latar halaman |
| `--putih` | #FFFFFF | badan kartu di daftar |
| `--kuning` | #FFC116 | kartu sorotan, tombol kembali, favicon, gambar pratinjau |
| `--jingga` | #FF6433 | label logo, rak, kartu peran |
| `--toska` | #06C9B0 | rak, kartu peran |
| `--biru` | #1C48E8 | kartu penulis (teks putih), rak, fokus keyboard |

- **Rak di daftar** bergilir otomatis: jingga, toska, biru, kuning.
- **Teks di atas jingga, kuning, toska:** selalu `--ink`. Putih hanya di atas biru dan ink.

## Huruf

- **Montserrat** 800 judul, 700 tombol, 500 isi, kalimat pasangan, dan keterangan. Minimal 14px.
- Dalam satu kartu zine, yang tebal hanya judul dan tombolnya.
- Fraunces hanya untuk sampul Pagi yang Baru.

## Bentuk

- **Garis:** 2px `--ink`. **Sudut:** kartu 14px, tombol 12px, sampul 8 sampai 10px.
- **Bayangan:** padat, hanya ke bawah, tanpa blur. Kartu 5px, sampul 4 sampai 6px, tombol kuning 4px. Saat ditekan, benda turun dan bayangan mengecil.
- **Tombol:** `.btn` ink untuk "Baca zine", `.btn.k` kuning untuk kembali ke etalase, `.teks` bergaris bawah untuk "Versi buku". Area ketuk minimal 44px.

## Susunan beranda

1. **Kepala:** logo, makna Tilik, tanda tangan Bin Waris.
2. **Sorotan** (`.sorot`): satu zine terbaru. Di ponsel 390x760, judul dan tombolnya harus terlihat tanpa menggulir.
3. **Zine lainnya** (`#lain`): lebih ringkas, urut dari yang terbaru, satu kolom di ponsel dan dua di desktop.
4. **Di balik Tilik:** Tilik rumahnya, Bin Waris penulisnya, Media 2 Mimbar penyajinya.
5. **Kutipan penulis dan kaki laman.**

**Kalimat pasangan** mempertemukan bacaan lama dengan persoalan kini: "[yang ditilik], untuk [zaman ini]." Satu kalimat, tanpa kotak.

**Saat zine baru terbit:** pindahkan zine di sorotan menjadi `<li class="z kartu">` pertama di daftar, lalu isi sorotan dengan zine baru. Sampul 4:5 memakai kelas `cv s`, sampul 5:7 cukup `cv`.

## Identitas

- **Mata:** ciri khas Tilik. Dipakai di logo, favicon, dan ilustrasi, melirik ke kiri (masa lalu) lalu ke kanan (zaman ini).
- **Ilustrasi:** garis tinta dengan isi warna rata dari palet di atas.
- **Tanda tangan Bin Waris** (`aset/tanda-tangan-bin-waris.svg`, versi putih untuk latar gelap): cap penulis. Selalu ada di halaman penutup tiap zine, di kalimat pengantar beranda, dan di kartu penulis. Jangan dimiringkan, diberi garis tepi, atau diwarnai selain ink dan putih.
- **Logo 2Mimbar** (`aset/2mimbar-*.svg`): hanya di kaki laman, putih di atas ink, bersama kalimat "Laman ini disajikan untuk Anda oleh Media 2 Mimbar".
- **Favicon:** `aset/favicon.svg` dan `aset/apple-touch-icon.png` (180x180).
- **Gambar pratinjau:** `aset/pratinjau.png` (1200x630), berisi logo dan kalimat makna.
- **Isi zine dan versi buku** punya gaya masing-masing dan tidak mengikuti sistem ini.
