# Design system Tilik Zine

**Rasa:** ceria, tegas, seperti stiker. Garis tepi tinta, warna rata, bayangan padat di bawah.

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink` | #14181F | teks, garis tepi, bayangan, tombol utama |
| `--kertas` | #FFF2F6 | latar halaman |
| `--jingga` | #FF6433 | label logo, blok makna Tilik, rak zine ke-2, 5, 8 |
| `--kuning` | #FFC116 | rak zine ke-1, 4, 7, tombol kembali |
| `--toska` | #06C9B0 | rak zine ke-3, 6, 9 |
| `--biru` | #1C48E8 | kartu penulis (teks putih), fokus keyboard |
| `--muda`, `--krem` | #FFE4DC, #FFF3C9 | kotak "Yang ditilik", "Untuk zaman ini" |

- **Huruf:** Montserrat 800 judul, 700 label dan tombol, 500 isi. Minimal 14px.
- **Garis:** 2px `--ink`. **Sudut:** kartu 14px, tombol dan kotak 12px, sampul 10px.
- **Bayangan:** hanya ke bawah, padat, tanpa blur (kartu 5px, sampul 7px, tombol 4px). Saat ditekan, benda turun dan bayangan mengecil.
- **Teks di atas jingga, kuning, toska:** selalu `--ink`. Putih hanya di atas biru dan ink.
- **Mata:** ciri khas Tilik. Dipakai di logo dan ilustrasi, melirik ke kiri (masa lalu) lalu ke kanan (zaman ini).
- **Isi zine** punya gaya masing-masing dan tidak mengikuti sistem ini.
