'use strict';

const product = (() => {
  const base = 'https://pickframe.satuarah.click';
  const links = {
    workspace: base + '/dashboard/orders',
    pricing: base + '/pricing',
    guide: base + '/guide',
    select: 'https://select-pickframe.satuarah.click/',
    quota: base + '/dashboard?langganan=perpanjang',
    whatsapp: 'https://wa.me/6281240266543',
  };
  const plans = {
    Free: {
      id: 'free',
      description: 'Untuk mulai mencatat sesi dan kirim galeri.',
      limits: [5, 5, 5, 150, 1],
      prices: null,
      features: [
        'Halaman booking online, data klien dan paket jasa, catatan pembayaran, laporan, serta ekspor ke buku Excel baru.',
        'Klien bisa memilih foto dari galeri Google Drive lewat HP tanpa akun. Galeri Free terbuka 30 hari dan menampilkan merek PickFrame.',
      ],
    },
    Pro: {
      id: 'freelance',
      description: 'Untuk fotografer yang bekerja sendiri.',
      limits: [50, 50, 250, 1500, 1],
      prices: { 1: 89000, 3: 239000, 12: 890000 },
      features: [
        'Semua fitur Free, ditambah PickFrame Select, kontrak digital, dan pengingat tagihan klien otomatis lewat email.',
        'Invoice dan kuitansi bisa diekspor ke PDF, PNG, atau JPG. Galeri berbayar tidak ditutup otomatis setelah 30 hari.',
        'Galeri dan dokumen bisa memakai identitas studio. Atribusi kecil “Powered by PickFrame” tetap tampil.',
      ],
    },
    Studio: {
      id: 'studio',
      description: 'Untuk studio yang membagi pekerjaan ke tim kecil.',
      limits: [150, 150, 750, 3000, 3],
      prices: { 1: 149000, 3: 399000, 12: 1490000 },
      features: [
        'Semua fitur Pro, ditambah peran admin, fotografer, dan editor. Brief bisa dibagikan lewat email atau WhatsApp.',
        'Bisa menangani sesi bersamaan, antrean edit, pemeriksaan hasil sebelum diserahkan (QC), dan rekap fee tim.',
        'Bisa memperbarui buku Excel yang sudah ada.',
      ],
    },
    Agensi: {
      id: 'agency',
      description: 'Untuk vendor wisuda, acara besar, atau studio bervolume tinggi.',
      limits: [500, 500, 2500, 3000, 5],
      prices: { 1: 299000, 3: 799000, 12: 2990000 },
      features: [
        'Semua fitur Studio, ditambah mode acara, penugasan banyak sesi sekaligus, dan laporan kinerja per anggota.',
      ],
    },
  };
  const durations = [1, 3, 12];
  const number = (value) => new Intl.NumberFormat('id-ID').format(value);
  const rupiah = (value) => 'Rp' + number(value);
  const quota = { packages: { 10: 35000, 30: 89000 }, days: 90, documents: 5 };
  const agencySeats = { max: 10, prices: { 1: 39000, 3: 105000, 12: 390000 } };
  const trialDays = 7;
  const refundDays = 14;
  const legacy = { eligibleBefore: '26 November 2026', until: '30 November 2027', maxExpiredDays: 60 };
  const priceLine = (prices) => durations.map((months) => `${months} bln ${rupiah(prices[months])}`).join(' | ');
  const seatsLabel = (seats) => seats === 1 ? '1 orang, untuk pemilik studio' : `${seats} orang (pemilik + ${seats - 1} anggota)`;

  return { links, plans, durations, number, rupiah, quota, agencySeats, trialDays, refundDays, legacy, priceLine, seatsLabel };
})();

