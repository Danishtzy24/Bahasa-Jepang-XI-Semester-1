# Nihongo XI · Bab 13–15

Website belajar Bahasa Jepang berbahasa Indonesia. Edisi revisi oranye hangat (v1.2). Dibuat dengan Vanilla TypeScript + Vite, memakai adaptasi shell Sejarah XI dari Danishtzy24.

## Cakupan
- Bab 13: tempat tinggal, letak kota, arah, dan rekomendasi hal khas.
- Bab 14: pekerjaan rumah, frekuensi, keluarga, dan pembagian tugas.
- Bab 15: ruangan, kegiatan, alasan, keberadaan benda, serta budaya rumah Jepang.
- Pendukung soal: hewan peliharaan; dipisah dari tiga bab utama.
- Sejarah Jepang: 15 titik waktu, rangkuman, dan filter era.
- 122 kosakata/frasa dan 177 flashcard kosakata, pola kalimat, dan sejarah.
- 30 soal sesuai PDF sumber, termasuk tiga soal pilihan kompleks. Mode belajar dan simulasi, paket per bab, pembahasan, dan skor.
- Pencarian global, romaji yang selalu tampil, ukuran teks, tema terang/gelap, dan tampilan responsif.

## Membuka
**Paling mudah:** buka `Nihongo-XI.html` langsung di browser. Gambar, font, dan dua PDF sudah tertanam; konten belajar dapat dipakai tanpa internet. Tautan Drive eksternal tetap memerlukan internet. Untuk PDF tertanam, gunakan browser penuh (bukan iframe preview yang membatasi unduhan/tab baru).

**Pengembangan** (Node.js 20.19+):
```sh
npm ci
npm run dev -- --host 0.0.0.0
```

**Produksi:**
```sh
npm run build
npm run preview -- --host 0.0.0.0
```

Isi `dist/` dapat diunggah ke hosting statis. `base: './'` dan hash routing mendukung subfolder tanpa rewrite server. `dist/` dibuat ulang saat build.

**Membuat ulang HTML offline:**
```sh
npm run build
python3 scripts/standalone.py
```
Tidak ada dependensi Python tambahan untuk script ini.

## Sumber dan batasan
Tautan Drive dan referensi slide per bagian tersedia pada halaman **Sumber**. Soal dan kunci bersumber dari dua PDF yang diberikan pengguna, bukan bank soal generik. Gambar pada soal berasal dari PDF asli; lima ilustrasi editorial merupakan gambar AI.

Kunci asli dipertahankan. Catatan ketidakkonsistenan sumber dijelaskan pada halaman Sumber dan pembahasan soal terkait. Skor dinormalisasi menjadi 100 (benar ÷ total × 100), bobot setiap soal sama dan pilihan kompleks harus tepat seluruhnya, tanpa kredit parsial.

Preferensi tema dan ukuran teks tersimpan lokal di browser. Jawaban kuis dan penanda hafalan hanya berlaku selama sesi/putaran, bukan progres permanen. Tidak ada akun, backend, atau sinkronisasi Drive. Tidak ada audio pelafalan.

Shell asal: https://github.com/Danishtzy24/Sejarah-XI-Semester-1

Font lokal: DM Sans, Plus Jakarta Sans, Newsreader, dan Noto Sans JP. Lisensi SIL OFL tersedia di `licenses/`. Font Jepang dibuat subset untuk konten aplikasi; saat menambah kanji yang belum ada, perlu memperbarui subset/font.

## Pemeriksaan
- TypeScript typecheck dan build produksi berhasil.
- Desktop 1440px dan ponsel 390px diperiksa menggunakan Chromium.
- Rute utama, pencarian, pilihan kompleks, cek pemahaman, flashcard, tema, dan daftar isi mobile diperiksa.
- Mengisi 30 soal dengan kunci asli menghasilkan 100/100 (30 benar).
- HTML mandiri dibuka via file://, font/gambar dan flashcard berjalan tanpa error JavaScript pada uji tersebut.

## Revisi desain & motion · v1.1
- Palet burnt orange + ivory dengan kontras teks yang lebih kuat; tema gelap bernuansa hangat.
- Ukuran teks, line-height, jarak komponen, kartu materi mobile, dan heading halaman belajar ditata ulang agar lebih mudah dibaca.
- Sistem motion native: View Transitions untuk navigasi, Web Animations untuk hasil/flashcard/feedback, IntersectionObserver untuk scroll reveal satu kali.
- Kurva quintic-out `(.16,1,.3,1)` untuk masuk/settle; soft-out `(.22,1,.36,1)` untuk feedback; ease-in untuk keluar. Tekan 110 ms, perubahan state 240–280 ms, navigasi 480–520 ms, flip 720 ms.
- Indikator navigasi/filter bergeser, respons tekan pointer/keyboard, hover kartu dan ikon, crossfade antarkartu, animasi progress kuis, serta penutupan pencarian.
- Menghormati `prefers-reduced-motion`; tidak membutuhkan library animasi eksternal.
- Pemeriksaan lebar 320, 390, 768, 1024, dan 1440 px pada sembilan rute utama: tidak ditemukan overflow horizontal dalam pengujian.

## Bantuan baca lengkap · v1.2
Romaji selalu terlihat untuk teks soal Jepang (termasuk bacaan nomor 30), seluruh 150 pilihan jawaban, cek pemahaman, pembahasan, materi/pola/tabel, kosakata, dan sisi depan flashcard. Teks dan kunci asli tidak diubah.

`src/data/question-readings.ts` menyimpan bantuan baca eksplisit untuk 30 soal. `src/data/readings.ts` berisi indeks bantuan baca lokal untuk fragmen materi. Tidak ada permintaan ke API transliterasi saat website digunakan. Saat menambah materi baru, tambahkan bacaannya di indeks dan periksa partikel serta vokal panjangnya.
