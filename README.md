# Kamera GPS Lapangan

Project Expo Router untuk aplikasi kamera GPS dengan overlay empat baris dan penyimpanan ke galeri.

## Isi project
- UI kamera dan kontrol kamera depan/belakang
- Tracking GPS foreground
- Reverse geocoding berkala (maksimal sekali tiap 30 detik)
- Timestamp Bahasa Indonesia
- Koordinat DMS
- Alamat hasil reverse geocoding
- Catatan manual opsional
- Komposisi foto dan overlay
- Simpan ke galeri
- Modul native Android/iOS untuk membersihkan metadata dan menulis GPS + DateTimeOriginal

## Aset
Masukkan file PNG desain yang sudah disetujui ke:
- `assets/icon.png`
- `assets/adaptive-icon.png`
- `assets/splash.png`

File gambar desain tidak disertakan karena harus memakai aset final milik project.

## Instalasi
Gunakan Node.js LTS dan npm.

```bash
npm install
npx expo prebuild --clean
npx expo run:android
```

Untuk iOS (perlu macOS dan Xcode):
```bash
npx expo prebuild --clean
npx expo run:ios
```

## Catatan native dan EXIF
Modul `modules/expo-exif-writer` memakai AndroidX ExifInterface di Android dan ImageIO di iOS. Jalankan prebuild agar modul native lokal terautolink.

**Penting:** source code ini belum diuji pada perangkat fisik dalam sesi pembuatan. Sebelum rilis, lakukan build Android dan iOS serta periksa EXIF hasil foto dengan ExifTool. Pastikan metadata yang tersisa hanya GPS latitude/longitude dan DateTimeOriginal. Pada beberapa perangkat, proses pemrosesan gambar kamera dapat berbeda; validasi juga orientasi, rasio, dan kualitas foto hasil komposisi.

## Perilaku GPS
- Hanya foreground location (tidak berjalan di background).
- Tombol shutter tidak menunggu GPS baru atau reverse geocoding.
- Foto tetap dapat diambil dengan koordinat valid terakhir; jika belum ada koordinat valid, overlay menunjukkan koordinat tidak tersedia dan metadata GPS tidak ditulis.
- Reverse geocoding berjalan terpisah dari tombol shutter.

## Catatan kompatibilitas
Versi dependency mengikuti baseline Expo SDK 58 pada konfigurasi project. Jika versi SDK tersebut belum tersedia di kanal instalasi yang kamu gunakan, sesuaikan dependency ke SDK Expo yang tersedia dan jalankan `npx expo install --fix`.
