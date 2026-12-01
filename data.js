/* Seluruh data statis. Pendamping, jadwal, dan aktivitas adalah DATA SIMULASI. */
window.RP = window.RP || {};

RP.data = {
  /* Foto Unsplash untuk artikel, urut sesuai nomor img. */
  photos: [
    'https://images.unsplash.com/photo-1758270704840-0ac001215b55?auto=format&fit=crop&w=900&q=75',
    'https://images.unsplash.com/photo-1758270704025-0e1a1793e1ca?auto=format&fit=crop&w=900&q=75',
    'https://images.unsplash.com/photo-1758274252296-a63b1d7d4bb8?auto=format&fit=crop&w=900&q=75',
    'https://images.unsplash.com/photo-1760623681430-9224e69d9683?auto=format&fit=crop&w=900&q=75',
    'https://images.unsplash.com/photo-1758270705317-3ef6142d306f?auto=format&fit=crop&w=900&q=75',
    'https://images.unsplash.com/photo-1542644499-f82093e97d34?auto=format&fit=crop&w=900&q=75',
  ],

  services: [
    { icon: 'pen-line', pillar: 'FEEL HEARD', title: 'Ruang Cerita', desc: 'Ceritakan apa yang sedang kamu alami dengan cara yang paling nyaman.', cta: 'Buka Ruang Cerita', href: '#/cerita' },
    { icon: 'users', pillar: 'FIND SUPPORT', title: 'Temui Pendamping', desc: 'Temukan pendamping sebaya yang siap memberikan dukungan awal.', cta: 'Lihat Pendamping', href: '#/pendamping' },
    { icon: 'life-buoy', pillar: 'GET HELP', title: 'Pusat Bantuan', desc: 'Temukan informasi layanan konseling dan bantuan profesional.', cta: 'Temukan Bantuan', href: '#/bantuan' }
  ],

  steps: [
    ['Pilih kebutuhanmu', 'Bercerita, ditemani, atau mencari bantuan profesional.'],
    ['Ceritakan atau temukan pendamping', 'Tulis, rekam suara, atau lihat profil pendamping sebaya.'],
    ['Dapatkan dukungan awal', 'Didengar tanpa dihakimi, dengan ritme yang kamu tentukan.'],
    ['Temukan bantuan lanjutan', 'Jika diperlukan, kenali layanan profesional dan kanal resmi.']
  ],

  choices: [
    { value: 'cerita', icon: 'pen-line', title: 'Aku ingin bercerita', desc: 'Tuangkan yang kamu rasakan lewat tulisan atau suara. Mulai dengan mengecek perasaanmu.', href: '#/mood' },
    { value: 'ditemani', icon: 'heart-handshake', title: 'Aku ingin ditemani', desc: 'Kenali pendamping sebaya dan pilih sendiri siapa yang terasa nyaman untukmu.', href: '#/pendamping' },
    { value: 'profesional', icon: 'life-buoy', title: 'Aku membutuhkan bantuan profesional', desc: 'Lihat layanan konseling, kanal pelaporan, dan bantuan segera.', href: '#/bantuan' }
  ],

  moods: [
    { value: 'calm', icon: 'sun', label: 'Tenang' },
    { value: 'uneasy', icon: 'cloud', label: 'Kurang nyaman' },
    { value: 'burdened', icon: 'cloud-rain', label: 'Terbebani' },
    { value: 'distressed', icon: 'cloud-lightning', label: 'Sangat tertekan' },
    { value: 'unsafe', icon: 'shield-alert', label: 'Tidak merasa aman' }
  ],

  categories: ['Perundungan', 'Senioritas', 'Pengucilan', 'Intimidasi', 'Diskriminasi', 'Tekanan akademik', 'Konflik sosial', 'Lainnya', 'Belum tahu'],

  followUps: [
    { value: 'contact', label: 'Aku ingin dihubungi pendamping', hint: 'Simulasi saja. Tidak ada pendamping yang benar-benar akan menghubungimu.' },
    { value: 'share', label: 'Aku hanya ingin menyampaikan cerita', hint: 'Tulis atau rekam sedikit saja, sebanyak yang kamu mau.' },
    { value: 'info', label: 'Aku ingin melihat informasi bantuan terlebih dahulu', hint: 'Kamu akan dibawa ke Pusat Bantuan. Ceritamu tetap ada selama tab ini terbuka.' }
  ],

  /* days: 0 = Minggu ... 6 = Sabtu */
  mentors: [
    { id: 'nara', name: 'Nara Prameswari', initials: 'NP', faculty: 'Fakultas Psikologi', availability: 'available', interests: ['Perundungan', 'Dukungan emosional'], days: [1, 3], times: ['15.30', '16.30', '19.00'], methods: ['Chat', 'Panggilan suara'], short: 'Senang menemani teman yang ingin bercerita pelan-pelan.', bio: 'Mahasiswa semester 5 (profil rekaan). Terbiasa menjadi pendengar di kegiatan kemahasiswaan dan percaya bahwa tidak semua cerita perlu langsung diberi solusi.' },
    { id: 'bagas', name: 'Bagas Wicaksono', initials: 'BW', faculty: 'Fakultas Teknik', availability: 'available', interests: ['Senioritas', 'Konflik sosial'], days: [2, 4], times: ['16.00', '18.30', '19.30'], methods: ['Chat', 'Tatap muka'], short: 'Memahami dinamika angkatan dan organisasi di kampus.', bio: 'Mahasiswa semester 7 (profil rekaan). Pernah aktif di himpunan dan tertarik membangun budaya kaderisasi yang saling menghargai.' },
    { id: 'salsa', name: 'Salsabila Ramadhani', initials: 'SR', faculty: 'Fakultas Ilmu Sosial dan Ilmu Politik', availability: 'limited', interests: ['Diskriminasi', 'Pengucilan'], days: [5, 6], times: ['09.00', '10.30', '13.30'], methods: ['Panggilan video', 'Chat'], short: 'Peduli pada ruang pertemanan yang inklusif.', bio: 'Mahasiswa semester 5 (profil rekaan). Tertarik pada isu keberagaman dan bagaimana setiap orang bisa merasa punya tempat.' },
    { id: 'dimas', name: 'Dimas Aryaputra', initials: 'DA', faculty: 'Fakultas Sains dan Matematika', availability: 'available', interests: ['Tekanan akademik', 'Dukungan emosional'], days: [1, 4, 6], times: ['10.00', '14.00', '20.00'], methods: ['Panggilan suara', 'Chat'], short: 'Teman ngobrol soal beban kuliah dan tugas akhir.', bio: 'Mahasiswa semester 7 (profil rekaan). Menemani teman menata napas dan prioritas ketika perkuliahan terasa terlalu penuh.' },
    { id: 'maria', name: 'Maria Anindita', initials: 'MA', faculty: 'Fakultas Ilmu Budaya', availability: 'limited', interests: ['Pengucilan', 'Perundungan'], days: [2, 5], times: ['13.00', '15.00'], methods: ['Tatap muka', 'Panggilan video'], short: 'Pendengar yang tenang dan tidak terburu-buru.', bio: 'Mahasiswa semester 3 (profil rekaan). Suka menulis jurnal dan percaya setiap orang berhak menentukan kapan ia siap bercerita.' },
    { id: 'rizky', name: 'Rizky Maulana', initials: 'RM', faculty: 'Fakultas Hukum', availability: 'unavailable', interests: ['Intimidasi', 'Senioritas'], days: [3], times: ['16.00'], methods: ['Chat'], short: 'Tertarik membantu teman memahami pilihan yang tersedia.', bio: 'Mahasiswa semester 7 (profil rekaan). Sedang tidak menerima pengajuan sesi untuk sementara.' }
  ],

  availability: {
    available: { label: 'Tersedia', cls: 'tag-ok' },
    limited: { label: 'Slot terbatas', cls: 'tag-warn' },
    unavailable: { label: 'Sedang tidak tersedia', cls: 'tag-off' }
  },

  dayNames: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],

  mentorLimits: [
    'Pendamping adalah sesama mahasiswa, bukan psikolog, konselor, atau tenaga profesional.',
    'Tidak memberikan diagnosis, terapi, atau nasihat hukum.',
    'Tidak menangani keadaan darurat dan tidak siaga 24 jam.',
    'Dapat menyarankan layanan profesional atau kanal resmi bila situasinya membutuhkan.',
    'Kerahasiaan memiliki batas, terutama jika ada risiko terhadap keselamatan.'
  ],

  helpCheckedOn: '1 Desember 2026',

  helpGroups: [
    {
      id: 'konseling', title: 'Konseling dan Dukungan Profesional', intro: 'Untuk pendampingan oleh pihak yang berwenang dan profesional.',
      services: [
        { id: 'upt', icon: 'heart-handshake', name: 'UPT LKDPDEM UNDIP', verified: true, category: 'Konseling',
          desc: 'Unit Pelaksana Teknis Layanan Konsultasi, Disabilitas, Penegakan Disiplin dan Etika Mahasiswa.',
          contacts: [
            { icon: 'phone', text: 'Hotline/WhatsApp 0811-2500-5757', href: 'https://wa.me/6281125005757' },
            { icon: 'send', text: 'uptyanmas@live.undip.ac.id', href: 'mailto:uptyanmas@live.undip.ac.id' },
            { icon: 'map-pin', text: 'Gedung SA-MWA Lantai 1 (belakang), Tembalang' }
          ],
          url: 'https://konselingmahasiswa.undip.ac.id/',
          steps: ['Buka website resmi UPT atau hubungi hotline.', 'Isi formulir "Registrasi Konseling" yang tersedia di website.', 'Tunggu konfirmasi jadwal dari petugas.', 'Hadiri sesi. Tanyakan sejak awal tentang jadwal, biaya, dan kerahasiaan.'],
          note: 'Alur di atas adalah ringkasan. Jam layanan dan prosedur dapat berubah, jadi pastikan langsung kepada UPT. Sumber publik lain mencantumkan alamat email yang berbeda; alamat di sini diambil dari website UPT.' },
        { id: 'bkm', icon: 'users', name: 'Badan Konsultasi Mahasiswa (BKM)', verified: false, category: 'Konseling',
          desc: 'Layanan konsultasi mahasiswa yang disebut dalam laman universitas. Beberapa fakultas juga memiliki badan konseling sendiri.',
          contacts: [], url: 'https://undip.ac.id/?p=35394',
          steps: ['Tanyakan ke bagian kemahasiswaan fakultasmu apakah tersedia badan konseling fakultas.', 'Konfirmasi lokasi, jadwal, dan cara mendaftar.', 'Jika belum ada jawaban, hubungi UPT LKDPDEM.'],
          note: 'Status, kontak langsung, dan prosedur BKM saat ini belum dapat dipastikan, sehingga nomor kontaknya tidak dicantumkan.' }
      ]
    },
    {
      id: 'pelaporan', title: 'Pelaporan dan Perlindungan', intro: 'Melapor adalah pilihanmu. Kenali dulu kanalnya, tanpa harus langsung memutuskan.',
      services: [
        { id: 'satgas', icon: 'shield-check', name: 'Satgas PPK UNDIP', verified: false, category: 'Pelaporan',
          desc: 'Satuan Tugas Pencegahan dan Penanganan Kekerasan di lingkungan perguruan tinggi.',
          contacts: [{ icon: 'globe', text: 'Instagram @satgasppksundip' }],
          url: 'https://www.instagram.com/satgasppksundip/', urlLabel: 'Kunjungi Instagram',
          steps: ['Catat apa yang terjadi (waktu, tempat, pihak terkait) bila kamu merasa sanggup, dan simpan bukti di tempat aman.', 'Hubungi Satgas melalui kanal yang sudah kamu pastikan resmi.', 'Tanyakan alur verifikasi, perlindungan pelapor, dan pendampingan.', 'Kamu boleh meminta ditemani orang tepercaya.'],
          note: 'Gambaran umum, bukan prosedur resmi. Akun tersebut memakai nama lama (PPKS); pastikan kanal pelaporan terbaru melalui universitas.' },
        { id: 'etik', icon: 'flag', name: 'Penegakan Disiplin dan Etika Mahasiswa', verified: true, category: 'Kanal resmi kampus',
          desc: 'Bidang di UPT LKDPDEM yang berkaitan dengan peraturan etika dan disiplin mahasiswa.',
          contacts: [{ icon: 'phone', text: 'Hotline UPT 0811-2500-5757', href: 'https://wa.me/6281125005757' }],
          url: 'https://konselingmahasiswa.undip.ac.id/index.php/penegakan-disiplin-dan-etika-mahasiswa/',
          steps: ['Baca peraturan etika mahasiswa di website resmi.', 'Hubungi UPT untuk menanyakan alur pengaduan yang sesuai.', 'Pastikan kanal yang tepat jika kasusmu termasuk ranah Satgas.'],
          note: 'RUANG PULIH tidak meneruskan laporan apa pun ke kampus.' },
        { id: 'undip', icon: 'globe', name: 'Website Resmi Universitas Diponegoro', verified: true, category: 'Kanal resmi kampus',
          desc: 'Rujukan untuk memeriksa pengumuman, unit layanan, dan kontak terbaru universitas.',
          contacts: [], url: 'https://undip.ac.id/',
          steps: ['Cari halaman layanan mahasiswa.', 'Cocokkan kontak yang kamu temukan di tempat lain dengan informasi resmi.'],
          note: 'Gunakan untuk memverifikasi informasi sebelum mengirim data pribadi.' }
      ]
    },
    {
      id: 'segera', title: 'Bantuan Segera', intro: 'Jika keselamatanmu terancam, jangan menunggu pendamping sebaya. Dahulukan rasa aman.',
      services: [
        { id: 'aman', icon: 'map-pin', name: 'Cari tempat yang aman', category: 'Langkah segera',
          desc: 'Pindah ke tempat ramai atau ke dekat orang yang kamu percaya.',
          contacts: [], steps: ['Menjauh dari orang atau situasi yang mengancam bila memungkinkan.', 'Menuju tempat terang dan ramai, misalnya pos keamanan atau ruang dengan petugas.', 'Beri tahu seseorang di mana kamu berada.', 'Jika terluka, segera cari pertolongan medis.'] },
        { id: 'percaya', icon: 'hand-heart', name: 'Hubungi orang tepercaya', category: 'Langkah segera',
          desc: 'Teman, keluarga, dosen wali, atau siapa pun yang membuatmu merasa aman.',
          contacts: [], steps: ['Pilih satu orang yang bisa dihubungi sekarang.', 'Kalimat singkat sudah cukup: "Aku sedang tidak aman, bisa temani aku?"', 'Minta ia tetap tersambung atau datang menemanimu.'] },
        { id: 'darurat', icon: 'siren', name: 'Panggilan Darurat 112', verified: true, category: 'Layanan darurat',
          desc: 'Nomor darurat terpadu. Di Kota Semarang beroperasi 24 jam dan bebas pulsa. Untuk polisi, hubungi 110.',
          contacts: [{ icon: 'phone-call', text: '112 — darurat', href: 'tel:112' }, { icon: 'phone-call', text: '110 — Kepolisian', href: 'tel:110' }],
          steps: ['Sebutkan lokasimu terlebih dahulu.', 'Jelaskan singkat apa yang terjadi.', 'Ikuti arahan petugas.'], note: 'Ketersediaan 112 berbeda di tiap daerah.' },
        { id: 'healing', icon: 'phone-call', name: 'Healing119.id (Kemenkes RI)', verified: true, category: 'Krisis kesehatan jiwa',
          desc: 'Dukungan psikologis awal saat krisis, termasuk ketika muncul pikiran menyakiti diri.',
          contacts: [{ icon: 'phone-call', text: '119 ekstensi 8', href: 'tel:119' }],
          url: 'https://www.healing119.id/',
          steps: ['Telepon 119 lalu pilih ekstensi 8, atau gunakan menu di website.', 'Bisa terjadi antrean. Jika dalam bahaya langsung, hubungi 112 atau pergi ke fasilitas kesehatan terdekat.'] }
      ]
    }
  ],

  articleCategories: ['Understand Bullying', 'Healthy Boundaries', 'Campus Culture', 'Emotional Support', 'Find Help'],

  articles: [
    { id: 'mengenal-bullying', img: 1, category: 'Understand Bullying', minutes: 4, title: 'Mengenal Bullying di Lingkungan Kampus',
      excerpt: 'Perundungan tidak selalu berbentuk fisik. Kenali bentuk-bentuknya yang sering dianggap biasa.',
      body: [
        ['p', 'Bullying atau perundungan adalah perilaku menyakiti yang disengaja, cenderung berulang, dan terjadi dalam relasi yang tidak seimbang. Ketidakseimbangan itu bisa berasal dari angkatan, jabatan organisasi, popularitas, atau jumlah orang.'],
        ['h', 'Bentuk yang sering muncul'],
        ['ul', ['Verbal: ejekan, julukan merendahkan, atau ancaman.', 'Sosial: sengaja mengucilkan atau menyebarkan rumor.', 'Fisik: mendorong, memukul, atau merusak barang.', 'Daring: mempermalukan lewat grup percakapan atau media sosial.']],
        ['h', '"Cuma bercanda"'],
        ['p', 'Candaan yang sehat bisa dinikmati semua pihak dan berhenti ketika ada yang keberatan. Jika seseorang terus menjadi sasaran, merasa takut, atau tidak punya ruang untuk menolak, situasinya patut ditanggapi serius.'],
        ['h', 'Yang bisa dilakukan'],
        ['p', 'Mencatat kejadian, menyimpan bukti, dan bercerita kepada orang tepercaya dapat membantu. Kamu tidak harus langsung melapor. Perundungan bukan kesalahan orang yang mengalaminya.']
      ] },
    { id: 'senioritas', img: 2, category: 'Campus Culture', minutes: 5, title: 'Memahami Senioritas yang Sehat dan Tidak Sehat',
      excerpt: 'Pengalaman bisa menjadi bekal berbagi, bukan alasan untuk menekan.',
      body: [
        ['p', 'Perbedaan angkatan adalah hal wajar. Yang perlu diperhatikan adalah bagaimana perbedaan itu digunakan: untuk membimbing atau untuk menguasai.'],
        ['h', 'Ciri relasi yang sehat'],
        ['ul', ['Senior berbagi informasi dan membuka ruang bertanya.', 'Partisipasi bersifat sukarela dan boleh ditolak tanpa balasan.', 'Kritik membahas perilaku, bukan merendahkan pribadi.']],
        ['h', 'Tanda yang perlu diwaspadai'],
        ['ul', ['Perintah yang mempermalukan atau membahayakan.', 'Ancaman dikucilkan bila tidak menurut.', 'Kewajiban memberi uang, barang, atau mengerjakan tugas pribadi.', 'Permintaan merahasiakan kejadian dari pihak lain.']],
        ['p', 'Tradisi tidak membenarkan kekerasan atau intimidasi. Jika ragu, ceritakan situasinya kepada orang di luar lingkaran tersebut untuk mendapat sudut pandang lain.']
      ] },
    { id: 'batasan-pribadi', img: 3, category: 'Healthy Boundaries', minutes: 4, title: 'Mengenali Batasan Pribadi',
      excerpt: 'Batasan membantu kita menjaga diri sekaligus menghargai orang lain.',
      body: [
        ['p', 'Batasan pribadi adalah garis tentang apa yang terasa nyaman dan tidak bagi dirimu: soal waktu, tubuh, informasi pribadi, uang, maupun emosi.'],
        ['h', 'Mendengarkan sinyal diri'],
        ['p', 'Rasa tegang, terpaksa, atau menyesal setelah mengiyakan sesuatu bisa menjadi petunjuk bahwa ada batas yang terlewati.'],
        ['h', 'Menyampaikan dengan jelas'],
        ['ul', ['"Aku tidak nyaman dipanggil seperti itu."', '"Aku tidak bisa hadir malam ini."', '"Aku belum siap membahasnya."']],
        ['p', 'Kamu tidak selalu wajib memberi alasan panjang. Bila menyampaikan batas terasa berbahaya, utamakan keselamatan dan minta bantuan. Tanggung jawab menghormati batas ada pada semua orang.']
      ] },
    { id: 'mendukung-teman', img: 4, category: 'Emotional Support', minutes: 5, title: 'Cara Mendukung Teman yang Mengalami Perundungan',
      excerpt: 'Kehadiran yang tenang sering lebih berarti daripada nasihat yang terburu-buru.',
      body: [
        ['p', 'Ketika teman bercerita, kamu tidak perlu memiliki semua jawaban. Dengarkan, percayai bahwa pengalamannya penting baginya, dan biarkan ia menentukan ritmenya.'],
        ['h', 'Yang membantu'],
        ['ul', ['"Terima kasih sudah cerita ke aku."', '"Itu bukan salahmu."', '"Apa yang kamu butuhkan sekarang?"', 'Menawarkan untuk menemani ke layanan bantuan.']],
        ['h', 'Yang sebaiknya dihindari'],
        ['ul', ['Menyalahkan atau membandingkan pengalaman.', 'Memaksa melapor.', 'Menyebarkan cerita tanpa izin.', 'Mengonfrontasi pelaku tanpa persetujuan dan pertimbangan keamanan.']],
        ['p', 'Jika ada risiko keselamatan, cari bantuan segera walaupun temanmu ragu, dan beri tahu dia dengan jujur. Jaga juga dirimu: mendukung orang lain bisa melelahkan.']
      ] },
    { id: 'belum-siap', img: 5, category: 'Emotional Support', minutes: 3, title: 'Mengapa Tidak Semua Orang Siap untuk Bercerita?',
      excerpt: 'Diam bukan berarti tidak terjadi apa-apa. Setiap orang punya waktunya sendiri.',
      body: [
        ['p', 'Ada banyak alasan seseorang memilih diam: takut tidak dipercaya, khawatir akan dampaknya, merasa malu, atau belum menemukan kata yang tepat.'],
        ['h', 'Tidak harus sekaligus'],
        ['p', 'Bercerita bisa dimulai dari hal kecil, misalnya hanya mengatakan bahwa minggu ini terasa berat. Menulis untuk diri sendiri juga boleh menjadi langkah awal.'],
        ['h', 'Sebagai pendengar'],
        ['ul', ['Beri tahu bahwa kamu ada, tanpa mendesak.', 'Hargai jawaban "belum dulu".', 'Tetap ajak melakukan hal-hal biasa bersama.']],
        ['p', 'Memegang kendali atas kapan dan kepada siapa bercerita adalah hakmu.']
      ] },
    { id: 'bantuan-profesional', img: 6, category: 'Find Help', minutes: 4, title: 'Kapan Saatnya Mencari Bantuan Profesional?',
      excerpt: 'Kamu tidak perlu menunggu keadaan menjadi sangat berat untuk meminta bantuan.',
      body: [
        ['p', 'Dukungan teman sangat berarti, tetapi ada situasi yang membutuhkan keahlian psikolog, konselor, atau tenaga kesehatan.'],
        ['h', 'Pertimbangkan mencari bantuan bila'],
        ['ul', ['Perasaan berat berlangsung berminggu-minggu.', 'Tidur, makan, kuliah, atau hubungan mulai terganggu.', 'Kamu terus merasa takut atau tidak aman.', 'Kamu ingin ditemani memproses pengalaman yang menyakitkan.']],
        ['h', 'Segera cari pertolongan'],
        ['p', 'Jika ada pikiran untuk menyakiti diri atau orang lain, atau keselamatan sedang terancam, hubungi layanan darurat atau datangi fasilitas kesehatan terdekat. Jangan menunggu.'],
        ['p', 'Daftar ini bukan alat diagnosis. Jika ragu, bertanya kepada layanan konseling adalah langkah yang wajar.']
      ] }
  ],

  privacy: [
    ['Tujuan penggunaan data', 'Hanya untuk memperagakan alur prototype: ringkasan konfirmasi, daftar simulasi di dashboard, dan preferensimu.'],
    ['Jenis data', 'Di memori tab: nama samaran, kategori, isi cerita, rekaman suara, mood, dan catatan sesi. Di sessionStorage: nomor simulasi, tanggal, status, jadwal dummy (pendamping, tanggal, jam, metode), serta preferensi.'],
    ['Akses terhadap cerita', 'Website ini tidak mengirim cerita ke server, pendamping, atau kampus. Orang yang dapat melihat layar atau perangkatmu, serta perangkat lunak atau ekstensi di peramban, tetap mungkin melihatnya.'],
    ['Batas kerahasiaan', 'Kami tidak menjanjikan kerahasiaan mutlak. Pada layanan pendampingan sungguhan, informasi dapat perlu diteruskan jika ada risiko serius terhadap keselamatan atau kewajiban hukum.'],
    ['Masa penyimpanan', 'Isi cerita dan audio hilang saat halaman dimuat ulang atau tab ditutup. Data sessionStorage umumnya terhapus saat sesi tab berakhir, meskipun fitur pemulihan sesi pada peramban dapat memunculkannya kembali.'],
    ['Penghapusan data', 'Gunakan tombol "Hapus data simulasi" di Dashboard > Pengaturan. Tombol Keluar Cepat tidak menghapus riwayat peramban atau data yang tersimpan.'],
    ['Kondisi darurat', 'Tidak ada yang memantau website ini. Jika keselamatanmu terancam, hubungi 112, 110, atau orang tepercaya sekarang.'],
    ['Layanan pihak ketiga', 'Font dimuat dari Google Fonts dan foto dari Unsplash, sehingga peramban terhubung ke server keduanya (isi cerita tidak ikut terkirim). Penyedia hosting juga dapat mencatat log akses standar.']
  ],

  faqs: [
    ['Apakah RUANG PULIH gratis?', 'Ya, prototype ini dapat digunakan tanpa biaya. Untuk layanan di luar RUANG PULIH, pastikan ketentuan biayanya langsung kepada penyedia layanan.'],
    ['Apakah harus menggunakan nama asli?', 'Tidak. Kamu bisa anonim atau memakai nama samaran. Kami tidak meminta NIM, nomor telepon, atau identitas lengkap.'],
    ['Apakah cerita saya diketahui orang lain?', 'Pada prototype ini cerita tidak dikirim ke mana pun dan hanya berada di memori tab. Namun siapa pun yang melihat layar atau perangkatmu bisa membacanya, jadi kami tidak menjanjikan kerahasiaan mutlak. Gunakan cerita fiktif saat mencoba.'],
    ['Apakah pendamping adalah psikolog?', 'Bukan. Pendamping adalah sesama mahasiswa yang memberi dukungan awal. Mereka tidak mendiagnosis atau memberi terapi. Profil yang ditampilkan adalah data simulasi.'],
    ['Apakah saya wajib membuat laporan?', 'Tidak. Bercerita tidak sama dengan melapor, dan RUANG PULIH bukan kanal pengaduan resmi. Jika ingin melapor, lihat bagian Pelaporan di Pusat Bantuan. Dalam kondisi yang mengancam keselamatan, layanan terkait mungkin perlu mengambil tindakan.'],
    ['Apakah saya bisa membatalkan sesi?', 'Bisa. Buka Dashboard > Jadwal Pendampingan, lalu pilih "Batalkan sesi" pada jadwal simulasi.'],
    ['Bagaimana jika saya membutuhkan bantuan segera?', 'Jangan menunggu pendamping. Cari tempat aman, hubungi orang tepercaya, dan hubungi 112 (darurat), 110 (polisi), atau 119 ekstensi 8 untuk krisis kesehatan jiwa.']
  ]
};