const deskContent = (() => {
  const { links, plans, durations, number, rupiah, quota, agencySeats, trialDays, refundDays, legacy, priceLine, seatsLabel } = product;
  const periodNote = 'Paket 12 bulan aktif selama 12 bulan dengan harga setara 10 kali harga bulanan. Perpanjangan dilakukan manual.';
  const trial = () => `Masuk sebagai pemilik studio, buka *Paket Anda*, lalu pilih *Mulai uji coba ${trialDays} hari* jika tombolnya tersedia. Masa coba dimulai saat tombol ditekan dan mencakup fitur serta kuota Pro. Uji coba hanya sekali per studio, tanpa kartu. Setelah habis, akun kembali ke Free tanpa tagihan otomatis. Data dan tautan klien yang sudah dibuat tetap tersedia.\n\n${links.workspace}`;
  const planBlock = (name) => {
    const { description, limits, prices, features } = plans[name];
    const [projects, galleries, documents, photos, seats] = limits;
    const docLabel = name === 'Free' ? 'invoice' : 'dokumen terbit';
    const lines = [
      `*${name}*\n${description}`,
      prices ? `*Harga total* · ${priceLine(prices)}` : '*Gratis* · tanpa biaya langganan',
      `*Jatah per bulan* · ${number(projects)} proyek, ${number(galleries)} galeri, ${number(documents)} ${docLabel}.`,
      `*Kapasitas* · hingga ${number(photos)} foto per galeri. Untuk ${seatsLabel(seats)}.`,
      ...features.map((feature) => '• ' + feature),
    ];
    if (name === 'Agensi') {
      lines.push(`• Bisa ditambah hingga ${agencySeats.max} orang. Harga per anggota tambahan · ${priceLine(agencySeats.prices)}. Konfirmasi total dan cara aktivasi kursinya sebelum transfer.`);
    }
    return lines.join('\n');
  };
  const catalog = () => [
    '*Katalog paket PickFrame*\nHarga di bawah adalah total untuk durasi yang dipilih. Jatah proyek, galeri, dan dokumen dihitung per bulan, termasuk pada paket 3 dan 12 bulan.',
    ...Object.keys(plans).map(planBlock),
    `*Uji coba dan kuota tambahan*\nCoba Pro ${trialDays} hari, sekali per studio yang memenuhi syarat. Setelah trial, akun kembali ke Free tanpa tagihan otomatis. Semua paket bisa menambah kuota +10 proyek (${rupiah(quota.packages[10])}) atau +30 proyek (${rupiah(quota.packages[30])}). Kuota tambahan berlaku ${quota.days} hari sejak kode ditebus.`,
    `*Cara pesan*\n${periodNote} Pelanggan lama bisa punya harga berbeda untuk perpanjangan paket yang sama. Untuk pembayaran sementara, balas dengan paket, durasi, dan email akun PickFrame. Saya konfirmasi total dan kirim rekening Mandiri lewat WhatsApp ini. Kode aktivasi dikirim setelah dana masuk.\n\nHalaman harga resmi\n${links.pricing}`,
  ].join('\n\n');
  const recommend = () => 'Biasanya ada berapa proyek dalam sebulan, berapa foto dalam satu galeri, dan berapa orang yang perlu akses termasuk pemilik, Kak? Dari situ saya bisa bantu pilih paket.';
  const planDetails = (name) => {
    const next = name === 'Free'
      ? `Silakan daftar atau masuk dari tautan ini. Jika tersedia, Kakak juga bisa mencoba Pro ${trialDays} hari dari menu Paket Anda.\n\n${links.workspace}`
      : `${periodNote} Kalau sudah pilih durasi, kirim email akun dan durasinya. Saya cek total lalu kirim detail transfer Mandiri lewat chat ini.`;
    return `${planBlock(name)}\n\n${next}`;
  };
  const pay = (name, months) => {
    const price = Object.hasOwn(plans, name) ? plans[name].prices?.[months] : null;
    const order = price ? `${name} ${months} bulan, harga standar ${rupiah(price)} untuk seluruh durasi` : name ? `durasi yang diinginkan untuk ${name}` : 'paket dan durasi yang diinginkan';
    const confirm = price ? `Boleh konfirmasi pesanan ${order} dan kirim email akun PickFrame?` : `Boleh kirim email akun PickFrame dan ${order}?`;
    return `${confirm}\n\nPembayaran sementara lewat transfer Mandiri. Tunggu konfirmasi total dan detail rekening resmi dari saya di chat ini. Setelah transfer, kirim nominal, waktu, dan nomor referensi bila ada. Saya kirim satu kode aktivasi setelah dana terlihat masuk.`;
  };
  const transferDetails = () => [
    'Silakan transfer sesuai nominal yang sudah kita sepakati di chat ini.',
    '*Bank Mandiri*\n*Nomor rekening* 1620004549881\n*Nama penerima* INDRA ARYA SELAMET P',
    'Sebelum transfer, cocokkan nama penerima di aplikasi bank. Setelah transfer, kirim email akun PickFrame, nominal, waktu transfer, dan nomor referensi jika ada. Saya kirim kode langganan atau kuota sesuai pesanan setelah dana masuk.',
  ].join('\n\n');
  const pending = () => 'Boleh kirim email akun PickFrame, nominal, tanggal dan jam transfer, serta nomor referensi kalau ada? Saya cocokkan dengan mutasi Mandiri. Sambil menunggu konfirmasi, jangan transfer lagi, ya.';
  const failedPayment = () => 'Cek status transfer di aplikasi bank, Kak. Kalau saldo sudah terpotong, tahan dulu pembayaran ulang. Kirim nominal, tanggal dan jam, serta nomor referensi jika ada supaya bisa saya cocokkan dengan mutasi.';
  const confirmed = () => 'Dananya sudah masuk, Kak. Saya siapkan kode sesuai pesanan dan kirim lewat chat ini. Paket atau kuota berlaku sesuai jenis kode setelah Kakak menebusnya.';
  const activation = () => `Pastikan sudah masuk sebagai pemilik studio tujuan. Buka *Paket Anda* dari penanda paket di kanan atas atau lewat tautan di bawah. Masukkan kode yang kami kirim, lalu tekan *Aktifkan*. Satu kode hanya bisa dipakai sekali. Cek nama paket dan tanggal berakhir, atau sisa kuota jika yang dibeli adalah tambahan kuota. Kalau muncul pesan gagal, kirim tulisan pesannya saja.\n\n${links.quota}`;
  const legacyText = () => `Jika Kakak sudah berlangganan sebelum ${legacy.eligibleBefore}, harga dan batas lama bisa berlaku untuk perpanjangan paket yang sama sampai ${legacy.until}. Paket harus masih aktif atau berakhir kurang dari ${legacy.maxExpiredDays} hari yang lalu. Kirim email akun, paket lama, dan durasi yang diinginkan. Saya cek kelayakan dan totalnya sebelum transfer.\n\n${links.pricing}`;
  const renewal = () => 'Untuk perpanjangan paket yang sama saat masih aktif, masa baru ditambahkan setelah tanggal berakhir sekarang. Jika paket sudah habis, masa baru dimulai saat kode ditebus. Boleh kirim email akun, nama paket, dan durasi yang ingin ditambah? Saya cek status serta total sebelum transfer.';
  const extraSeats = () => `Paket Agensi standar mencakup ${seatsLabel(plans.Agensi.limits[4])}. Kapasitas bisa ditambah sampai ${agencySeats.max} orang. Harga per anggota tambahan · ${priceLine(agencySeats.prices)}.\n\nKalau mau tambah anggota, kirim email pemilik studio, jumlah orang yang ingin ditambahkan, dan durasinya. Saya cek total serta cara aktivasi kursi sebelum transfer, ya.`;
  const quotaText = () => `Kalau lagi banyak sesi, kuota bisa ditambah di semua paket, termasuk Free.\n\n${Object.keys(quota.packages).map((size) => `• +${size} proyek, +${size} galeri, dan +${number(size * quota.documents)} dokumen · ${rupiah(quota.packages[size])}`).join('\n')}\n\nBayar sekali. Kuota berlaku ${quota.days} hari sejak kode ditebus dan dipakai setelah jatah bulanan untuk masing-masing jenis habis. Kirim jumlah kuota yang diinginkan dan email akun studio lewat WhatsApp ini. Saya kirim rekening Mandiri setelah total dikonfirmasi, lalu kirim kode kuota setelah dana masuk.`;
  const quotaOrder = (size) => `Untuk +${size} proyek, totalnya ${rupiah(quota.packages[size])}. Kuotanya juga mencakup ${size} galeri dan ${number(size * quota.documents)} dokumen. Berlaku ${quota.days} hari sejak kode ditebus. Boleh kirim email akun studio? Saya kirim tujuan transfer Mandiri di chat ini, lalu kirim kode kuota setelah dana masuk.`;
  const quotaStatus = () => 'Kalau kode kuota sudah ditebus, buka Paket Anda dan cek sisa kuota serta tanggal berlakunya. Kalau kode belum diterima setelah transfer, kirim nominal, waktu, dan nomor referensi supaya saya cek. Kalau kode ditolak, kirim pesan kesalahan yang muncul dengan bagian kode ditutup.';
  const quotaUsage = () => 'Jatah proyek, galeri, dan dokumen dihitung terpisah tiap bulan. Menyimpan sesi memakai 1 proyek. Menghubungkan Drive ke proyek itu memakai 1 galeri. Jika membuat galeri tanpa sesi, PickFrame membuat proyek sekaligus dan memakai 1 proyek serta 1 galeri. Menghapus proyek atau galeri tidak mengembalikan jatah.';
  const refund = () => `Untuk pembelian paket berbayar pertama, pengajuan refund bisa dikirim dalam ${refundDays} hari kalender sejak aktivasi. Boleh kirim email akun, paket, tanggal aktivasi, dan referensi pembayaran? Saya cek kelayakannya dulu. Jika refund disetujui, akses berbayar berakhir dan data tetap bisa dilihat atau diekspor.`;
  const upgrade = () => 'Kalau berganti paket saat paket lama masih aktif, PickFrame mengonversi sisa masa aktif berdasarkan harga bulanan paket lama dan paket tujuan. Durasi baru ditambahkan setelah hasil konversi. Kirim email akun, paket aktif, paket tujuan, dan durasi yang diinginkan, ya. Saya bantu cek perkiraan masa aktif dan totalnya sebelum transfer.';
  const expired = () => `Saat langganan habis, akun kembali ke Free tanpa perpanjangan otomatis. Data dan tautan klien yang sudah dibuat tetap tersedia sesuai masa aktif galerinya. Proyek, galeri, dan invoice baru mengikuti jatah Free. Untuk perpanjangan sementara via Mandiri, balas dengan paket, durasi, dan email akun. Saya konfirmasi total sebelum transfer.\n\n${links.pricing}`;
  const selectIntro = () => `Buka proyek yang sudah menerima pilihan klien, lalu klik *Buka di Select*. Kalau daftar namanya belum terbawa, tempel nama file pilihan secara manual. Pilih folder sumber di perangkat yang berisi RAW, JPG, atau XMP, lalu periksa hasil pencocokan. File diproses di perangkat. Select tersedia selama uji coba Pro aktif atau dengan paket berbayar.\n\n${links.workspace}`;
  const selectAccess = () => `Masuk ke PickFrame dan cek apakah trial Pro atau paket berbayar masih aktif. Buka proyek yang sudah menerima pilihan klien, lalu klik *Buka di Select*. Jika tab tidak muncul, cek apakah browser memblokir pop-up PickFrame. Kalau tetap gagal, kirim tulisan pesan yang tampil.\n\n${links.workspace}`;
  const selectOutput = () => [
    '• *Buat folder hasil* menyalin file yang cocok ke lokasi yang dipilih. Opsi ini tergantung dukungan browser dan cara memilih folder sumber.',
    '• *Unduh sebagai ZIP* membuat arsip salinan file asli. Klik *Ekspor pilihan*, tunggu, lalu klik *Unduh ZIP*. Ekstrak sebelum impor ke Lightroom.',
    '• *Unduh file satu per satu* muncul untuk hasil 1–10 file siap ekspor, termasuk XMP. Setelah klik *Ekspor pilihan*, klik nama tiap file yang ingin diunduh.',
    'File tetap dalam format asal. XMP ikut jika ada yang cocok dan mode ekspor menyertakannya.',
  ].join('\n\n');
  const selectMissing = () => 'Cek folder sumber dan nama dasar file. Misalnya IMG_1520.JPG bisa cocok dengan IMG_1520.CR3, tetapi IMG_1520-edit.JPG punya nama dasar berbeda. Kalau muncul “RAW tidak ada” dan Kakak hanya perlu JPG, coba mode *File apa pun*. Kalau hasilnya “Ambigu”, pilih subfolder sesi yang tepat atau pilih file secara langsung.';
  const gallery = () => `Buka proyek dan buat galeri dari link folder Google Drive yang berisi foto. Uji dulu link folder di jendela samaran agar tahu apakah folder bisa dibuka tanpa masuk akun. Untuk folder yang memang boleh dibagikan, set akses sebagai “Siapa saja yang memiliki link”. Setelah foto tampil, bagikan tautan galeri PickFrame ke klien. Klien bisa memilih tanpa akun dan hasilnya masuk ke proyek.\n\n${links.guide}`;
  const galleryDuration = () => 'Galeri yang dibuat di Free terbuka 30 hari. Galeri paket berbayar tidak ditutup otomatis pada hari ke-30. Foto sumber tetap di Google Drive. Kalau akses Drive dicabut atau foto sumber dipindah, cek lagi apakah koleksinya masih tampil lewat tautan galeri.';
  const evidence = () => 'Boleh kirim bagian yang bermasalah, langkah terakhir, pesan yang muncul, serta perangkat dan browser yang dipakai? Kalau mengirim tangkapan layar, tutup data klien, kata sandi, OTP, dan kode aktivasi.';
  const invoice = () => 'Untuk tagihan klien studio, buka proyek dan buat invoice DP, pelunasan, atau penuh sesuai tagihannya. Untuk bukti pembayaran klien, pilih kuitansi setelah pembayaran dicatat. Kalau yang dimaksud bukti pembayaran langganan PickFrame, kirim email akun dan referensi transfer agar saya bisa cek transaksinya.';
  const booking = () => `Di workspace, buka pengaturan halaman booking. Siapkan paket jasa yang ingin ditampilkan, cek jadwal dan pengaturan pemesanan, lalu uji tautan sebagai klien sebelum dibagikan. Setelah klien mengirim permintaan, buka workspace untuk meninjau pemesanannya.\n\n${links.guide}`;
  const supportWait = () => 'Terima kasih, detailnya sudah saya terima. Saya cek dari langkah yang Kakak kirim. Nanti saya kabari di sini setelah ada hasil.';
  const supportFixed = () => 'Boleh coba lagi dari langkah yang tadi bermasalah, Kak? Kalau masih muncul pesan yang sama, kabari tulisannya supaya saya bisa lanjut cek.';
  const feedback = () => 'Makasih sudah kasih masukan, Kak. Boleh ceritakan biasanya Kakak sedang mengerjakan apa saat butuh fitur itu? Biar kami bisa lihat bagian mana yang paling membantu kalau diperbaiki.';
  const feedbackClose = () => 'Makasih, sudah saya catat beserta contoh alurnya. Kalau nanti ada perkembangan terkait masukan ini, saya kabari.';
  const followup = () => 'Halo, Kak. Saya mau menanyakan apakah masih ada yang ingin dibahas soal PickFrame? Kalau masih menimbang paket atau mau coba Free dulu, tidak apa-apa.';
  const close = () => 'Sama-sama, Kak. Kalau nanti ada pertanyaan saat pakai PickFrame, tinggal balas chat ini.';

  const choice = (label, hint, reply, next = 'done', options = {}) => ({ label, hint, reply, next, ...options });
  const planChoice = (name) => choice(name, plans[name].description, () => planDetails(name), 'purchase', { plan: name });
  const choices = {
    packages: { title: 'Apa yang ditanyakan pelanggan?', items: [
      choice('Minta daftar paket', 'Rincian harga, jatah, fitur, dan cara pesan', catalog, 'pickPlan', { icon: 'layers' }),
      choice('Minta rekomendasi', 'Sesuaikan dengan jumlah proyek dan anggota tim', recommend, 'recommend', { icon: 'users' }),
      choice('Ingin coba gratis', 'Free dan uji coba Pro 7 hari', trial, 'free', { icon: 'clock' }),
      choice('Butuh kuota tambahan', 'Tambah jatah tanpa pindah paket', quotaText, 'quota', { icon: 'plus' }),
      choice('Tanya cara hitung jatah', 'Jatah proyek, galeri, dan dokumen dihitung terpisah', quotaUsage, 'quota', { icon: 'help' }),
      choice('Perpanjang dengan harga lama', 'Cek syarat dan tanggal paket berakhir', legacyText, 'purchase', { icon: 'tag' }),
    ] },
    billing: { title: 'Pembayaran dan aktivasi', description: 'Siapkan balasan untuk transfer Mandiri, konfirmasi, atau penebusan kode.', items: [
      choice('Cara bayar atau perpanjang', 'Konfirmasi pesanan sebelum kirim rekening', () => pay(), 'purchase', { icon: 'card' }),
      choice('Kirim detail rekening Mandiri', 'Setelah pesanan dan nominal disepakati', transferDetails, 'paymentCheck', { icon: 'card' }),
      choice('Masih aktif dan ingin memperpanjang', 'Jelaskan penambahan masa aktif untuk paket yang sama', renewal, 'purchase', { icon: 'clock' }),
      choice('Sudah bayar, belum aktif', 'Minta detail untuk memeriksa status', pending, 'paymentCheck', { icon: 'clock' }),
      choice('Pembayaran gagal', 'Periksa status sebelum mencoba lagi', failedPayment, 'paymentCheck', { icon: 'alert' }),
      choice('Punya kode aktivasi', 'Tebus lewat penanda paket di akun', activation, 'activation', { icon: 'key' }),
      choice('Refund atau ubah paket', 'Pilih berdasarkan permintaan pelanggan', null, 'policy', { icon: 'file' }),
      choice('Minta invoice atau kuitansi', 'Bedakan dokumen klien dan bukti langganan', invoice, 'support', { icon: 'file' }),
    ] },
    help: { title: 'Bantuan penggunaan', description: 'Pilih bagian produk yang sedang digunakan pelanggan.', items: [
      choice('Galeri pilihan foto', 'Folder Google Drive sampai hasil pilihan klien', gallery, 'gallery', { icon: 'image' }),
      choice('PickFrame Select', 'Cocokkan hasil pilihan dengan RAW, JPG, atau XMP', selectIntro, 'select', { icon: 'folder' }),
      choice('Masuk akun atau kendala lain', 'Kumpulkan detail sebelum cek', evidence, 'support', { icon: 'help' }),
      choice('Invoice dan kuitansi', 'Dokumen dari proyek studio', invoice, 'support', { icon: 'file' }),
      choice('Booking online', 'Siapkan dan uji tautan booking studio', booking, 'support', { icon: 'calendar' }),
    ] },
    follow: { title: 'Tindak lanjut dan masukan', description: 'Bantu pelanggan melanjutkan dari pesan terakhir.', items: [
      choice('Belum ada kabar', 'Tanyakan apakah masih perlu bantuan', followup, 'followUp', { icon: 'clock' }),
      choice('Menyampaikan masukan', 'Minta contoh saat fitur itu dibutuhkan', feedback, 'feedback', { icon: 'chat' }),
      choice('Kendala sudah selesai', 'Tutup percakapan', close, 'done', { icon: 'check' }),
      choice('Balasan terlambat', 'Lanjutkan dari pertanyaan terakhir', () => 'Maaf baru sempat membalas, Kak. Apakah pertanyaan yang tadi masih perlu dibantu?', 'followUp', { icon: 'chat' }),
    ] },
  };

  const nodes = {
    pickPlan: { title: 'Paket mana yang diminati?', items: [...['Pro', 'Studio', 'Agensi'].map(planChoice), choice('Free', 'Jatah gratis dan cara mulai', () => planDetails('Free'), 'free'), choice('Masih membandingkan', 'Tanyakan kebutuhan', recommend, 'recommend')] },
    recommend: { title: 'Bagaimana cara kerja pelanggan?', items: [planChoice('Pro'), planChoice('Studio'), planChoice('Agensi'), choice('Baru mau mencoba', 'Mulai dengan Free atau trial', trial, 'free'), choice('Belum tahu jumlah proyeknya', 'Beri waktu untuk melihat paket', () => `Boleh mulai dari Free dulu, Kak. Kalau nanti butuh kapasitas atau fitur tambahan, bandingkan paketnya di sini.\n\n${links.pricing}`, 'done')] },
    purchase: (context) => ({ title: 'Apa langkah berikutnya?', items: [
      ...(context.plan ? durations.map((months) => choice(months + ' bulan', 'Total standar ' + rupiah(plans[context.plan].prices[months]), () => pay(context.plan, months), 'paymentCheck')) : [choice('Pilih paket dan durasi', 'Lihat semua paket', catalog, 'pickPlan')]),
      ...(context.plan === 'Agensi' ? [choice('Butuh lebih dari 5 orang', 'Cek harga dan aktivasi kursi tambahan', extraSeats, 'support')] : []),
      choice('Butuh bantuan transfer', 'Konfirmasi total dan tujuan transfer', () => pay(context.plan), 'paymentCheck'),
      choice('Mau pertimbangkan dulu', 'Tutup tanpa mendesak', () => `Silakan dipertimbangkan dulu, Kak. Kalau mau lihat lagi isi paketnya, ini link harganya.\n\n${links.pricing}`),
    ] }),
    free: { title: 'Bantu mulai dari Free', items: [
      choice('Minta link daftar', 'Buka workspace dan lihat batas Free', () => planDetails('Free')),
      choice('Tanya cara mulai trial', 'Uji coba Pro selama 7 hari', trial),
    ] },
    quota: { title: 'Tindak lanjut kuota tambahan', items: [
      ...Object.keys(quota.packages).map((size) => choice('Tambah ' + size + ' proyek', rupiah(quota.packages[size]) + ' sekali bayar', () => quotaOrder(Number(size)), 'paymentCheck')),
      choice('Sudah bayar, kuota belum masuk', 'Cek status pembayaran dan sisa kuota', quotaStatus, 'support'),
      choice('Opsi tambah kuota tidak tampil', 'Bantu pesan via WhatsApp atau cari tempat menebus kode', () => 'Untuk sementara, pesan kuota lewat WhatsApp ini. Kalau kodenya sudah diterima, masuk sebagai pemilik studio, buka Paket Anda, masukkan kode, lalu pilih Aktifkan. Setelah berhasil, cek sisa kuota di menu yang sama.', 'support'),
    ] },
    paymentCheck: { title: 'Tindak lanjut pembayaran', items: [
      choice('Kirim detail rekening Mandiri', 'Setelah pesanan dan nominal disepakati', transferDetails, 'paymentCheck', { icon: 'card' }),
      choice('Status masih menunggu', 'Minta detail transaksi', pending, 'support'),
      choice('Dana masuk di mutasi Mandiri', 'Konfirmasi dan siapkan kode yang sesuai', confirmed, 'activation'),
      choice('Pembayaran gagal', 'Cek status dan saldo terlebih dahulu', failedPayment),
      choice('Kode siap dikirim', 'Kirim kode terpisah, lalu salin cara menebusnya', activation, 'activation'),
    ] },
    activation: { title: 'Lanjutkan pengecekan kode', items: [
      choice('Kirim cara menebus kode', 'Buka Paket Anda dan pilih Aktifkan', activation),
      choice('Kode gagal dipakai', 'Minta pesan kesalahan tanpa meminta kode', () => 'Boleh kirim pesan kesalahannya dan email akun yang dipakai, Kak? Kalau kirim tangkapan layar, tutup bagian yang menampilkan kode aktivasi.', 'support'),
      choice('Paket sudah aktif', 'Tutup percakapan', close),
    ] },
    policy: { title: 'Apa yang diminta pelanggan?', items: [
      choice('Ajukan refund', 'Cek transaksi dan tanggal aktivasi', refund, 'support'),
      choice('Pindah paket', 'Cek paket lama dan paket tujuan', upgrade, 'support'),
      choice('Batal atau masa aktif habis', 'Jelaskan akses setelah masa aktif berakhir', expired),
    ] },
    select: { title: 'Apa yang ingin dilakukan di Select?', items: [
      choice('Simpan hasil pencocokan', 'Folder tujuan, ZIP, atau unduh satu per satu', selectOutput),
      choice('File tidak ditemukan', 'Cek folder sumber dan nama file', selectMissing, 'support'),
      choice('Select tidak bisa dibuka', 'Cek status paket dan izin pop-up', selectAccess, 'support'),
      choice('Perlu bantuan lain', 'Minta detail perangkat dan langkah', evidence, 'support'),
    ] },
    gallery: { title: 'Apa kendala galerinya?', items: [
      choice('Foto tidak tampil', 'Cek izin folder Drive yang dibagikan', () => 'Coba buka link folder Drive di jendela samaran, Kak. Jika masih diminta login, cek apakah izin link sudah sesuai untuk folder yang boleh dibagikan. Setelah akses Drive benar, buka ulang galeri PickFrame. Kalau masih kosong, kirim pesan kesalahannya.', 'support'),
      choice('Tanya masa berlaku galeri', 'Bedakan galeri Free dan galeri paket berbayar', galleryDuration),
      choice('Mau pakai hasil pilihan', 'Buka Select dari workspace', selectIntro, 'select'),
    ] },
    support: { title: 'Setelah pelanggan memberikan detail', items: [
      choice('Detail sudah diterima', 'Beri tahu bahwa pengecekan sedang berjalan', supportWait, 'resolution'),
      choice('Masih perlu detail', 'Tanyakan perangkat dan langkah', evidence, 'resolution'),
      choice('Sudah ada hasil pengecekan', 'Pilih tindak lanjut yang sesuai', null, 'resolution'),
    ] },
    resolution: { title: 'Hasil pengecekan', items: [
      choice('Pelanggan bisa coba ulang', 'Minta verifikasi dari sisi pelanggan', supportFixed),
      choice('Masih ditelusuri', 'Tindak lanjut tanpa menjanjikan waktu perbaikan', supportWait),
      choice('Sudah selesai', 'Tutup percakapan', close),
    ] },
    followUp: { title: 'Tanggapan pelanggan', items: [
      choice('Minta lihat paket', 'Kirim rincian paket', catalog, 'pickPlan'),
      choice('Butuh waktu', 'Beri ruang, lalu tutup untuk sementara', () => 'Boleh, Kak. Silakan dipertimbangkan dulu. Kalau nanti perlu bantuan, balas saja chat ini.'),
      choice('Ada kendala', 'Minta detail sebelum cek', evidence, 'support'),
    ] },
    feedback: { title: 'Setelah menerima masukan', items: [
      choice('Contohnya sudah jelas', 'Konfirmasi bahwa masukan dicatat', feedbackClose),
      choice('Butuh contoh', 'Tanya pada langkah mana kebutuhan muncul', feedback),
    ] },
    done: { title: 'Tindak lanjut selesai', items: [] },
  };

  const template = (category, title, hint, reply, icon) => ({ category, title, hint, reply, icon });
  const templates = [
    template('Langganan', 'Katalog paket', 'Free, Pro, Studio, dan Agensi', catalog, 'layers'),
    ...Object.keys(plans).map((name) => template('Langganan', 'Rincian paket ' + name, plans[name].description, () => planDetails(name), 'layers')),
    template('Langganan', 'Coba Pro 7 hari', 'Cara mulai trial dari workspace', trial, 'clock'),
    template('Langganan', 'Rekomendasi paket', 'Tanya jumlah proyek, foto per galeri, dan ukuran tim', recommend, 'users'),
    template('Langganan', 'Perpanjang paket aktif', 'Masa baru dihitung setelah tanggal berakhir', renewal, 'clock'),
    template('Langganan', 'Harga pelanggan lama', 'Cek periode, jenis paket, dan status akun', legacyText, 'tag'),
    template('Langganan', 'Kursi tambahan Agensi', 'Harga per orang dan cara konfirmasi aktivasi', extraSeats, 'users'),
    template('Langganan', 'Tambah kuota', 'Harga +10 dan +30 proyek', quotaText, 'plus'),
    template('Langganan', 'Cara hitung jatah', 'Jatah proyek, galeri, dan dokumen', quotaUsage, 'help'),
    template('Langganan', 'Kuota tambahan belum masuk', 'Cara cek sisa kuota dan status pembayaran', quotaStatus, 'clock'),
    template('Langganan', 'Masa aktif habis', 'Perpanjangan dan akses data lama', expired, 'clock'),
    template('Pembayaran', 'Cara transfer Mandiri', 'Konfirmasi pesanan dan total sebelum mengirim rekening', () => pay(), 'card'),
    template('Pembayaran', 'Detail rekening Mandiri', 'Nomor rekening dan nama penerima untuk pesanan yang sudah dikonfirmasi', transferDetails, 'card'),
    template('Pembayaran', 'Cek transfer Mandiri', 'Minta nominal, waktu, dan referensi transfer', pending, 'clock'),
    template('Pembayaran', 'Transfer sudah masuk', 'Konfirmasi setelah dana terlihat di mutasi', confirmed, 'check'),
    template('Pembayaran', 'Pembayaran gagal', 'Cek transaksi sebelum bayar lagi', failedPayment, 'alert'),
    template('Pembayaran', 'Tebus kode aktivasi', 'Untuk kode resmi yang sudah diterbitkan', activation, 'key'),
    template('Pembayaran', 'Refund paket pertama', 'Ketentuan 14 hari kalender', refund, 'file'),
    template('Pembayaran', 'Ganti paket', 'Cek paket awal dan paket tujuan', upgrade, 'layers'),
    template('Penggunaan', 'Buat galeri pilihan', 'Folder Drive sampai tautan klien', gallery, 'image'),
    template('Penggunaan', 'Masa berlaku galeri', 'Batas galeri Free dan paket berbayar', galleryDuration, 'clock'),
    template('Penggunaan', 'Bagikan halaman booking', 'Siapkan dan uji tautan sebelum dikirim', booking, 'calendar'),
    template('Penggunaan', 'Mulai PickFrame Select', 'Dari hasil pilihan ke file lokal', selectIntro, 'folder'),
    template('Penggunaan', 'Select tidak bisa dibuka', 'Cek paket, tautan proyek, dan pop-up', selectAccess, 'help'),
    template('Penggunaan', 'Simpan hasil Select', 'Folder, ZIP, dan unduh satu per satu', selectOutput, 'folder'),
    template('Penggunaan', 'File Select belum cocok', 'Cek nama dan folder sumber', selectMissing, 'alert'),
    template('Penggunaan', 'Invoice dan kuitansi', 'Untuk dokumen klien atau langganan', invoice, 'file'),
    template('Dukungan', 'Sapaan awal', 'Undang pelanggan untuk menjelaskan kebutuhannya', () => 'Halo, Kak. Ada yang bisa saya bantu soal PickFrame?', 'chat'),
    template('Dukungan', 'Minta detail kendala', 'Langkah, perangkat, dan browser', evidence, 'help'),
    template('Dukungan', 'Sedang dicek', 'Setelah menerima detail kendala', supportWait, 'clock'),
    template('Dukungan', 'Terima masukan', 'Tanyakan contoh alur pelanggan', feedback, 'chat'),
    template('Dukungan', 'Belum ada kabar', 'Tindak lanjut yang singkat', followup, 'chat'),
    template('Dukungan', 'Tutup percakapan', 'Saat pelanggan sudah terbantu', close, 'check'),
  ];

  return { choices, nodes, templates, catalog, quotaText };
})();
