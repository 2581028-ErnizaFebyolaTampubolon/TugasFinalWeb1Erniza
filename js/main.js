// Dipakai semua halaman selain index.html: menu HP dan pilihan bahasa
    // ---------- Menu HP ----------
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu-utama');
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('hidden');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth < 1200) { menu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); }
    }));

    // ---------- Pilihan bahasa (ID / EN) ----------
    // Kamus Indonesia -> Inggris. Teks yang tidak ada di kamus (nama produk, nama orang) dibiarkan.
    const EN = {
      // Navigasi & umum
      'Lewati ke konten utama': 'Skip to main content', 'Buka menu navigasi': 'Open navigation menu',
      'Beranda': 'Home', 'Tentang': 'About', 'Tentang Kami': 'About Us', 'Produk': 'Products', 'Inovasi': 'Innovation',
      'Keberlanjutan': 'Sustainability', 'Investor': 'Investor', 'Karir': 'Careers', 'Berita Terkini': 'Latest News',
      'Hubungi Kami': 'Contact Us', 'Selengkapnya': 'Read more', 'Bahasa': 'Language',
      'Cari produk': 'Search products', 'Sidomuncul Store (tab baru)': 'Sidomuncul Store (new tab)', '(tab baru)': '(new tab)',
      'Navigasi utama': 'Main navigation', 'Tautan footer': 'Footer links', 'Media sosial': 'Social media', 'Halaman proyek': 'Project pages',
      // Megamenu: Tentang
      'Sekilas Sido Muncul': 'Sido Muncul at a Glance', 'Sejarah': 'History', 'Visi & Misi': 'Vision & Mission',
      'Manajemen': 'Management', 'Laporan Dewan Komisaris': 'Board of Commissioners Report', 'Laporan Direksi': 'Board of Directors Report',
      'Dewan Komisaris': 'Board of Commissioners', 'Direksi': 'Board of Directors', 'Struktur Organisasi': 'Organizational Structure',
      'Struktur Grup': 'Group Structure', 'Entitas Anak': 'Subsidiaries', 'Peluang Usaha': 'Business Opportunities',
      'Penghargaan': 'Awards', 'Sertifikasi': 'Certifications',
      // Megamenu: Inovasi
      'Penelitian & Pengembangan': 'Research & Development', 'Pabrik Kami': 'Our Factories', 'Pabrik Ekstraksi': 'Extraction Plant',
      'Pabrik Produksi Obat Herbal Modern': 'Modern Herbal Medicine Plant', 'Pabrik Produksi Jamu': 'Jamu Production Plant',
      'Pabrik Minuman Serbuk': 'Powdered Beverage Plant', 'Pabrik Minuman Siap Minum': 'Ready-to-Drink Beverage Plant',
      'Pabrik Suplemen': 'Supplement Plant', 'Pabrik Produk Farmasi': 'Pharmaceutical Plant', 'Gudang Penyimpanan': 'Warehouse',
      'Kualitas & Keamanan Produk': 'Product Quality & Safety',
      // Megamenu: Keberlanjutan
      'Laporan Keberlanjutan': 'Sustainability Report', 'Pelestarian Lingkungan': 'Environmental Conservation',
      'Agrowisata': 'Agrotourism', 'Inisiatif CSR': 'CSR Initiatives', 'Pengembangan Masyarakat': 'Community Development',
      'Penciptaan Nilai Sosial': 'Creating Social Value', 'Tata Kelola Perusahaan': 'Corporate Governance',
      'Sekretaris Perusahaan': 'Corporate Secretary', 'Rapat Umum Pemegang Saham': 'General Meeting of Shareholders',
      'Komite Audit': 'Audit Committee', 'Komite Nominasi dan Remunerasi': 'Nomination and Remuneration Committee',
      'Audit Internal': 'Internal Audit', 'Kode Etik': 'Code of Conduct', 'Kebijakan Anti Korupsi': 'Anti-Corruption Policy',
      'Manajemen Risiko': 'Risk Management', 'Pelaporan Pelanggaran': 'Whistleblowing',
      // Megamenu: Investor
      'Beranda IR': 'IR Home', 'Memahami Sido Muncul': 'Understanding Sido Muncul', 'Kenapa Sido Muncul?': 'Why Sido Muncul?',
      'Informasi Perusahaan': 'Corporate Information', 'Lembaga Penunjang Pasar Modal': 'Capital Market Supporting Institutions',
      'Informasi Keuangan': 'Financial Information', 'Laporan Keuangan': 'Financial Statements', 'Ikhtisar Keuangan': 'Financial Highlights',
      'Presentasi Perusahaan': 'Company Presentation', 'Laporan Tahunan': 'Annual Report', 'Prospektus': 'Prospectus',
      'Publikasi Buku': 'Book Publications', 'Berita': 'News', 'Pengumuman Emiten': 'Issuer Announcements',
      'Update Investor & Berita': 'Investor Updates & News', 'Tanya Jawab': 'FAQ', 'Informasi Saham': 'Stock Information',
      'Grafik Interaktif': 'Interactive Chart', 'Harga Historis': 'Historical Price', 'Fundamental Saham': 'Stock Fundamentals',
      'Struktur Pemegang Saham': 'Shareholding Structure', 'Kronologi Pencatatan Saham': 'Share Listing Chronology',
      'Dividen': 'Dividends', 'Permintaan Informasi': 'Information Request', 'Pemberitahuan Email': 'Email Alerts',
      'Pusat Unduhan': 'Download Center', 'Kontak Hubungan Investor': 'Investor Relations Contact',
      // Megamenu: Karir & Berita
      'Lowongan Pekerjaan': 'Job Vacancies', 'Bekerja di Sido Muncul': 'Working at Sido Muncul',
      'Siaran Pers': 'Press Releases', 'Anda & Kesehatan': 'You & Health',
      // Banner
      'Sido Muncul – Jamu dan Herbal Indonesia': 'Sido Muncul – Indonesian Jamu and Herbal Products',
      'Banner utama': 'Main banner', 'Slide sebelumnya': 'Previous slide', 'Slide berikutnya': 'Next slide',
      'Pilih slide banner': 'Choose banner slide',
      'Bahan-bahan alami': 'Natural ingredients', 'Untuk Kesehatan yang Lebih Baik': 'For Better Health',
      'Proper Emas KLHK Lengkapi Pencapaian Sido Muncul di 2020': 'KLHK Gold PROPER Completes Sido Muncul\'s Achievements in 2020',
      'Sido Muncul menerima penghargaan PROPER 2020 kategori Emas dari Kementerian Lingkungan Hidup dan Kehutanan (KLHK)...': 'Sido Muncul received the 2020 Gold PROPER award from the Ministry of Environment and Forestry (KLHK)...',
      'Membantu Pencernaan & Daya Tahan Tubuh': 'Supports Digestion & Immunity',
      'Pola makan dan sistem pencernaan dapat mempengaruhi daya tahan tubuh Anda': 'Your diet and digestive system can affect your immunity',
      'Nutrisi Olahraga': 'Sports Nutrition',
      'Energi, vitamin, dan mineral untuk meningkatkan stamina saat berolahraga': 'Energy, vitamins and minerals to boost stamina while exercising',
      'Tingkatkan Kualitas Hidup Anda': 'Improve Your Quality of Life', 'Dengan suplemen terbaik dari alam': 'With the best supplements from nature',
      'Segarkan Hari Anda': 'Refresh Your Day',
      'Memberikan kehangatan, menjaga daya tahan tubuh sehingga tubuh terjaga dan segar sepanjang hari': 'Brings warmth and supports immunity so your body stays fit and fresh all day',
      'Aneka bumbu dan rempah alami Indonesia': 'A variety of natural Indonesian herbs and spices',
      'Taman tanaman obat yang hijau dan asri': 'A lush green medicinal plant garden',
      'Jamu tradisional Indonesia dalam gelas beserta bahan-bahannya': 'Traditional Indonesian jamu in glasses with its ingredients',
      'Warga berolahraga lari pagi di stadion': 'People jogging in the morning at a stadium',
      'Jamu dan rempah segar sebagai suplemen alami': 'Jamu and fresh spices as natural supplements',
      'Segelas wedang jahe hangat': 'A glass of warm ginger drink (wedang jahe)',
      // Dari petani hingga produksi
      'Dari Petani hingga Produksi': 'From Farm to Production', 'Tahap sebelumnya': 'Previous step', 'Tahap berikutnya': 'Next step',
      'Pilih tahap produksi': 'Choose production step', 'Mitra Kami': 'Our Partners',
      'Kami percaya bahwa bahan-bahan alami dapat menjaga kesehatan dengan baik.': 'We believe that natural ingredients can keep you healthy.',
      'Kami bekerja sama dengan petani lokal untuk memasok bahan baku kami secara baik, adil, dan sinambung.': 'We work with local farmers to supply our raw materials in a good, fair and sustainable way.',
      'Laboratorium Kami': 'Our Laboratory',
      'Kami menguji kualitas bahan baku produk di laboratorium yang memenuhi standar ISO 17025.': 'We test the quality of our raw materials in a laboratory that meets the ISO 17025 standard.',
      'Kami memastikan bahan yang kami gunakan bebas dari pestisida dan cemaran lainnya sebelum diolah.': 'We make sure our ingredients are free of pesticides and other contaminants before processing.',
      'Proses Ekstraksi': 'Extraction Process',
      'Kami memanfaatkan daun, bunga, kulit kayu, akar, biji, dan buah dari tanaman obat menggunakan metode yang terstandarisasi.': 'We use leaves, flowers, bark, roots, seeds and fruits of medicinal plants with standardized methods.',
      'Ekstrak ini dimanfaatkan dalam produk makanan, minuman, obat-obatan, nutraseutikal, kosmetik, dan pertanian.': 'These extracts are used in food, beverages, medicines, nutraceuticals, cosmetics and agriculture.',
      'Proses Produksi': 'Production Process',
      'Pabrik kami telah memenuhi sertifikasi ISO dan CPOB dengan kapasitas produksi sebesar 100 juta sachet produk per bulan.': 'Our factory is ISO and GMP certified with a production capacity of 100 million sachets per month.',
      'Kendali Mutu Kami': 'Our Quality Control',
      'Kami selalu memastikan bahwa produk yang kami hasilkan telah memenuhi standar mutu tertinggi.': 'We always make sure our products meet the highest quality standards.',
      'Komitmen Kami': 'Our Commitment',
      'Kami berkomitmen untuk membuat produk yang aman dan berkualitas. Semua produk kami telah memiliki izin edar dari BPOM dan sertifikasi halal MUI.': 'We are committed to making safe, high-quality products. All our products are registered with BPOM and certified halal by MUI.',
      'Petani meninjau ladang kunyit': 'Farmers inspecting a turmeric field', 'Petugas laboratorium sedang memipet sampel': 'A lab worker pipetting a sample',
      'Mesin ekstraksi di pusat produksi herbal': 'An extraction machine at a herbal production center',
      'Tim peneliti bekerja di laboratorium produksi': 'A research team working in a production laboratory',
      'Rimpang jahe segar hasil seleksi mutu': 'Fresh ginger rhizomes after quality selection', 'Jamu beras kencur dalam botol': 'Bottled beras kencur jamu',
      // Investor
      'Hubungan Investor': 'Investor Relations', 'Menciptakan Nilai bagi Pemegang Saham': 'Creating Value for Shareholders',
      'Harga Saham': 'Share Price', '(turun)': '(down)', 'turun': 'down',
      'Data contoh untuk latihan, bukan harga terkini.': 'Sample data for practice, not the current price.',
      'Laporan Bulanan Registrasi Pemegang Efek': 'Monthly Report on Securities Holder Registration',
      'Penyampaian Laporan Keuangan Interim yang Tidak Diaudit': 'Submission of Unaudited Interim Financial Statements',
      'Update Investor': 'Investor Updates',
      'Sido Muncul: Menjaga Kualitas Pertumbuhan dan Return di Tengah Normalisasi Ekonomi Global': 'Sido Muncul: Maintaining Quality Growth and Returns Amid Global Economic Normalization',
      'Sido Muncul: Mempertahankan Pertumbuhan Berkelanjutan dan Efisiensi Operasional': 'Sido Muncul: Sustaining Growth and Operational Efficiency',
      // Keberlanjutan
      'Mengurangi dampak kegiatan usaha Perusahaan terhadap lingkungan': 'Reducing the environmental impact of the Company\'s business activities',
      'Bisnis yang Inklusif': 'Inclusive Business',
      'Mendukung keterlibatan petani dalam rantai pasok serta berkontribusi dalam pembangunan sosial ekonomi di sekitar kami': 'Supporting farmer involvement in the supply chain and contributing to socio-economic development around us',
      'Kesejahteraan Pegawai': 'Employee Welfare', 'Menjunjung tinggi HAM dan meningkatkan kesejahteraan pegawai': 'Upholding human rights and improving employee welfare',
      'Produk Berintegritas': 'Products with Integrity', 'Menyediakan produk berkualitas tinggi, aman, dan sehat': 'Providing high-quality, safe and healthy products',
      'Pengadaan Berkelanjutan': 'Sustainable Procurement',
      'Menjamin pengadaan yang berkelanjutan dan bertanggung jawab di seluruh rantai pasok': 'Ensuring sustainable and responsible procurement across the supply chain',
      // Produk
      'Produk Kami': 'Our Products', 'Produk sebelumnya': 'Previous product', 'Produk berikutnya': 'Next product', 'Pilih produk': 'Choose product',
      'Tolak Angin adalah herbal terstandar untuk masuk angin yang diformulasikan tahun 1930. Bahan-bahannya antara lain jahe, daun mint, adas, kayu ules, daun cengkeh, dan madu.': 'Tolak Angin is a standardized herbal remedy for common colds, formulated in 1930. Its ingredients include ginger, mint leaves, fennel, kayu ules, clove leaves and honey.',
      'Kuku Bima Ener-G! C1000 adalah minuman energi dengan kandungan Vitamin C 1000 mg, ginseng, royal jelly, dan Vitamin B kompleks yang baik untuk menambah stamina.': 'Kuku Bima Ener-G! C1000 is an energy drink with 1000 mg of Vitamin C, ginseng, royal jelly and Vitamin B complex to boost stamina.',
      'Susu Jahe Sido Muncul memadukan susu gurih, gula aren, dan jahe emprit bakar geprek yang memberikan kehangatan serta membantu menjaga daya tahan tubuh.': 'Sido Muncul Ginger Milk combines savory milk, palm sugar and roasted crushed emprit ginger to bring warmth and support immunity.',
      'Minuman dari biji kopi pilihan perpaduan robusta dan arabika, susu gurih, serta jahe emprit bakar geprek yang memberikan kehangatan sepanjang hari.': 'A drink made from selected robusta and arabica coffee beans, savory milk and roasted crushed emprit ginger that keeps you warm all day.',
      'Kombinasi Vitamin C 1000 mg, Vitamin E, Vitamin B kompleks, dan madu — pilihan tepat untuk membantu meningkatkan daya tahan tubuh. Tersedia dalam rasa lemon dan jeruk manis.': 'A combination of 1000 mg Vitamin C, Vitamin E, Vitamin B complex and honey — the right choice to help boost immunity. Available in lemon and sweet orange flavors.',
      'Ekstrak kunyit terstandar untuk memelihara kesehatan lambung, meringankan gangguan lambung, serta membantu meningkatkan imunitas tubuh. Dikemas dalam sediaan praktis (soft capsule).': 'Standardized turmeric extract to maintain stomach health, relieve stomach problems and help boost immunity. Packed in a practical soft capsule.',
      'Susu Jahe Sido Muncul': 'Sido Muncul Ginger Milk', 'Kopi Jahe Sido Muncul': 'Sido Muncul Ginger Coffee',
      'Ilustrasi kemasan Tolak Angin': 'Illustration of Tolak Angin packaging', 'Ilustrasi kemasan Kuku Bima Ener-G!': 'Illustration of Kuku Bima Ener-G! packaging',
      'Ilustrasi kemasan Susu Jahe': 'Illustration of Ginger Milk packaging', 'Ilustrasi kemasan Kopi Jahe': 'Illustration of Ginger Coffee packaging',
      'Ilustrasi kemasan Vitamin C 1000': 'Illustration of Vitamin C 1000 packaging', 'Ilustrasi kemasan Sari Kunyit': 'Illustration of Sari Kunyit packaging',
      // Berita
      'Berita Terbaru': 'Latest News',
      'Membagikan Dividen Sebesar Rp 540 Milyar, SIDO Optimis Mengejar Kinerja Positif Hingga Akhir Tahun': 'Distributing Rp 540 Billion in Dividends, SIDO Is Optimistic About Positive Performance Through Year-End',
      'Penandatanganan Perjanjian Kerjasama Tentang Penunjukan Sub Distributor ("Perjanjian") antara PT Muncul Mekar Anak Perusahaan PT Industri Jamu dan Farmasi Sido Muncul Tbk dengan PT Atri Distribusindo': 'Signing of a Cooperation Agreement on the Appointment of a Sub-Distributor ("Agreement") between PT Muncul Mekar, a Subsidiary of PT Industri Jamu dan Farmasi Sido Muncul Tbk, and PT Atri Distribusindo',
      '15 Mei 2024': '15 May 2024', '27 Okt 2026': '27 Oct 2026',
      // Footer
      'Logo Sido Muncul': 'Sido Muncul logo', 'Logo 75 Tahun Sido Muncul': 'Sido Muncul 75th anniversary logo',
      'Logo 75 Tahun Sido Muncul – kembali ke beranda': 'Sido Muncul 75th anniversary logo – back to home',
      'Halaman latihan Final Project Web 1 – bukan situs resmi. Kredit foto (Wikimedia Commons)': 'Web 1 Final Project practice page – not the official site. Photo credits (Wikimedia Commons)',
      'Foto produk dan foto asli Sido Muncul tidak digunakan. Semua foto berasal dari Wikimedia Commons dengan lisensi bebas:': 'Original Sido Muncul and product photos are not used. All photos are from Wikimedia Commons under free licenses:',
      'Latar berita:': 'News background:',
      // Popup himbauan
      'Himbauan': 'Notice', 'Tutup himbauan': 'Close notice', 'Pesan himbauan': 'Notice messages', 'Pilih pesan himbauan': 'Choose notice message',
      'WASPADA PENIPUAN': 'BEWARE OF FRAUD',
      'Pemberitahuan Penipuan Lowongan Kerja dan Undian Berhadiah yang Mengatasnamakan Perusahaan': 'Notice of Job Vacancy and Prize Draw Fraud Using the Company\'s Name',
      'Perusahaan tidak pernah mengadakan undian berhadiah dan tidak menyebarkan info lowongan kerja melalui media selain website dan akun resmi perusahaan.': 'The company never holds prize draws and does not share job vacancies through any media other than its official website and accounts.',
      'Dalam proses rekrutmen tidak pernah meminta uang atau imbalan dalam bentuk apa pun. Penipuan adalah tindakan kriminal dan pelakunya dapat dipidana.': 'Our recruitment process never asks for money or payment of any kind. Fraud is a crime and offenders can be prosecuted.',
      'Pemberitahuan Penipuan Undangan Pengadaan Bahan Baku': 'Notice of Fraudulent Raw Material Procurement Invitations',
      'Surat undangan pengadaan atau pembelian bahan baku yang menggunakan kop surat perusahaan tanpa konfirmasi resmi adalah': 'Invitation letters for procurement or purchase of raw materials using the company letterhead without official confirmation are',
      'surat palsu': 'fake letters', 'dan merupakan': 'and are', 'penipuan': 'fraud',
      'Mohon para pemasok berhati-hati dan selalu melakukan konfirmasi melalui kontak resmi perusahaan.': 'Suppliers are advised to be careful and always confirm through the company\'s official contacts.'
    };
    // Teks tambahan untuk halaman biodata, contact, posts, dan free page
    Object.assign(EN, {
      "Perkenalan singkat pembuat website ini.": "A short introduction to the creator of this website.",
      "Data Diri": "Personal Information",
      "Nama": "Name",
      "NIM": "Student ID",
      "Fakultas": "Faculty",
      "Fakultas Teknologi Informasi": "Faculty of Information Technology",
      "Hobi": "Hobbies",
      "Keahlian": "Skills",
      "Membaca": "Reading",
      "Mendengarkan musik": "Listening to music",
      "Memasak": "Cooking",
      "JavaScript dasar": "Basic JavaScript",
      "Testimoni Kelas Web 1": "Web 1 Class Testimonial",
      "Yang saya nikmati": "What I enjoyed",
      "Tantangan saya": "My challenge",
      "Yang berubah dari cara pandang saya": "How my view changed",
      "Formulir Registrasi Mahasiswa": "Student Registration Form",
      "Ini formulir demonstrasi. Gunakan data contoh saja. Data tidak dikirim dan tidak disimpan.": "This is a demonstration form. Use sample data only. Nothing is sent or stored.",
      "Nama Lengkap": "Full Name",
      "Alamat Email": "Email Address",
      "Fakultas / Jurusan": "Faculty / Major",
      "-- Pilih fakultas --": "-- Choose a faculty --",
      "Fakultas Ekonomi": "Faculty of Economics",
      "Fakultas Ilmu Keperawatan": "Faculty of Nursing",
      "Fakultas Keguruan dan Ilmu Pendidikan": "Faculty of Teacher Training and Education",
      "Fakultas Filsafat": "Faculty of Philosophy",
      "Fakultas Matematika dan Ilmu Pengetahuan Alam": "Faculty of Mathematics and Natural Sciences",
      "Tanggal Lahir": "Date of Birth",
      "Jenis Kelamin": "Gender",
      "Laki-laki": "Male",
      "Perempuan": "Female",
      "Alamat": "Address",
      "Nomor Telepon": "Phone Number",
      "Daftar": "Register",
      "Data diambil dari JSONPlaceholder menggunakan Fetch API.": "Data fetched from JSONPlaceholder using the Fetch API.",
      "Judul": "Title",
      "Isi": "Body",
      "Coba lagi": "Try again",
      "Sudut Herbal": "Herbal Corner",
      "Mengenal tanaman herbal Indonesia, resep sederhana, dan lokasi Sido Muncul.": "Indonesian herbs, a simple recipe, and where Sido Muncul is.",
      "Galeri Herbal": "Herbal Gallery",
      "Semua": "All",
      "Jahe": "Ginger",
      "Kunyit": "Turmeric",
      "Kencur": "Aromatic ginger",
      "Rimpang berasa hangat dan pedas. Sering diseduh menjadi wedang jahe.": "A warm, spicy rhizome, often brewed into wedang jahe.",
      "Rimpang berwarna kuning jingga. Dipakai untuk bumbu dapur dan jamu kunyit asam.": "An orange-yellow rhizome used in cooking and in kunyit asam jamu.",
      "Rimpang beraroma khas. Bahan utama jamu beras kencur.": "A fragrant rhizome, the main ingredient of beras kencur.",
      "Resep Wedang Jahe": "Wedang Jahe Recipe",
      "Centang setiap langkah yang sudah selesai.": "Tick each step when done.",
      "Lokasi Pabrik": "Factory Location",
      "Cuci 2 ruas jahe, lalu memarkan.": "Wash 2 pieces of ginger, then bruise them.",
      "Rebus jahe dengan 500 ml air selama 10 menit.": "Boil the ginger in 500 ml of water for 10 minutes.",
      "Tambahkan gula merah secukupnya, aduk sampai larut.": "Add palm sugar to taste and stir until dissolved.",
      "Saring ke dalam gelas dan sajikan hangat.": "Strain into a glass and serve warm."
});

    // Pola teks yang mengandung angka
        // Terjemahan testimoni
    Object.assign(EN, {
      'Saya paling senang saat melihat tampilan website langsung berubah setelah saya mengubah class Tailwind. Membuat ulang beranda Sido Muncul sedikit demi sedikit membuat saya puas karena hasilnya bisa langsung dilihat.':
        'What I enjoyed most was seeing the website change right after I edited a Tailwind class. Rebuilding the Sido Muncul homepage bit by bit was satisfying because I could see the results right away.',
      'Bagian tersulit bagi saya adalah membuat tampilan tetap rapi di layar HP, tablet, dan desktop. Saya mengatasinya dengan mengecek halaman di mode responsif browser, lalu memperbaiki ukuran dan susunannya satu per satu.':
        'The hardest part for me was keeping the layout neat on phone, tablet and desktop screens. I solved it by checking the pages in the browser\'s responsive mode, then fixing sizes and layout one by one.',
      'Dulu saya mengira membuat website hanya soal tampilan yang bagus. Sekarang saya paham bahwa website juga harus mudah digunakan, nyaman dibuka di HP, dan memberi pesan yang jelas saat pengguna salah mengisi data.':
        'I used to think building a website was only about good looks. Now I understand it must also be easy to use, comfortable on a phone, and give clear messages when users enter wrong data.'
    });
    const EN_PATTERNS = [
      [/^(\d+) dari (\d+)$/, '$1 of $2'],
      [/^Tampilkan slide (\d+)$/, 'Show slide $1'],
      [/^Produksi (\d+):$/, 'Production $1:']
    ];
    const ATTRS = ['aria-label', 'alt', 'title'];
    const asli = new WeakMap();   // menyimpan teks Indonesia asli tiap node
    const asliAttr = new WeakMap();

    function keEnglish(teks) {
      const kunci = teks.trim().replace(/\s+/g, ' ');
      if (!kunci) return null;
      if (EN[kunci]) return EN[kunci];
      for (const [pola, ganti] of EN_PATTERNS) if (pola.test(kunci)) return kunci.replace(pola, ganti);
      return null;
    }

    const judulAsli = document.title;

    function setLang(lang) {
      document.documentElement.lang = lang;
      document.title = lang === 'en' ? document.documentElement.dataset.titleEn : judulAsli;

      // 1) teks di dalam elemen
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentElement.closest('script') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!asli.has(n)) {
          const en = keEnglish(n.nodeValue);
          if (!en) continue;
          const spasi = n.nodeValue.match(/^\s*/)[0], akhir = n.nodeValue.match(/\s*$/)[0];
          asli.set(n, { id: n.nodeValue, en: spasi + en + akhir });
        }
        n.nodeValue = asli.get(n)[lang];
      }

      // 2) atribut aria-label, alt, dan title
      document.querySelectorAll(ATTRS.map(a => `[${a}]`).join(',')).forEach(el => {
        if (el.matches('[data-lang]')) return;
        if (!asliAttr.has(el)) asliAttr.set(el, {});
        const simpan = asliAttr.get(el);
        ATTRS.forEach(a => {
          if (!el.hasAttribute(a)) return;
          if (!(a in simpan)) simpan[a] = el.getAttribute(a);
          const en = keEnglish(simpan[a]);
          if (en) el.setAttribute(a, lang === 'en' ? en : simpan[a]);
        });
      });

      // 3) tampilan tombol ID/EN
      document.querySelectorAll('[data-lang]').forEach(btn => {
        const aktif = btn.dataset.lang === lang;
        btn.setAttribute('aria-pressed', String(aktif));
        btn.classList.toggle('bg-[#82401a]', aktif);
        btn.classList.toggle('text-white', aktif);
        btn.classList.toggle('hover:bg-[#4f240f]', aktif);
        btn.classList.toggle('bg-white', !aktif);
        btn.classList.toggle('text-[#82401a]', !aktif);
        btn.classList.toggle('hover:bg-[#f6f4f0]', !aktif);
      });

      document.dispatchEvent(new Event('bahasa-berubah'));

      try { localStorage.setItem('bahasa', lang); } catch (e) { /* penyimpanan tidak tersedia */ }
    }

    document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
    let bahasaAwal = 'id';
    try { bahasaAwal = localStorage.getItem('bahasa') || 'id'; } catch (e) { /* abaikan */ }
    if (bahasaAwal === 'en') setLang('en');
