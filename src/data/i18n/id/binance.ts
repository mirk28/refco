import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Kolom “Referral ID (Optional)” di langkah terakhir pendaftaran",
    apply:
      "Masukkan kode ini di kolom “Referral ID (Optional)” pada langkah terakhir pendaftaran, atau buka tautan pendaftaran di halaman ini agar kode terisi secara otomatis.",
    whereToEnter:
      "Binance meminta kode referral di langkah terakhir pendaftaran – setelah Anda mengonfirmasi alamat email atau nomor telepon dan membuat kata sandi – baik di situs maupun di aplikasi. Jika Anda datang lewat tautan referral, Binance mengisi kode secara otomatis dan menampilkan tanda centang hijau bertuliskan “Linked” di sebelahnya. Jika tidak, ketik NAKAMOTOS di kolom “Referral ID (Optional)”. Langkah ini opsional dan bisa dilewati.",
    afterSignupShort: "Ya – dalam 30 hari, sebelum ada deposit atau transaksi",
    afterSignup:
      "Ya, dengan syarat. Lewat penautan standar Binance, Anda menautkan kode referral yang belum dimasukkan di halaman penautan referral (binance.com/en/activity/referral/bind-ref) jika usia akun Anda kurang dari 30 hari, akun belum memiliki deposit maupun aktivitas trading, belum memiliki referral, dan merupakan akun utama, jika verifikasi identitas Anda tidak dipakai untuk akun lain dalam 180 hari terakhir, serta jika akun tidak ditandai karena wash trading. Menurut Binance, referral yang sudah tertaut tidak bisa diubah atau dihapus. Untuk sebagian akun yang sudah ada dan belum memiliki pengundang, Binance menjelaskan permintaan terpisah bernama Affiliate Rebind: afiliasi yang memulainya, Binance menetapkan syarat tersendiri – antara lain volume trading kurang dari 5.000 USD dalam 90 hari terakhir dan volume 150.000 USD dalam 30 hari setelah permintaan – dan tidak menjamin persetujuan. Trading sebanyak itu memakan biaya dan membawa risiko kerugian yang nyata, jadi permintaan ini tidak pernah menjadi alasan untuk trading lebih banyak.",
    inviteeReward:
      "NAKAMOTOS mengembalikan hingga 20% biaya trading Anda: pada 17 Desember 2026, halaman pendaftaran Binance untuk kode ini menampilkan “Son of Nakamoto (Code: NAKAMOTOS)” beserta “Up to 20% trade rebates”. Binance menjumlahkan rebate setiap jam dan membayarkannya ke akun Spot Anda dalam waktu sekitar enam jam setelah setiap transaksi yang dikenai biaya. Selain itu, NAKAMOTOS adalah kode afiliasi dengan Affiliate-Boosted Welcome Bonus dari Binance: tugas senilai hingga 100 USD segera setelah pendaftaran dan, setelah identitas Anda terverifikasi dalam 30 hari, tujuh tingkat deposit dan trading senilai hingga 19.700 USD lagi – total hingga 19.800 USD dalam bentuk voucher.",
    guide: [
      "Binance menjalankan dua mode referral, dan setiap pengguna baru hanya bisa tergabung di salah satunya. Tautan berbagi biaya seperti binance.com/join?ref=NAKAMOTOS – tautan di halaman ini – berjalan di sisi Pro: pengundang mendapat komisi dari biaya trading Anda dan mengembalikan sebagian kepada Anda sebagai rebate. Mode lainnya, Referral Lite, memakai voucher rebate biaya trading untuk pembelian pertama dan transaksi pertama yang bernilai kecil; Binance tidak menerbitkan voucher tersebut untuk kode berbagi biaya seperti NAKAMOTOS.",
      "Satu referral berlaku untuk Spot, Margin, dan Futures. Saat nanti Anda membuka akun Futures, Binance menampilkan kolom kedua yang opsional, “Futures Referral ID”. Kolom ini hanya menerima kode dari pengundang yang sama dengan pengundang akun utama Anda: jika Anda mendaftar dengan NAKAMOTOS, masukkan NAKAMOTOS lagi atau biarkan kolom itu kosong.",
      "Tempat tinggal Anda ikut menentukan. Sejak 1 Juli 2026, pengguna yang terdaftar di negara Wilayah Ekonomi Eropa (EEA) tidak bisa lagi ikut program referral Binance dalam bentuk apa pun. Referral Program Additional Notes (catatan tambahan program referral) dari Binance juga mengecualikan penduduk Singapura, pengguna Binance FZE (entitas Binance di Dubai) dan Binance Israel, pengguna yang tinggal di Jepang sebagai pengguna yang diundang, pengguna yang berbasis di Turki, serta pengguna undangan yang tinggal di Hong Kong, dan Binance telah menghapus komisi referral untuk pengguna yang berbasis di Inggris. Dari negara yang dilayani Binance, Anda tetap bisa membuat akun, tetapi referral tidak berpengaruh apa-apa.",
    ],
  },
  signup: {
    methods: ["alamat email", "nomor telepon", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Buka halaman pendaftaran Binance",
        text: "Gunakan tombol daftar di halaman ini. Tombol itu membuka halaman pendaftaran Binance dengan referral yang sudah terpasang – Binance menampilkan “Son of Nakamoto (Code: NAKAMOTOS)” di samping formulir.",
      },
      {
        title: "Masukkan alamat email atau nomor telepon",
        text: "Atau lanjutkan dengan Google, Apple, atau Telegram. Setujui Ketentuan Penggunaan dan Pemberitahuan Privasi untuk melanjutkan.",
      },
      {
        title: "Konfirmasi kode 6 digit",
        text: "Binance mengirim kode verifikasi 6 digit ke email atau ponsel Anda. Kode ini berlaku selama 30 menit.",
      },
      {
        title: "Buat kata sandi",
        text: "Minimal 8 karakter, termasuk satu huruf kapital dan satu angka.",
      },
      {
        title: "Periksa kode referral",
        text: "Di langkah terakhir, kolom Referral ID seharusnya sudah terisi, lengkap dengan tanda centang hijau dan “Linked”. Jika kolom masih kosong, masukkan NAKAMOTOS – atau lewati jika Anda tidak ingin memakai referral.",
      },
      {
        title: "Verifikasi identitas",
        text: "Setelah itu, Binance mengarahkan Anda ke verifikasi identitas. Setiap pengguna baru wajib menyelesaikannya sebelum melakukan deposit atau trading.",
      },
    ],
    kycShort: "Wajib untuk semua produk",
    kyc: "Ya. Binance mewajibkan setiap pengguna baru menyelesaikan verifikasi identitas (status “Verified”) sebelum memakai produk apa pun – termasuk deposit dan transaksi kripto. Anda memilih dokumen, mengunggahnya, lalu menjalani pemeriksaan liveness; menurut Binance, peninjauan biasanya selesai dalam 48 jam. Akun lama yang belum pernah diverifikasi hanya bisa melakukan penarikan.",
    documents:
      "Sebagian besar pengguna bisa melakukan verifikasi dengan paspor, kartu identitas nasional, atau surat izin mengemudi (SIM), lalu menjalani pemeriksaan liveness (wajah).",
    minAge: "18 tahun, atau usia dewasa menurut hukum di tempat tinggal Anda jika lebih tinggi (Ketentuan Penggunaan Binance)",
  },
  welcomeTasks: [
    { task: "Setelah pendaftaran: tugas pemula", reward: "Hingga 100 USD" },
    { task: "Setelah verifikasi identitas, tingkat 1: deposit bersih 100 USD dan volume trading spot 3.000 USD dalam 7 hari", reward: "Hingga 100 USD" },
    { task: "Tingkat 2: deposit bersih 200 USD dan volume trading spot 10.000 USD dalam 7 hari", reward: "Hingga 200 USD" },
    { task: "Tingkat 3: deposit bersih 500 USD dan volume trading spot 30.000 USD dalam 7 hari", reward: "Hingga 400 USD" },
    { task: "Tingkat 4: deposit bersih 2.000 USD dan volume trading spot atau futures 500.000 USD dalam 14 hari", reward: "Hingga 1.000 USD" },
    { task: "Tingkat 5: deposit bersih 5.000 USD dan volume trading spot atau futures 5.000.000 USD dalam 14 hari", reward: "Hingga 3.000 USD" },
    { task: "Tingkat 6: deposit bersih 10.000 USD dan volume trading spot atau futures 20.000.000 USD dalam 30 hari", reward: "Hingga 5.000 USD" },
    { task: "Tingkat 7: deposit bersih 20.000 USD dan volume trading spot atau futures 50.000.000 USD dalam 30 hari", reward: "Hingga 10.000 USD" },
  ],
  tokenDiscount:
    "Membayar biaya dengan BNB memberi diskon 25% untuk biaya spot (0,075%, turun dari 0,10%) dan diskon 10% untuk biaya futures USDⓈ-M (maker 0,018% / taker 0,045%, turun dari 0,02% / 0,05%).",
  extraFeeMarkets: ["Futures COIN-M"],
  sourceLabels: [
    "Binance: Cara mendaftar di situs (langkah kode referral)",
    "Binance: Cara mendaftar di aplikasi",
    "Binance: Menautkan kode referral setelah pendaftaran",
    "Binance: Fitur Affiliates Rebind (permintaan terpisah untuk akun yang sudah ada)",
    "Binance: Mode Referral Pro dan Referral Lite",
    "Binance: Referral Program Additional Notes (pembatasan regional)",
    "Binance: Hadiah selamat datang untuk pengguna baru (voucher rebate biaya)",
    "Binance: Affiliate-Boosted Welcome Bonus (tugas dan tingkat)",
    "Binance: Tarif biaya trading spot",
    "Binance: Tarif biaya futures USDⓈ-M",
    "Binance: Tarif biaya futures COIN-M",
    "Binance: Leverage dan margin futures USDⓈ-M",
    "Binance: Batas leverage untuk akun futures baru",
    "Binance: Verifikasi identitas",
    "Binance: Ketentuan Penggunaan",
    "Binance: Daftar negara terlarang",
    "Binance: Lisensi dan pendaftaran resmi",
    "Binance: Bukti cadangan (proof of reserves)",
    "Binance: Dana SAFU",
    "Binance: Tentang Binance",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures"],
  bonusHeadline: "Rebate biaya hingga 20% plus bonus selamat datang hingga 19.800 USD",
  titleOffer: "Hingga 20% dan $19.800",
  codePage: {
    top: ["Ada juga di binance.com: halaman ", "kode referral Binance", " NAKAMOTOS."],
    inText: ["Rebate dan bonus selamat datang juga dirangkum di ", "halaman NAKAMOTOS di binance.com", ", lengkap dengan tombol daftar yang langsung mengisi kodenya."],
  },
  benefits: [
    "Hingga 20% biaya trading Anda kembali, sesuai yang ditampilkan halaman pendaftaran Binance untuk kode ini",
    "Bonus selamat datang afiliasi: tugas senilai hingga 100 USD setelah pendaftaran, lalu hingga 19.700 USD lagi dalam tujuh tingkat setelah verifikasi identitas dalam 30 hari",
    "Satu referral berlaku untuk Spot, Margin, dan Futures – tidak perlu kode kedua",
    "Diskon 25% untuk biaya spot dan 10% untuk biaya futures USDⓈ-M saat Anda membayar biaya dengan BNB",
    "Penautan standar Binance masih menerima kode hingga 30 hari setelah pendaftaran, selama Anda belum melakukan deposit atau trading",
  ],
  benefitNote:
    "Bonus selamat datang ini adalah Affiliate-Boosted Welcome Bonus dari Binance. Bonus ini hanya berlaku untuk pendaftaran lewat tautan milik afiliasi yang disetujui, seperti NAKAMOTOS (diperiksa 19 Desember 2026; pada 17 Desember 2026 halaman pendaftaran untuk NAKAMOTOS menampilkan “Up to $19,800 new user bonus”). Binance membayarkan hadiahnya sebagai voucher di Rewards Hub. Tugas senilai hingga 19.700 USD diberikan dalam 2 jam setelah verifikasi identitas, dan hanya jika Anda terverifikasi dalam 30 hari setelah pendaftaran. Setiap tingkat mensyaratkan deposit bersih dan volume trading dalam 7 hingga 30 hari: tingkat pertama 100 USD dan 3.000 USD, tingkat terakhir, yang harus dicapai untuk mendapat jumlah penuhnya, 20.000 USD dan 50.000.000 USD. Binance memberikan tugas ini kepada 1.000 pengguna baru pertama per afiliasi dalam setiap periode bergulir 30 hari, dapat menampilkan tugas yang berbeda per pengguna dan wilayah, serta dapat mengubah program ini tanpa pemberitahuan. Di tempat program referral tidak berlaku, misalnya di EEA, bonus ini juga tidak berlaku.",
  headquarters: "Beroperasi lewat entitas berlisensi ADGM di Abu Dhabi",
  regulation:
    "Diatur oleh ADGM FSRA (Abu Dhabi); lisensi dan pendaftaran lain, antara lain di Dubai (VARA), Bahrain, Kazakhstan, Australia, dan Jepang",
  users: "320 juta+ pengguna terdaftar (menurut Binance)",
  assets: "600+ aset kripto",
  maxLeverage: "Hingga 150x (kontrak perpetual BTCUSDT dan ETHUSDT)",
  feeNote: "Level VIP yang lebih tinggi menurunkan tarif lebih jauh lagi.",
  products: ["Spot", "Margin", "Futures USDⓈ-M & COIN-M", "Opsi", "Copy trading", "Bot trading", "Earn & Launchpool"],
  tagline: "Pasar derivatif terbesar berdasarkan open interest",
  quickAnswer:
    "Kode referral Binance adalah NAKAMOTOS. Kode ini mengembalikan hingga 20% biaya trading Anda dan membuka bonus selamat datang Binance hingga 19.800 USD dalam bentuk voucher: hingga 100 USD setelah pendaftaran, sisanya dari tugas deposit dan trading setelah verifikasi identitas. Masukkan kode ini di kolom “Referral ID (Optional)” pada langkah terakhir pendaftaran; tombol di halaman ini mengisinya secara otomatis. Lupa memasukkannya? Penautan standar Binance masih menerimanya dalam 30 hari, sebelum ada deposit atau transaksi. Penduduk EEA dikecualikan dari program referral sejak 1 Juli 2026. Kode diperiksa pada 17 Desember 2026. NAKAMOTOS adalah kode kami: Binance membayar komisi kepada kami, tanpa biaya tambahan bagi Anda.",
  about: [
    "Binance diluncurkan pada Juli 2017 dan, menurut Binance sendiri, dalam 180 hari sudah menjadi exchange kripto terbesar di dunia. Kini Binance melaporkan lebih dari 320 juta pengguna terdaftar di lebih dari 180 negara dan menyediakan lebih dari 600 aset kripto. Di pasar derivatif, Binance adalah yang terbesar di antara tujuh exchange yang dibandingkan di sini: pada tanggal data pasar kami, open interest di Binance lebih besar daripada gabungan tiga exchange berikutnya di peringkat derivatif CoinMarketCap. Open interest menunjukkan ukuran, bukan biaya trading – kami tidak mengukur spread maupun slippage.",
    "Satu login memberi akses ke trading spot dan margin, futures dengan margin USDⓈ dan margin koin, opsi, bot trading, dan copy trading, ditambah Earn dan Launchpool. Leverage futures USDⓈ-M bisa mencapai 150x pada kontrak perpetual BTCUSDT dan ETHUSDT untuk posisi hingga 300.000 USDT; kontrak dengan margin koin hingga 125x. Akun futures baru tidak bisa memakai lebih dari 20x selama 30 hari pertama.",
    "Binance.com diatur oleh Financial Services Regulatory Authority dari Abu Dhabi Global Market (ADGM) lewat tiga entitas berlisensi. Binance juga mencantumkan lisensi dan pendaftaran di Dubai (VARA), Bahrain, Kazakhstan, Australia (AUSTRAC), India, Indonesia, Jepang, Selandia Baru, Thailand, Meksiko, El Salvador, Argentina, Brasil, dan Afrika Selatan. Binance menerbitkan bukti cadangan (proof of reserves) dan memungkinkan pengguna yang sudah masuk ke akun memeriksa bahwa saldo mereka sendiri ikut tercakup, dan dana darurat SAFU miliknya bernilai sekitar US$1 miliar per Februari 2026.",
  ],
  highlights: [
    { title: "Pasar derivatif terbesar", text: "Posisi 1 berdasarkan open interest di peringkat derivatif CoinMarketCap." },
    { title: "Biaya futures rendah", text: "Maker 0,02% / taker 0,05% di level standar, 10% lebih murah dengan BNB." },
    { title: "Semua dalam satu aplikasi", text: "Futures, opsi, bot, copy trading, dan Earn dalam satu akun." },
  ],
  pros: [
    "Open interest terbesar di peringkat derivatif CoinMarketCap",
    "Biaya standar yang kompetitif, ditambah diskon ekstra dengan BNB",
    "Bukti cadangan yang dipublikasikan dan dana SAFU sekitar US$1 miliar",
    "Kode referral yang terlewat masih bisa ditautkan dalam 30 hari lewat penautan standar, sebelum ada deposit atau transaksi",
  ],
  cons: [
    "Tidak tersedia di Amerika Serikat, Kanada, dan Belanda",
    "Verifikasi identitas wajib sebelum Anda bisa melakukan deposit atau trading",
    "Akun futures baru dibatasi leverage 20x selama 30 hari pertama",
    "Penduduk Wilayah Ekonomi Eropa (EEA) dikecualikan dari program referral sejak Juli 2026",
  ],
  bestFor: [
    "Trader futures aktif yang menginginkan pasar derivatif terbesar",
    "Trader yang menginginkan satu platform untuk semua kebutuhan",
    "Pengguna bervolume tinggi yang mendapat manfaat dari level VIP",
  ],
  firstTrade: {
    heading: "Sudah deposit tetapi rebate belum masuk? Lakukan transaksi pertama Anda",
    intro:
      "Rebate NAKAMOTOS dihitung dari biaya trading yang Anda keluarkan. Menyetor dana sendiri tidak memotong biaya apa pun, sehingga rebate baru muncul setelah transaksi pertama – padahal banyak pengguna baru berhenti persis setelah menyetor dana.",
    steps: [
      { title: "Buka trading Spot", text: "Pilih Trade di aplikasi atau Trade → Spot di situs web, kemudian tentukan pasangan, misalnya BTC/USDT." },
      { title: "Pasang order kecil", text: "Lakukan pembelian bernilai kecil lewat market order atau limit order – sebagai pengguna reguler, Anda membayar biaya spot yang sama, 0,10%, untuk keduanya. Nilai minimum yang diterima Binance untuk pasangan itu tertera di formulir order." },
      { title: "Bayar biaya dengan BNB", text: "Jika ada BNB di dompet Spot Anda dan pembayaran biaya dengan BNB aktif, biaya spot 25% lebih rendah – rebate NAKAMOTOS masih ditambahkan di atasnya." },
      { title: "Temukan rebate-nya", text: "Binance menjumlahkan rebate setiap jam dan membayarkannya ke akun Spot Anda dalam waktu sekitar enam jam setelah setiap transaksi yang dikenai biaya; riwayat transaksi menunjukkan biaya setiap transaksi." },
      { title: "Periksa tugas selamat datang", text: "Buka Rewards Hub di aplikasi: tugas selamat datang harus diselesaikan dalam jumlah hari tertentu, jadi periksa segera setelah deposit pertama Anda." },
    ],
    note: "Gunakan untuk trading hanya uang yang sanggup Anda relakan hilang. Rebate menurunkan biaya Anda, tetapi tidak melindungi Anda dari kerugian akibat pergerakan harga.",
  },
  signupTip:
    "Selesaikan verifikasi identitas sejak awal: tanpa verifikasi, Binance tidak mengizinkan akun baru melakukan deposit atau trading, dan tingkat selamat datang senilai hingga 19.700 USD hanya diberikan jika Anda terverifikasi dalam 30 hari setelah pendaftaran.",
  safety:
    "Binance menerbitkan bukti cadangan (proof of reserves) dan memungkinkan pengguna yang sudah masuk ke akun memeriksa bahwa saldo mereka sendiri ikut tercakup. Aktifkan autentikasi dua faktor segera setelah mendaftar – Binance menyarankan setidaknya satu metode 2FA. Dana SAFU dimaksudkan untuk melindungi pengguna dalam kondisi ekstrem. Tidak ada exchange terpusat yang bebas risiko, jadi simpan di sana hanya dana yang benar-benar Anda pakai untuk trading aktif.",
  restricted:
    "Daftar negara terlarang Binance (diperbarui 5 Januari 2026) mencantumkan Amerika Serikat, Kanada, Belanda, Kuba, Korea Utara, Iran, Krimea, serta wilayah yang disebut Republik Rakyat Donetsk dan Luhansk.",
  faqs: [
    {
      topic: "referral",
      q: "Apakah NAKAMOTOS kode referral Binance yang berfungsi?",
      a: "Ya. Pada 17 Desember 2026, tautan binance.com/join?ref=NAKAMOTOS membuka halaman pendaftaran milik Binance sendiri, yang menampilkan “Son of Nakamoto (Code: NAKAMOTOS)” di samping formulir pendaftaran beserta tulisan “Up to 20% trade rebates” dan “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "Apa bedanya Binance Referral Pro dan Referral Lite?",
      a: "Keduanya adalah mode yang terpisah, dan pengguna baru hanya bisa berada di salah satunya. Di Referral Pro, pengundang mendapat komisi dari biaya trading Anda dan bisa membagikan sebagian kepada Anda sebagai rebate. Di Referral Lite, kedua pihak menerima voucher rebate biaya trading setelah menyelesaikan tugas kecil berupa pembelian pertama dan transaksi pertama. NAKAMOTOS berbagi biaya dengan Anda, jadi kode ini berjalan di sisi Pro dan voucher Lite tidak berlaku.",
    },
    {
      topic: "referral",
      q: "Apakah ada kode referral Binance Futures tersendiri?",
      a: "Binance menampilkan kolom opsional “Futures Referral ID” saat Anda membuka akun Futures. Kolom ini hanya menerima kode dari pengundang yang sama, yaitu pemilik kode atau tautan yang Anda pakai saat mendaftar – dengan NAKAMOTOS, itu berarti NAKAMOTOS lagi – sehingga satu referral berlaku untuk Spot, Margin, dan Futures.",
    },
    {
      topic: "referral",
      q: "Bisakah saya mengganti kode referral Binance nanti?",
      a: "Tidak. Binance menyatakan bahwa hubungan referral yang sudah terbentuk tidak bisa diubah atau dihapus. Hanya akun yang sama sekali belum memiliki referral yang bisa menautkannya: lewat penautan standar dalam 30 hari setelah pendaftaran dan sebelum deposit atau transaksi pertama, atau – untuk sebagian akun yang sudah ada – lewat permintaan terpisah Affiliate Rebind, yang memiliki syarat tersendiri dan tidak dijamin disetujui.",
    },
    {
      topic: "referral",
      q: "Apakah kode referral Binance berlaku di Uni Eropa?",
      a: "Tidak lagi. Menurut Referral Program Additional Notes dari Binance, sejak 1 Juli 2026 pengguna yang terdaftar di negara Wilayah Ekonomi Eropa (EEA) tidak lagi berhak mengikuti Binance Referral Program. Catatan yang sama juga mengecualikan pengguna di Singapura, pengguna Binance FZE (Dubai) dan Binance Israel, penduduk Jepang sebagai pengguna yang diundang, pengguna yang berbasis di Turki, serta pengguna undangan yang tinggal di Hong Kong, dan tidak membayar komisi referral untuk pengguna yang berbasis di Inggris.",
    },
    {
      topic: "signup",
      q: "Bisakah saya mendaftar di Binance dengan Google, Apple, atau Telegram?",
      a: "Ya. Selain alamat email atau nomor telepon, halaman pendaftaran Binance menyediakan “Continue with Google”, “Continue with Apple”, dan “Continue with Telegram”.",
    },
    {
      topic: "signup",
      q: "Apa saja syarat kata sandi Binance?",
      a: "Kata sandi Binance harus terdiri dari minimal 8 karakter, termasuk satu huruf kapital dan satu angka.",
    },
    {
      topic: "signup",
      q: "Berapa lama kode verifikasi Binance berlaku?",
      a: "Kode 6 digit yang dikirim Binance ke email atau ponsel Anda saat pendaftaran berlaku selama 30 menit.",
    },
    {
      topic: "signup",
      q: "Berapa lama proses verifikasi identitas Binance?",
      a: "Menurut Binance, peninjauan biasanya selesai dalam 48 jam setelah Anda mengirimkan dokumen dan lolos pemeriksaan liveness.",
    },
    {
      topic: "signup",
      q: "Apakah Binance bisa dipakai tanpa KYC?",
      a: "Tidak. Semua pengguna baru wajib terverifikasi sebelum bisa memakai produk Binance, termasuk deposit dan transaksi kripto. Akun lama yang belum terverifikasi hanya bisa melakukan penarikan.",
    },
    {
      topic: "bonus",
      q: "Apa bonus selamat datang Binance untuk pengguna baru?",
      a: "Dengan kode afiliasi seperti NAKAMOTOS, bonusnya adalah Affiliate-Boosted Welcome Bonus dari Binance, senilai hingga 19.800 USD dalam bentuk voucher. Tugas senilai hingga 100 USD muncul setelah pendaftaran. Dalam 2 jam setelah verifikasi identitas, Binance menambahkan tujuh tingkat senilai hingga 19.700 USD; masing-masing meminta deposit bersih dan volume trading dalam 7 hingga 30 hari, mulai dari 100 USD dan 3.000 USD di tingkat pertama sampai 20.000 USD dan 50.000.000 USD di tingkat terakhir. Selesaikan verifikasi dalam 30 hari setelah pendaftaran; jika tidak, bagian kedua tidak diberikan.",
    },
    {
      topic: "bonus",
      q: "Bisakah saya menarik bonus selamat datang Binance?",
      a: "Tidak dalam bentuk uang tunai. Binance membayarkan hadiahnya sebagai voucher di Rewards Hub, bukan sebagai saldo tunai. Rewards Hub menampilkan kegunaan setiap voucher dan kapan masa berlakunya habis.",
    },
    {
      topic: "bonus",
      q: "Negara mana saja yang dikecualikan dari voucher selamat datang Binance?",
      a: "Bonus ini memerlukan referral yang sah, jadi tidak berlaku di tempat program referral Binance ditutup, seperti di EEA sejak 1 Juli 2026. Untuk voucher selamat datang, ketentuan Binance juga mengecualikan, antara lain, Inggris, Amerika Serikat, Kanada, Belanda, Kroasia, Norwegia, Islandia, Liechtenstein, Serbia, Albania, Rusia, Jepang, Singapura, dan Hong Kong. Daftar lengkapnya ada di artikel bantuan Binance tentang hadiah selamat datang.",
    },
    {
      topic: "fees",
      q: "Berapa diskon biaya dengan BNB di Binance?",
      a: "Membayar biaya dengan BNB memberi diskon 25% untuk biaya spot – 0,075%, turun dari 0,10% bagi pengguna reguler – dan diskon 10% untuk biaya futures USDⓈ-M, sehingga menjadi maker 0,018% dan taker 0,045%.",
    },
    {
      topic: "fees",
      q: "Berapa leverage maksimum di Binance?",
      a: "Hingga 150x pada kontrak perpetual USDⓈ-M BTCUSDT dan ETHUSDT untuk posisi hingga 300.000 USDT, dan hingga 125x pada kontrak perpetual BTCUSD dengan margin koin. Akun futures yang berumur kurang dari 30 hari tidak bisa memakai lebih dari 20x. Leverage tinggi membuat risiko likuidasi naik tajam.",
    },
    {
      topic: "fees",
      q: "Berapa biaya futures COIN-M di Binance?",
      a: "Pengguna reguler membayar maker 0,02% dan taker 0,05% untuk futures COIN-M, sama dengan tarif kontrak USDⓈ-M yang bermargin USDT.",
    },
    {
      topic: "safety",
      q: "Apakah Binance tersedia di Amerika Serikat?",
      a: "Tidak. Amerika Serikat masuk daftar negara terlarang Binance, bersama Kanada dan Belanda.",
    },
    {
      topic: "safety",
      q: "Apa itu dana SAFU Binance?",
      a: "SAFU (Secure Asset Fund for Users) adalah dana yang dibentuk Binance untuk melindungi aset pengguna dalam kondisi ekstrem. Menurut Binance, per Februari 2026 dana ini berisi aset kripto senilai sekitar US$1 miliar dan akan diisi ulang jika nilainya turun di bawah US$800 juta.",
    },
    {
      topic: "safety",
      q: "Bagaimana cara memeriksa bukti cadangan Binance?",
      a: "Binance memublikasikan bukti cadangan di halaman bukti cadangan (proof of reserves) miliknya dan memungkinkan pengguna yang sudah masuk ke akun memeriksa bahwa saldo mereka sendiri ikut tercakup.",
    },
    {
      topic: "referral",
      q: "Apakah NAKAMOTOS kode referral Binance terbaik?",
      a: "Kode berbeda dalam porsi biaya trading yang dikembalikan pemiliknya dan dalam ada tidaknya penawaran selamat datang afiliasi. NAKAMOTOS mengembalikan hingga 20% biaya trading Anda, sesuai yang ditampilkan halaman pendaftarannya (“Up to 20% trade rebates”), dan membawa bonus selamat datang hingga 19.800 USD. Buka halaman pendaftaran sebuah kode dan baca apa yang ditampilkannya sebelum Anda mendaftar, dan jangan percaya halaman yang menjanjikan lebih dari yang ditampilkan halaman pendaftaran.",
    },
    {
      topic: "referral",
      q: "Berapa bagian biaya saya yang dikembalikan NAKAMOTOS?",
      a: "Hingga 20%, sesuai yang ditampilkan halaman pendaftaran Binance untuk kode ini (“Up to 20% trade rebates”). Jangan percaya halaman yang menjanjikan lebih dari yang ditampilkan halaman pendaftaran.",
    },
    {
      topic: "referral",
      q: "Apakah NAKAMOTOS kode referral resmi Binance?",
      a: "NAKAMOTOS adalah kode afiliasi Binance yang asli: halaman pendaftaran milik Binance sendiri menyebut nama pemiliknya, “Son of Nakamoto (Code: NAKAMOTOS)”. Situs web ini independen dan tidak dioperasikan oleh Binance. NAKAMOTOS adalah kode kami, jadi Binance membayar komisi kepada kami dari biaya trading Anda, tanpa biaya tambahan bagi Anda.",
    },
  ],
};
