# Portofolio Naysila

Dari folder portfolio-website, jalankan npm.cmd install untuk instalasi pertama, lalu npm.cmd run dev. Halaman publik menggunakan React dan Vite tanpa Flask atau MySQL. Kode admin lama tidak aktif.

## Memperbarui konten

- Edit src/data/public.json untuk profil, kontak, proyek, pengalaman, keahlian, dan sertifikat.
- Simpan gambar di public/media dan tulis alamat seperti /media/nama.png. Gunakan maksimal lima gambar per proyek. Judul gambar ditampilkan sebagai keterangan.
- Gunakan id proyek yang unik untuk alamat /projects/id. Atur featured menjadi true agar proyek muncul di Pilihan.
- Ganti public/cv.pdf untuk memperbarui CV.
- Jalankan npm.cmd run lint dan npm.cmd run build, lalu npm.cmd run preview untuk memeriksa hasil.

Untuk Vercel pilih folder portfolio-website sebagai root, Vite sebagai framework, dan dist sebagai direktori hasil build. vercel.json menangani akses langsung ke halaman detail.
