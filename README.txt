XMS BINGO V130 — UI REDESIGN

BARU: navigasi Beranda/Game/Ranking/Profil, katalog dengan pencarian, akses cepat, tiga tata letak tetap, tab kategori admin, urutan panel permainan, cache V130. Tidak ada perubahan aturan Firebase atau logika game yang disengaja. Uji UI offline dengan simulasi akun; login dan multiplayer langsung belum diuji.

XMS BINGO V129 — MODERN EDITION (KANDIDAT UJI)
================================================
Paket: 23 file, berbasis XMS Bingo V128. Tambahan: xms-modern.css.

PERUBAHAN V129
- Beranda baru dengan banner Game Arena, logo asli, dan hierarki informasi lebih jelas.
- Kartu katalog, login/daftar, tombol, panel, lobi Bingo 75, Multi dan Game Papan,
  panel Admin, halaman Tentang serta 404 disegarkan dengan gaya modern.
- Lima tema dan tiga tata letak lama tetap tersedia, dengan ID/preferensi yang sama.
- Menu kiri bawah dan Kembali kanan bawah tetap dipertahankan. Menu naik saat layout tab.
- Tidak ada framework, font baru, atau logika database baru. Warna state permainan dipertahankan.
- Cache Service Worker, versi aplikasi, dan screenshot manifest diperbarui ke V129.

INSTALASI
Cadangkan V128, ekstrak ZIP, unggah seluruh file web ke folder hosting yang sama.
Jangan mengubah aturan Firebase hanya untuk pembaruan UI. Rules revisi V128 tetap
merupakan kandidat uji; V129 tidak menambah rules atau mengubah struktur database.
PANDUAN-KEAMANAN-V128.txt tetap relevan. Firebase Functions tidak tersedia di sumber.

PENGUJIAN
51 blok/file JS diperiksa sintaksnya, ID HTML unik. Preview HTML lokal terisolasi
Chromium 390x844: 8 halaman tanpa overflow horizontal; 5 tema x 3 layout Beranda.
Screenshot adalah render statis, bukan sesi akun aktif. Browser memblokir server
lokal; login, transaksi live, multiplayer, admin, dan update PWA belum diuji end-to-end.
Uji di branch/proyek staging sebelum mengganti produksi.

RIWAYAT V128 (dipertahankan):

XMS BINGO - V128 (KANDIDAT UJI)
=============================
Link asli: https://xionmansit.github.io/xmsbingonew/

ISI PAKET (22 file): 21 file asli V127 + PANDUAN-KEAMANAN-V128.txt.
Halaman: index.html, landing.html, bingo75.html, multi.html, papan.html,
admin.html, tentang.html, 404.html.
Tampilan: xms.css, xms-hemat.js, sw.js, manifest.json.
Aset: logo.png, favicon.ico, icon-192.png, icon-512.png, ss-1.png, ss-2.png.
Konfigurasi: firebase.json, robots.txt.
Dokumentasi: README.txt, PANDUAN-KEAMANAN-V128.txt.

PERUBAHAN V128
- Perbaikan autentikasi API, verifikasi admin, timeout tanpa retry write anonim.
- Transaksi ETag untuk mencegah benturan room dan aksi yang membaca/menulis state lama.
- Statistik transaksi dengan deduplikasi per ronde; data lama dipertahankan.
- Multi tidak menghapus keanggotaan hanya karena browser reload.
- Reset ronde lebih atomik, pembatasan penggunaan kode room yang sudah dipakai.
- Service Worker baru, cek versi melewati cache, tidak reload otomatis saat main.
- Kurangi polling saat tab tersembunyi, hapus fallback API dan polling konfigurasi ganda.
- Semua 13 game, layout dan aset asli dipertahankan. Meta dan cache disamakan V128.

CARA UJI DAN PASANG
1. Backup repo dan Firebase terlebih dahulu. Buat branch uji; gunakan proyek staging
   (ganti konfigurasi DB dan Firebase secara konsisten bila perlu).
