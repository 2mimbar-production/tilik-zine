# Tilik Zine

Etalase zine interaktif tulisan Bin Waris.

- `index.html`: etalase dan ruang baca
- `zine/`: satu berkas HTML untuk tiap zine

Untuk menambah zine, taruh berkasnya di `zine/`, lalu di `index.html` pindahkan zine sorotan ke urutan pertama daftar "Zine lainnya" dan isi sorotan dengan zine baru. `data-src` mengarah ke berkas zine itu. Aturan tampilannya ada di `DESIGN.md`.

## Tanggapan pembaca

- `tanggapan/`: halaman tanggapan, masuk dengan Google, dan halaman kelola (`tanggapan/#kelola`). Zine baru muncul otomatis karena daftarnya dibaca dari beranda.
- `privasi/`: kebijakan privasi. Perbarui kalau ada data baru yang disimpan.
- `basisdata/`: catatan SQL yang sudah dijalankan di proyek Supabase `tilik-zine`.
- Peran: tamu (tanpa akun), `pengguna`, `admin`, dan satu `binwaris`. Peran `binwaris` hanya bisa diberikan dari dasbor Supabase, tabel `profil`.
- Kunci di `tanggapan/tanggapan.js` memang untuk umum. Jangan pernah menaruh kunci `secret` atau `service_role` di repo ini.
