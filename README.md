# RUANG PULIH

**Prototype Kelompok 1 · Pancasila · MAL A**

Prototype platform pendampingan sebaya (peer support) untuk mahasiswa.
HTML5, CSS3, dan Vanilla JavaScript. Tanpa backend, database, atau proses build.

> **Batas layanan:** bukan layanan psikologi profesional, bukan pengganti psikolog,
> bukan kanal pengaduan resmi kampus, dan tidak berafiliasi resmi dengan UNDIP.
> Seluruh pengiriman cerita dan pemesanan jadwal adalah simulasi.

## Menjalankan secara lokal

**VS Code Live Server**
1. Buka folder `ruang-pulih` di VS Code.
2. Pasang ekstensi *Live Server*.
3. Klik kanan `index.html` > *Open with Live Server*.

**Alternatif:** `python3 -m http.server 5500`, lalu buka `http://localhost:5500`.
`index.html` juga dapat dibuka langsung, tetapi perekaman mikrofon paling andal
lewat `localhost` atau HTTPS.

## Deploy

- **Netlify:** seret folder `ruang-pulih` ke Netlify Drop, atau hubungkan repositori.
  Publish directory: `.` (sudah diatur di `netlify.toml`, termasuk header keamanan).
- **GitHub Pages:** unggah isi folder ke repositori, lalu *Settings > Pages >
  Deploy from a branch*. Semua path relatif dan navigasi memakai hash (`#/...`),
  sehingga tidak perlu konfigurasi tambahan. Header di `netlify.toml` tidak berlaku.

## Halaman

| # | Halaman | Alamat |
|---|---------|--------|
| 01 | Beranda | `#/` |
| 02 | Pilih Dukungan | `#/dukungan` |
| 03 | Mood Check-in | `#/mood` |
| 04 | Ruang Cerita | `#/cerita` |
| 05 | Konfirmasi dan sukses | `#/konfirmasi` |
| 06 | Temui Pendamping | `#/pendamping` |
| 07 | Pengajuan Sesi | `#/booking/nara` |
| 08 | Pusat Bantuan | `#/bantuan` |
| 09 | Learning Corner | `#/eksplorasi` |
| 10 | Dashboard | `#/dashboard` |
| 11 | Privasi & FAQ | `#/privasi` |

## Struktur

```
index.html            kerangka, navbar, footer
css/style.css         token desain dan dasar
css/components.css    komponen bersama
css/pages.css         gaya per halaman
css/responsive.css    breakpoint (mobile-first)
js/icons.js           ikon Lucide (ISC)
js/data.js            data dummy, artikel, layanan bantuan
js/interactions.js    penyimpanan sesi, modal, toast, accordion, Quick Exit
js/navigation.js      router dan menu seluler
js/story.js           halaman 02-05 dan perekam suara
js/mentors.js         halaman 06
js/booking.js         halaman 07
js/dashboard.js       halaman 10
js/app.js             halaman 01, 08, 09, 11 dan inisialisasi
assets/               ikon dan ilustrasi SVG
```

## Data dan privasi

| Data | Lokasi | Hilang saat |
|------|--------|-------------|
| Isi cerita, audio, nama samaran, kategori, mood | memori JavaScript | muat ulang, tutup tab, kirim, batal, Keluar Cepat |
| Catatan sesi dan masukan | hanya di kolom isian | pindah halaman |
| Nomor simulasi, tanggal, status, jadwal dummy, preferensi | `sessionStorage` (`rp-sim-v1`) | sesi tab berakhir atau "Hapus data simulasi" |

- Tidak ada `fetch`, XHR, atau pengiriman formulir.
- "Simpan Draft" hanya menyimpan di memori tab.
- **Keluar Cepat** mengosongkan tampilan lalu membuka google.com menggantikan entri
  saat ini. Riwayat peramban **tidak** dihapus.
- Foto dimuat dari server Unsplash (perlu internet).
- Google Fonts dimuat dari server Google. Untuk menghindarinya, host font sendiri.

## Sebelum dipakai pengguna sungguhan

1. **Verifikasi layanan bantuan** di `js/data.js` (`helpGroups`) langsung kepada
   penyedia. Dicek dari sumber publik pada 1 Desember 2026:
   - UPT LKDPDEM: https://konselingmahasiswa.undip.ac.id/ . Sumber publik lain
     menuliskan email berbeda (`upt.yanmas@...`).
   - BKM UNDIP: https://undip.ac.id/?p=35394 . Berlabel *perlu diverifikasi*.
   - Satgas: https://www.instagram.com/satgasppksundip/ . Berlabel *perlu
     diverifikasi* (akun memakai nama lama PPKS).
   - Healing119: https://www.healing119.id/ ; darurat 112 dan polisi 110.
2. Ganti profil pendamping dan jadwal dummy.
3. Backend, akun, enkripsi, moderasi, protokol keadaan darurat, pelatihan
   pendamping, dan kebijakan data belum ada dan harus dirancang lebih dulu.
