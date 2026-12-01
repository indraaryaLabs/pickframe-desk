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
    Free: { id: 'free', description: 'Untuk mulai mencatat sesi dan kirim galeri.', limits: [5, 5, 5, 150, 1], prices: null, highlight: 'Booking online, galeri, invoice, dan laporan' },
    Pro: { id: 'freelance', description: 'Untuk fotografer yang bekerja sendiri.', limits: [50, 50, 250, 1500, 1], prices: { 1: 89000, 3: 239000, 12: 890000 }, highlight: 'PickFrame Select, kontrak digital, pengingat email, dan merek studio' },
    Studio: { id: 'studio', description: 'Untuk studio dengan tim kecil.', limits: [150, 150, 750, 3000, 3], prices: { 1: 149000, 3: 399000, 12: 1490000 }, highlight: 'Pembagian peran, penugasan, antrean edit, dan QC' },
    Agensi: { id: 'agency', description: 'Untuk wisuda, acara besar, dan volume tinggi.', limits: [500, 500, 2500, 3000, 5], prices: { 1: 299000, 3: 799000, 12: 2990000 }, highlight: 'Mode acara, penugasan massal, dan laporan tim. Bisa ditambah hingga 10 orang' },
  };
  const durations = [1, 3, 12];
  const number = (value) => new Intl.NumberFormat('id-ID').format(value);
  const rupiah = (value) => 'Rp' + number(value);
  const quota = { packages: { 10: 35000, 30: 89000 }, days: 90, documents: 5 };
  const planLine = (name) => {
    const plan = plans[name];
    const [projects, galleries, documents] = plan.limits.map(number);
    const price = plan.prices ? rupiah(plan.prices[1]) + '/bulan' : 'gratis';
    return `*${name}* · ${price}\n${projects} proyek, ${galleries} galeri, dan ${documents} ${name === 'Free' ? 'invoice' : 'dokumen'} per bulan.`;
  };

  return { links, plans, durations, number, rupiah, quota, planLine };
})();

