# Design system Tilik Zine

**Rasa:** tenang, tegas, sedikit jenaka. Kertas putih, garis tinta, dan sepasang mata. Sampul zine selalu menjadi hal paling menonjol.

Sistem ini berlaku untuk beranda dan bingkai ruang baca.

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink` | #14181F | teks, garis, bayangan, kaki laman |
| `--redam` | #565B64 | keterangan tanggal dan lama baca |
| `--kertas` | #FFFFFF | latar halaman |
| `--kuning` | #FFC116 | warna merek: tombol utama, ajakan, favicon, aksen ilustrasi |
| `--jingga` | #FF6433 | hanya label "zine" di logo |
| `--rak` | per zine | latar di belakang sampul |

- **Warna rak** diambil dari sampulnya, lalu diredupkan: terang dan rendah saturasi. Diisi lewat `style="--rak:..."`. Saat ini: Pagi yang Baru #C9C3D9 (ungu), Pagi Yang Berbeda #DDCDB4 (kertas), Siap Salah Jenderal #E4BFB8 (merah).
- Selain kuning, warna lain hanya boleh berasal dari sampul.
- Teks di atas kuning selalu `--ink`. Putih hanya di atas `--ink`.

## Huruf

- **Fraunces 400:** judul, kalimat pasangan, kutipan, nama.
- **Montserrat 500:** isi dan keterangan. **700:** tombol saja. Minimal 14px.
- Dalam satu kartu, yang tebal hanya tombol utamanya.

## Bentuk

- **Garis:** 2px `--ink`. **Sudut:** rak 12 sampai 14px, tombol 12px, sampul 6 sampai 8px.
- **Bayangan:** padat, hanya ke bawah, tanpa blur. Hanya untuk sampul dan tombol utama (`.btn.k`). Saat ditekan, benda turun dan bayangan mengecil.
- **Tombol:** `.btn.k` kuning untuk aksi utama, `.btn.g` bergaris untuk daftar, `.teks` bergaris bawah untuk "Versi buku". Area ketuk minimal 44px.

## Susunan beranda

1. **Kepala:** logo, makna Tilik, tanda tangan Bin Waris.
2. **Sorotan** (`.sorot`): satu zine terbaru. Di ponsel 390x760, judul dan tombolnya harus terlihat tanpa menggulir.
3. **Zine lainnya** (`#lain`): lebih ringkas, urut dari yang terbaru, satu kolom di ponsel dan dua di desktop.
4. **Di balik Tilik:** Tilik rumahnya, Bin Waris penulisnya, Media 2 Mimbar penyajinya.
5. **Kutipan penulis, ajakan Instagram, kaki laman.**

**Kalimat pasangan** mempertemukan bacaan lama dengan persoalan kini: "[yang ditilik], untuk [zaman ini]." Satu kalimat, tanpa kotak.

**Saat zine baru terbit:** pindahkan zine di sorotan menjadi `<li class="z">` pertama di daftar, lalu isi sorotan dengan zine baru. Sampul 4:5 memakai kelas `cv s`, sampul 5:7 cukup `cv`.

## Identitas

- **Mata:** ciri khas Tilik. Dipakai di logo, favicon, dan ilustrasi, melirik ke kiri (masa lalu) lalu ke kanan (zaman ini).
- **Ilustrasi:** garis tinta, paling banyak satu warna aksen.
- **Tanda tangan Bin Waris** (`aset/tanda-tangan-bin-waris.svg`, versi putih untuk latar gelap): cap penulis. Selalu ada di halaman penutup tiap zine, di kalimat pengantar beranda, dan di bawah kutipan penulis. Jangan dimiringkan, diberi garis tepi, atau diwarnai selain ink dan putih.
- **Logo 2Mimbar** (`aset/2mimbar-*.svg`): hanya di kaki laman, putih di atas ink, bersama kalimat "Laman ini disajikan untuk Anda oleh Media 2 Mimbar".
- **Favicon:** `aset/favicon.svg` dan `aset/apple-touch-icon.png` (180x180).
- **Gambar pratinjau:** `aset/pratinjau.png` (1200x630), berisi logo dan kalimat makna.
- **Isi zine dan versi buku** punya gaya masing-masing dan tidak mengikuti sistem ini.