2. Timpa file web dengan versi baru pada branch uji. Jangan menjalankan firebase deploy:
   folder functions/rules aktif tidak ada. Baca PANDUAN-KEAMANAN-V128.txt.
3. Uji login/daftar, login admin, moderator, pembuatan room, gabung bersamaan, semua game,
   reload/sambung ulang, reset, statistik, pengaturan, dan update PWA dari V127.
4. Uji izin conditional PUT dengan aturan RTDB aktif; jangan melonggarkan keamanan.
5. Jika lulus, rilis file web bersama-sama; pastikan semua pemain keluar room lama
   sebelum update. Rollback dari ZIP V127 bila ada masalah.

VALIDASI LOKAL: 51 blok/file JS lulus node --check; ID HTML tidak ganda;
simulasi transaksi lokal lulus (benturan ETag, room duplikat, state lama,
increment bersamaan, nested patch, kunci berbahaya). Bukan pengujian Firebase langsung.

RIWAYAT VERSI:
  V58 = Tombol Profil tetap (tidak hilang pindah halaman)
  V88 = Tambah 6 file yang belum ada: logo, favicon, manifest,
        404, robots, README + preview share WhatsApp.
  V60 = Animasi tombol Profil berdenyut + popup Cara Main
        + banner "Sinyal putus" di semua halaman.
  V61 = Tombol Profil pindah ke kiri atas.
  V62 = Pil status di Beranda jadi hanya titik: 🟢 / 🔴.
  V63 = Pil status dijadikan SATU di shell (index) atas tengah;
        pil-pil lama di tiap halaman disembunyikan.
  V64 = Badge versi dijadikan SATU di shell (index) kanan atas;
        badge lama di tiap halaman disembunyikan + V42
        yang nyangkut di layar loading dibetulkan jadi V64.
  V65 = Menu dijadikan SATU di shell (index) kiri bawah;
        Menu lama di tiap halaman disembunyikan. Isi popup:
        Suara + Musik + label Tema Neon.
  V66 = Tombol Kembali di shell (index) kanan bawah;
        balik ke halaman sebelumnya (riwayat dicatat di
        switchView). Tombol sembunyi kalau sudah di halaman
        pertama. Bonus: V64 yang nyangkut di shell dibetulkan.
  V67 = SEMUA tombol Home dihapus (Bingo 75: 4, Multi: 2,
        Admin: 2, halaman 404: 1). Keluar halaman sekarang
        lewat tombol Kembali di shell.
  V68 = Tombol Kembali tanya dulu kalau lagi di room:
        Host / pembuat room -> peringatan HAPUS ROOM,
        pemain -> peringatan KELUAR ROOM. Jawab Tidak =
        tetap di room. Multi dapat popup tanya baru.
  V107 = Halaman dimuat saat dibuka (lebih ringan), database
        pakai token login, tombol jadi Admin & reset PIN
        dihapus, Cara Main disamakan, tombol Bagikan ke
        WhatsApp, ubah role tidak lagi menghapus email akun.
        WAJIB: pasang database.rules.json (lihat PANDUAN V107).
  V99-V106 = Animasi dihapus (lebih ringan), Room Code mudah dibaca,
        daftar pakai email tanpa verifikasi (verifikasi opsional di Profil),
        aturan database: hanya Host yang boleh ubah angka room.
  V107 = Perbaikan error kode, tombol emoji rusak dihapus, tampilan
        Beranda & Multi dirapikan, panel Admin dobel di Bingo 75 dibuang,
        logo dikecilkan. Aturan database tetap pakai "Aturan Database V108" (BARU, wajib diganti).
  V108 = Alat Admin baru: tutup/buka pendaftaran, cek dan hapus room macet,
        statistik akun baru. WAJIB ganti aturan database ke "Aturan Database V108".
  Catatan: icon-192.png dan icon-512.png dipakai untuk "Pasang Aplikasi" (manifest.json).
  Manifest: id, categories, dan screenshot (ss-1.png, ss-2.png) untuk PWABuilder/Play Store.
  V109 = Pilihan tema dan tata letak di Menu (3 tata letak: Kartu Rapi, Kisi Ikon, Menu Bawah). Tema: Neon Gaming, Neon Rapi, Terang Ceria, Minimalis, Retro Bingo.
        Pilihan tema disimpan di HP masing-masing. Aturan database tetap "V108".
  V110 = Tampilan lebih rapi: logo di atas, tombol seragam, badge versi hanya admin,
        tema bawaan Neon Rapi + Menu Bawah (bisa diganti di Menu).
  V111 = Perbaikan tombol "Buka Pendaftaran" (sebelumnya gagal HTTP 400).
  V112 = Masuk & Daftar baru: daftar 3 langkah, cek username langsung, pilih avatar,
        langsung masuk setelah daftar, tombol lihat password, ingat username terakhir.
  V113 = Game baru "Game Papan": Tic Tac Toe (2 pemain) dan Ular Tangga (2-4 pemain) online dengan Kode Room (papan.html). Perlu Aturan Database V113.
  V114 = Halaman game yang tidak dipakai dilepas dari memori setelah 20 detik (kecuali ada room aktif). Cek database Game Papan disesuaikan: 3 dtk saat menunggu, 1,5 dtk saat main, berhenti saat tab tersembunyi.
  V115 = Game Papan ditambah Connect Four, Suit, Memory Match, Tebak Angka. Aturan database tetap V113.
  V116 = Tampilan Masuk/Daftar bergaya panel biru yang bergeser (fungsi sama).
  V117 = Papan Peringkat + statistik pemain, ringkasan game untuk Host, banner sinyal terputus + sambung ulang otomatis. Perlu Aturan Database V117.
  V118 = Aplikasi terbuka layar penuh (display_override fullscreen). Hapus lalu pasang ulang aplikasi supaya berlaku.
  V119 = Fitur admin: pengumuman+event Beranda, blokir sementara, statistik game, reset peringkat (arsip), reset password email, riwayat server, pemakaian, cadangan, bersihkan room papan/multi. Perlu Aturan Database V119.
  V120 = Game Papan ditambah Kuis Cepat dan Tebak Kata, kode QR undangan, kartu kemenangan untuk dibagikan. Aturan database tetap V119.
  V121 = Alur sebelum masuk room Game Papan disamakan dengan Multi (Mulai Bermain, Buat Room, Gabung Room, Cara Bermain). Cara Bermain ditambahkan di dalam room Bingo 75, Multi, dan semua Game Papan.
  V122 = Perbaikan bug Game Papan: pesan "room ditutup Host" kini terlihat, dan room lama tidak lagi memunculkan pesan galat saat aplikasi dibuka.
  V123 = Admin: Mode Pemeliharaan, matikan game papan, Room Aktif + tutup paksa, Cek Pemain, grafik pendaftaran 14 hari.
  V124 = Admin: kotak saran/laporan, pemain online, ringkasan harian, pemakaian %, kelola akun, pesan pribadi, moderator, batas, auto tutup pendaftaran, bersih otomatis. Aturan database V124.
  V125 = Tiap game papan punya kartu sendiri di Beranda (di luar), game yang dimatikan admin disembunyikan. Aturan database tetap V124.
  V126 = Banner versi baru, lipat Game Papan, tutorial, profil+lencana+misi harian, teman+undangan, Gomoku, Bingo Kilat, Tebak Emoji, reaksi emoji (Papan+Multi), Tentang & Privasi, hemat data, pengingat cadangan. Aturan database V126.
  V127 = Tombol Menu diturunkan ke pojok kiri bawah, sejajar tombol Kembali (naik hanya di Beranda dengan tata letak Menu Bawah).

  V128 = Perbaikan integritas klien, transaksi room, statistik, update PWA,
         dan panduan keamanan server. Wajib uji staging sebelum produksi.
