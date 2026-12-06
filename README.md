# Kamera GPS Lapangan

Aplikasi kamera GPS (Expo SDK 58, Expo Router, TypeScript).

## Fungsi
- GPS berjalan sejak aplikasi dibuka (selama aplikasi terbuka di layar)
- Overlay kanan bawah: waktu, koordinat DMS, kecamatan/kabupaten/kode pos, negara, catatan opsional
- Rasio 4:3, 1:1, 3:2, 4:5, 9:16, 2:3, 5:4, Full (geser bar rasio), preview sesuai hasil foto
- Area di luar rasio berwarna hitam, bergeser dengan animasi saat ganti rasio
- Kedip cepat satu kali saat shutter ditekan
- Pengaturan Auto (data realtime) atau Manual (tanggal, jam, koordinat, jalan, kecamatan, kabupaten); mode Manual juga dipakai untuk EXIF dan nama file, jam manual berjalan maju
- Tombol `...` untuk mengisi catatan, tombol galeri, tombol ganti kamera
- Foto tersimpan ke galeri bersama teks overlay
- EXIF hanya berisi koordinat GPS dan waktu pengambilan

## Status platform
- Android: target build saat ini (APK)
- iOS: konfigurasi disimpan, belum disiapkan untuk build (`ios.bundleIdentifier` belum ada, tombol galeri baru mendukung Android)

## Persiapan di Codespaces
```bash
npm install
npx expo install --fix
npm run typecheck
```

## Proyek Expo
Proyek `@zero-routesdk/TimeStampt` dan kunci tanda tangan Android sudah dibuat. `projectId` tersimpan di `app.json`, jangan dihapus.

## Build lewat GitHub Actions
1. Buat access token di akun Expo.
2. Di GitHub: Settings, Secrets and variables, Actions, tambahkan secret `EXPO_TOKEN`.
3. Tab Actions, pilih `Build APK Android`, tekan `Run workflow`.
4. Unduh APK dari halaman build di expo.dev.

Workflow `CI - Kamera GPS` menjalankan cek TypeScript setiap push atau pull request ke `main`/`master`.

## Ikon
- `assets/icon.png`: PNG persegi
- `assets/adaptive-icon.png`: PNG persegi dengan latar transparan

## Perilaku
- Tombol shutter tidak menunggu GPS atau pencarian alamat.
- Foto masuk galeri sesaat setelah dijepret; jangan langsung menutup aplikasi.
- Tanpa koordinat, foto tetap diambil dan EXIF hanya berisi waktu.
- Pencarian alamat umumnya membutuhkan internet.
- Lebar foto hasil maksimal 2160 piksel.
- Catatan tidak disimpan setelah aplikasi ditutup.

## Pengujian
Versi awal sudah berjalan di Android. Setelah menambah fitur, sebelum dipakai di lapangan, uji di HP dan periksa EXIF hasil foto.