const deskContent = (() => {
  const { links, plans, durations, rupiah, quota, planLine } = product;
  const trial = () => `Bisa dicoba gratis, Kak. Mulai uji coba dari workspace untuk memakai fitur dan kuota Pro selama 7 hari. Sekali per studio, tanpa kartu atau perpanjangan otomatis. Setelah selesai, Kakak bisa tetap pakai Free.\n\n${links.workspace}`;
  const catalog = () => `Ini pilihan paketnya, Kak.\n\n${Object.keys(plans).map(planLine).join('\n\n')}\n\nAda pilihan 1, 3, atau 12 bulan. Rinciannya ada di ${links.pricing}`;
  const recommend = () => 'Biar bisa saya sarankan paket yang pas, biasanya ada berapa proyek dalam sebulan? Dikerjakan sendiri atau bareng tim, Kak?';
  const planDetails = (name) => `${planLine(name)}\n${plans[name].highlight}.\n\n${durations.map((months) => `${months} bulan: ${rupiah(plans[name].prices[months])}`).join('\n')}\n\nKalau sudah pilih durasi, kabari saya di sini, Kak. Saya konfirmasi total dan kirim tujuan transfernya.`;
  const pay = (name, months) => {
    const knownPlan = Object.hasOwn(plans, name) && plans[name].prices;
    const price = knownPlan ? plans[name].prices[months] : null;
    const start = price ? `Untuk ${name} ${months} bulan, harga publiknya ${rupiah(price)}.` : 'Pembayaran PickFrame sementara lewat transfer Mandiri, Kak.';
    return `${start} Boleh kirim email akun PickFrame dan ${price ? 'konfirmasi paketnya' : 'paket serta durasi yang diinginkan'}? Saya cek totalnya dulu, lalu kirim detail rekening Mandiri di chat ini. Setelah dana masuk, saya kirim kode aktivasi.`;
  };
  const pending = () => 'Kalau sudah transfer, boleh kirim nominal, waktu, dan nomor referensi transfernya, Kak? Saya cek dana masuk dulu, lalu kabari di sini.';
  const failedPayment = () => 'Kalau saldo sudah terpotong, tunggu saya cek dulu sebelum transfer ulang, Kak. Boleh kirim nominal, waktu bayar, dan nomor referensinya?';
  const confirmed = () => 'Dananya sudah masuk, Kak. Saya siapkan kode sesuai pesanan dan akan kirim lewat chat ini.';
  const activation = () => `Masuk ke akun pemilik studio yang ingin dipakai, lalu klik penanda paket di kanan atas. Di Paket Anda, masukkan kode yang kami kirim dan pilih Aktifkan. Satu kode hanya bisa dipakai sekali. Kalau ada kendala, kabari pesan yang muncul.\n\n${links.quota}`;
  const legacy = () => `Pelanggan lama yang memenuhi syarat tetap mendapat harga lama saat memperpanjang paket yang sama sampai 30 November 2027. Boleh kirim email akun dan durasinya, Kak? Saya cek total sebelum Kakak transfer.\n\n${links.pricing}`;
  const quotaText = () => `Kalau lagi banyak sesi, Kakak bisa tambah kuota tanpa ganti paket. Pilih +10 proyek (${rupiah(quota.packages[10])}) atau +30 proyek (${rupiah(quota.packages[30])}). Setiap kuota mencakup 1 proyek, 1 galeri, dan ${quota.documents} dokumen. Berlaku ${quota.days} hari sejak kode ditebus dan dipakai setelah jatah bulanan habis. Paket Free juga bisa beli.\n\nPilih jumlahnya dan kirim email akun di chat ini, ya. Saya siapkan detail transfer. Setelah dananya masuk, saya kirim kode khusus kuota.`;
  const quotaOrder = (size) => `Untuk +${size} proyek, totalnya ${rupiah(quota.packages[size])}. Kuotanya juga mencakup ${size} galeri dan ${product.number(size * quota.documents)} dokumen. Boleh kirim email akun studio, Kak? Saya kirim tujuan transfer Mandiri di chat ini, lalu kirim kode kuota setelah dananya masuk.`;
  const quotaStatus = () => 'Sudah menebus kode di Paket Anda, Kak? Kalau sudah, cek sisa kuota dan tanggal berlakunya di bagian Kuota tambahan. Kalau kode belum diterima, kirim nomor referensi transfernya supaya saya cek.';
  const refund = () => 'Untuk paket berbayar pertama, pengajuan refund bisa disampaikan dalam 14 hari kalender sejak aktivasi. Boleh kirim email akun dan nomor transaksinya? Saya cek dulu. Jika refund disetujui, akses berbayar berakhir dan data tetap bisa dilihat atau diekspor.';
  const upgrade = () => 'Boleh info paket yang sedang aktif, paket tujuan, dan email akunnya, Kak? Saya cek pilihan pindah paket dan totalnya dulu. Tunggu hasil pengecekan sebelum bayar supaya tidak ada transaksi ganda.';
  const expired = () => `Langganan berhenti saat masa aktif habis dan tidak diperpanjang otomatis. Proyek dan pilihan foto yang sudah ada tetap bisa dilihat atau diekspor. Kalau ingin lanjut, buka akun dan pilih paketnya kembali.\n\n${links.pricing}`;
  const selectIntro = () => `PickFrame Select mencocokkan nama foto pilihan klien dengan file RAW atau JPG di perangkat Kakak. Buka Select dari workspace, tempel daftar nama file, lalu pilih folder sumber. Setelah hasilnya dicek, pilih cara menyimpannya. Fitur ini tersedia selama trial atau dengan paket berbayar.\n\n${links.workspace}`;
  const selectOutput = () => 'Kalau mau salin langsung, pilih folder tujuan. Kalau ingin satu arsip, pilih ZIP. Untuk hasil yang berisi 1–10 file, tersedia juga unduh satu per satu. File RAW/JPG yang cocok dan XMP yang disertakan ikut dibawa sebagai file asli. Kalau browser tidak mendukung simpan ke folder, pakai ZIP.';
  const selectMissing = () => 'Coba pilih folder yang berisi file asli, Kak. Cek juga apakah nama dasarnya masih sama dengan nama foto pilihan klien. Misalnya IMG_1520.JPG bisa cocok dengan IMG_1520.CR3. Kalau foto diganti nama setelah diunggah, pilih daftar atau folder dengan nama yang sesuai. Kirim contoh satu nama yang gagal kalau masih belum ketemu.';
  const gallery = () => `Buka proyek, buat galeri, lalu tempel link folder Google Drive yang berisi foto. Pastikan folder bisa dibuka oleh siapa pun yang memiliki link, lalu kirim tautan galeri PickFrame ke klien. Klien bisa memilih dari HP tanpa membuat akun. Hasil pilihannya masuk ke proyek.\n\n${links.guide}`;
  const evidence = () => 'Boleh kirim bagian yang bermasalah, langkah terakhir sebelum muncul kendala, serta perangkat dan browser yang dipakai? Kalau kirim tangkapan layar, tutup data klien atau informasi pribadi yang tidak diperlukan.';
  const invoice = () => 'Kalau yang Kakak maksud invoice untuk klien studio, buka proyek lalu pilih dokumen yang dibutuhkan: invoice DP, pelunasan, penuh, atau kuitansi. Kalau yang dimaksud bukti langganan PickFrame, kirim nomor transaksinya supaya bisa saya cek.';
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
      choice('Minta daftar paket', 'Free, Pro, Studio, dan Agensi', catalog, 'pickPlan', { icon: 'layers' }),
      choice('Minta rekomendasi', 'Sesuaikan dengan jumlah proyek dan anggota tim', recommend, 'recommend', { icon: 'users' }),
      choice('Ingin coba gratis', 'Free dan uji coba Pro 7 hari', trial, 'free', { icon: 'clock' }),
      choice('Butuh kuota tambahan', 'Tambah jatah tanpa pindah paket', quotaText, 'quota', { icon: 'plus' }),
      choice('Perpanjang dengan harga lama', 'Untuk pelanggan yang memenuhi syarat', legacy, 'purchase', { icon: 'tag' }),
    ] },
    billing: { title: 'Pembayaran dan aktivasi', description: 'Siapkan balasan untuk transfer Mandiri, konfirmasi, atau penebusan kode.', items: [
      choice('Cara bayar atau perpanjang', 'Konfirmasi pesanan sebelum kirim rekening', () => pay(), 'purchase', { icon: 'card' }),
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
      choice('Booking online', 'Bagikan halaman booking studio', () => `Buka pengaturan booking di workspace, siapkan paket jasa dan jadwalnya, lalu bagikan tautan booking studio ke pelanggan. Detail pengaturannya ada di panduan ini.\n\n${links.guide}`, 'support', { icon: 'calendar' }),
    ] },
    follow: { title: 'Tindak lanjut dan masukan', description: 'Bantu pelanggan melanjutkan dari pesan terakhir.', items: [
      choice('Belum ada kabar', 'Tanyakan apakah masih perlu bantuan', followup, 'followUp', { icon: 'clock' }),
      choice('Menyampaikan masukan', 'Minta contoh saat fitur itu dibutuhkan', feedback, 'feedback', { icon: 'chat' }),
      choice('Kendala sudah selesai', 'Tutup percakapan', close, 'done', { icon: 'check' }),
      choice('Balasan terlambat', 'Lanjutkan dari pertanyaan terakhir', () => 'Maaf baru sempat membalas, Kak. Apakah pertanyaan yang tadi masih perlu dibantu?', 'followUp', { icon: 'chat' }),
    ] },
  };

  const nodes = {
    pickPlan: { title: 'Paket mana yang diminati?', items: [...['Pro', 'Studio', 'Agensi'].map(planChoice), choice('Free', 'Mulai gratis atau aktifkan trial', trial, 'free'), choice('Masih membandingkan', 'Tanyakan kebutuhan', recommend, 'recommend')] },
    recommend: { title: 'Bagaimana cara kerja pelanggan?', items: [planChoice('Pro'), planChoice('Studio'), planChoice('Agensi'), choice('Baru mau mencoba', 'Mulai dengan Free atau trial', trial, 'free'), choice('Belum tahu jumlah proyeknya', 'Beri waktu untuk melihat paket', () => `Boleh mulai dari Free dulu, Kak. Kalau nanti butuh kapasitas atau fitur tambahan, bandingkan paketnya di sini.\n\n${links.pricing}`, 'done')] },
    purchase: (context) => ({ title: 'Apa langkah berikutnya?', items: [
      ...(context.plan ? durations.map((months) => choice(months + ' bulan', rupiah(plans[context.plan].prices[months]), () => pay(context.plan, months), 'paymentCheck')) : [choice('Pilih paket dan durasi', 'Lihat semua paket', catalog, 'pickPlan')]),
      choice('Butuh bantuan transfer', 'Konfirmasi total dan tujuan transfer', () => pay(context.plan), 'paymentCheck'),
      choice('Mau pertimbangkan dulu', 'Tutup tanpa mendesak', () => `Silakan dipertimbangkan dulu, Kak. Kalau mau lihat lagi isi paketnya, ini link harganya.\n\n${links.pricing}`),
    ] }),
    free: { title: 'Bantu mulai dari Free', items: [
      choice('Minta link daftar', 'Buka workspace PickFrame', () => `Daftar atau masuk dari sini, Kak. Free bisa langsung dipakai untuk 5 proyek, 5 galeri, dan 5 invoice per bulan.\n\n${links.workspace}`),
      choice('Tanya cara mulai trial', 'Uji coba Pro selama 7 hari', trial),
    ] },
    quota: { title: 'Tindak lanjut kuota tambahan', items: [
      ...Object.keys(quota.packages).map((size) => choice('Tambah ' + size + ' proyek', rupiah(quota.packages[size]) + ' sekali bayar', () => quotaOrder(Number(size)), 'paymentCheck')),
      choice('Sudah bayar, kuota belum masuk', 'Cek status pembayaran dan sisa kuota', quotaStatus, 'support'),
      choice('Opsi tambah kuota tidak tampil', 'Pastikan akun pemilik studio', () => 'Coba masuk dengan akun pemilik studio dan buka Paket Anda. Kalau bagian Kuota tambahan masih tidak terlihat, boleh kirim tangkapan layarnya? Tutup informasi pribadi sebelum dikirim, ya.', 'support'),
    ] },
    paymentCheck: { title: 'Tindak lanjut pembayaran', items: [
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
      choice('Select tidak bisa dibuka', 'Masuk lewat workspace dan cek paket', selectIntro, 'support'),
      choice('Perlu bantuan lain', 'Minta detail perangkat dan langkah', evidence, 'support'),
    ] },
    gallery: { title: 'Apa kendala galerinya?', items: [
      choice('Foto tidak tampil', 'Cek akses folder dan link', () => 'Coba buka link folder Drive lewat jendela penyamaran, Kak. Kalau masih diminta login, ubah akses folder ke “Siapa saja yang memiliki link”. Setelah itu cek kembali galeri PickFrame.', 'support'),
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
    template('Langganan', 'Coba Pro 7 hari', 'Cara mulai trial dari workspace', trial, 'clock'),
    template('Langganan', 'Rekomendasi paket', 'Tanya volume kerja dan jumlah anggota', recommend, 'users'),
    template('Langganan', 'Harga pelanggan lama', 'Perpanjangan paket yang sama', legacy, 'tag'),
    template('Langganan', 'Tambah kuota', 'Harga +10 dan +30 proyek', quotaText, 'plus'),
    template('Langganan', 'Kuota tambahan belum masuk', 'Cara cek sisa kuota dan status pembayaran', quotaStatus, 'clock'),
    template('Langganan', 'Masa aktif habis', 'Perpanjangan dan akses data lama', expired, 'clock'),
    template('Pembayaran', 'Cara transfer Mandiri', 'Konfirmasi pesanan dan total sebelum mengirim rekening', () => pay(), 'card'),
    template('Pembayaran', 'Cek transfer Mandiri', 'Minta nominal, waktu, dan referensi transfer', pending, 'clock'),
    template('Pembayaran', 'Transfer sudah masuk', 'Konfirmasi setelah dana terlihat di mutasi', confirmed, 'check'),
    template('Pembayaran', 'Pembayaran gagal', 'Cek transaksi sebelum bayar lagi', failedPayment, 'alert'),
    template('Pembayaran', 'Tebus kode aktivasi', 'Untuk kode resmi yang sudah diterbitkan', activation, 'key'),
    template('Pembayaran', 'Refund paket pertama', 'Ketentuan 14 hari kalender', refund, 'file'),
    template('Pembayaran', 'Ganti paket', 'Cek paket awal dan paket tujuan', upgrade, 'layers'),
    template('Penggunaan', 'Buat galeri pilihan', 'Folder Drive sampai tautan klien', gallery, 'image'),
    template('Penggunaan', 'Mulai PickFrame Select', 'Dari hasil pilihan ke file lokal', selectIntro, 'folder'),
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

  return { choices, nodes, templates, quotaText };
})();
