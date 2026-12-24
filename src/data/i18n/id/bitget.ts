import type { ExchangeText } from "../../types";

export const bitget: ExchangeText = {
  referral: {
    codeName: "Referral code",
    whereShort: "Kolom “Referral code” di formulir pendaftaran (opsional)",
    apply:
      "Masukkan kode ini di kolom “Referral code” pada formulir pendaftaran, atau buka tautan pendaftaran di halaman ini yang mengisi kolom tersebut secara otomatis dan menguncinya.",
    whereToEnter:
      "Formulir pendaftaran Bitget memiliki kolom opsional berlabel “Referral code”. Di situs, kolom ini muncul tepat setelah alamat email atau nomor ponsel, sebelum Anda membuat kata sandi; di aplikasi, kolom ini muncul setelah kata sandi, sebelum Anda mengetuk “Create account”. Tautan di halaman ini membuka halaman pendaftaran referral Bitget dengan JZVEV1M3 yang sudah terisi dan kolom yang terkunci.",
    afterSignupShort: "Tidak – hanya saat pendaftaran (pengecualian hanya lewat tim support)",
    afterSignup:
      "Tidak bisa Anda lakukan sendiri. Pusat Bantuan Bitget menyatakan bahwa kode referral harus dimasukkan saat pendaftaran dan tidak bisa ditambahkan atau diubah setelah akun dibuat. Menurut jawaban Pusat Bantuan yang sama, satu-satunya jalan adalah tiket support yang berisi UID Anda, kode tersebut, dan bukti bahwa undangan sudah dikirim sebelum Anda mendaftar – tanpa jaminan hasil. Bitget tidak memublikasikan batas waktu untuk hal ini.",
    inviteeReward:
      "Program referral publik Bitget memberi pengguna yang diundang hadiah berupa airdrop BTC dan Mystery Box: airdrop BTC senilai US$9 ditambah Mystery Box hingga 500 USDT untuk deposit bersih minimal 200 USDT dalam 15 hari dan transaksi pertama yang memenuhi syarat, lalu tambahan US$18 dalam bentuk BTC ditambah Mystery Box hingga 1.000 USDT setelah total volume trading Anda melewati 100.000 USDT. Hadiah ini mensyaratkan pengundang terdaftar dalam promosi tersebut dan tidak dibayarkan jika salah satu pihak memiliki akun afiliasi, market maker, atau broker, jadi yang berlaku adalah jumlah yang tampil di akun Anda setelah mendaftar. Terlepas dari kode, pengguna baru mendapatkan paket selamat datang Bitget hingga 6.200 USDT.",
    guide: [
      "Kode referral Bitget menautkan akun baru Anda dengan pengundang. Bitget menghitung hampir semua aktivitas trading Anda untuk program ini: trading spot termasuk copy trading dan margin, futures, kontrak perpetual saham, kontrak perpetual komoditas, saham spot, dan CFD.",
      "Tahap hadiah pertama mensyaratkan deposit bersih minimal 200 USDT dalam 15 hari sejak pendaftaran dan, pada hari transaksi pertama Anda, volume minimal 1.000 USDT di spot, 4.000 USDT di futures, atau 100.000 USDT di CFD. Mystery Box bisa berisi USDT, bonus trading futures, voucher position boost futures, voucher APR Earn, atau voucher rebate biaya spot, dan harus diklaim dalam 30 hari setelah dikreditkan.",
      "Bitget tidak mencantumkan diskon biaya untuk pengguna yang diundang. Yang menurunkan biaya Anda di Bitget adalah token BGB: membayar biaya spot atau margin dengan BGB memberi diskon 20%.",
    ],
  },
  signup: {
    methods: ["alamat email", "nomor ponsel", "Google", "Apple", "Telegram", "dompet kripto"],
    steps: [
      {
        title: "Buka halaman pendaftaran Bitget",
        text: "Gunakan tombol pendaftaran di halaman ini. Bitget membuka halaman pendaftaran referral dengan kode JZVEV1M3 yang sudah terisi dan terkunci.",
      },
      {
        title: "Masukkan alamat email atau nomor ponsel",
        text: "Halaman pendaftaran juga menyediakan pilihan Google, Apple, Telegram, atau dompet.",
      },
      {
        title: "Periksa kode referral dan setujui ketentuan",
        text: "Kolom “Referral code” seharusnya menampilkan JZVEV1M3. Setujui ketentuan, lalu klik “Next”.",
      },
      {
        title: "Buat kata sandi",
        text: "Antara 8 dan 32 karakter.",
      },
      {
        title: "Selesaikan captcha dan masukkan kode 6 digit",
        text: "Tuntaskan pemeriksaan keamanan, lalu ketik kode 6 digit yang dikirim Bitget ke email atau ponsel Anda. Untuk mendaftar, Anda tidak memerlukan dokumen apa pun.",
      },
      {
        title: "Verifikasi identitas",
        text: "Selesaikan verifikasi Level 1 dengan dokumen identitas dan pemeriksaan wajah – tanpa itu, Anda tidak bisa melakukan deposit, trading, atau penarikan.",
      },
    ],
    kycShort: "Wajib untuk semua pengguna",
    kyc: "Ya. Bitget menyatakan bahwa semua pengguna baru wajib menyelesaikan verifikasi identitas segera setelah mendaftar; aturan ini berlaku sejak 1 September 2023. Tanpa verifikasi, Anda tidak bisa melakukan deposit, trading, maupun penarikan dana – termasuk penarikan on-chain dan transfer internal. Level 1 terdiri dari dokumen identitas dan verifikasi wajah; bukti alamat hanya diperlukan jika Bitget memintanya. Setelah verifikasi, batas penarikan standar menjadi 3 juta USDT per 24 jam.",
    documents: "Kartu identitas, paspor, surat izin mengemudi, atau izin tinggal yang diterbitkan pemerintah, ditambah verifikasi wajah.",
    minAge: "18 tahun",
  },
  welcomeTasks: [
    { task: "Paket selamat datang: check-in selama tiga hari", reward: "Voucher position boost futures BTC USDT-M senilai 200 USDT" },
    { task: "Tantangan: deposit bersih minimal 1.000 USDT, volume spot 100 USDT, dan volume futures 300.000 USDT", reward: "50 USDT" },
    { task: "Tantangan: deposit bersih minimal 20.000 USDT, volume spot 10.000 USDT, dan volume futures 2.000.000 USDT", reward: "400 USDT" },
    { task: "Tantangan: deposit bersih minimal 100.000 USDT, volume spot 100.000 USDT, dan volume futures 80.000.000 USDT", reward: "6.000 USDT" },
    { task: "Referral: deposit bersih minimal 200 USDT dalam 15 hari ditambah transaksi pertama yang memenuhi syarat", reward: "Airdrop BTC senilai US$9 dan Mystery Box (hingga 500 USDT)" },
    { task: "Referral: total volume trading di atas 100.000 USDT", reward: "US$18 dalam bentuk BTC dan Mystery Box (hingga 1.000 USDT)" },
  ],
  tokenDiscount:
    "Dengan membayar biaya spot atau margin memakai BGB, Anda mendapat diskon 20% – pengguna standar membayar 0,08%, bukan 0,1%. Tabel biaya Bitget tidak mencantumkan diskon BGB untuk futures.",
  extraFeeMarkets: ["Futures Coin-M", "Futures USDC-M"],
  sourceLabels: [
    "Bitget: Cara mendaftar (situs)",
    "Bitget: Cara mendaftar (aplikasi)",
    "Bitget: Program referral dan aturannya",
    "Pusat Bantuan Bitget: menambahkan kode referral setelah pendaftaran",
    "Bitget: Hadiah pengguna baru (paket selamat datang)",
    "Bitget: Aturan bonus trading",
    "Bitget: Tabel biaya",
    "Bitget: Membayar biaya trading dengan BGB",
    "Bitget: Verifikasi identitas (KYC)",
    "Bitget: Batas penarikan",
    "Bitget: Ketentuan Penggunaan",
    "Bitget: Yurisdiksi terlarang (Prohibited Jurisdictions)",
    "Bitget: Tentang kami",
    "Bitget: Lisensi regulasi",
    "Bitget: Bukti cadangan (proof of reserves)",
    "Bitget: Dana perlindungan (Protection Fund)",
    "Bitget: Insiden keamanan 24 September 2026",
    "Bitget: Copy trading untuk follower",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures", "Copy trading", "Kontrak perpetual saham & CFD"],
  bonusHeadline: "Paket selamat datang hingga 6.200 USDT",
  benefits: [
    "Hadiah pengguna baru hingga 6.200 USDT, dimulai dengan voucher position boost futures senilai 200 USDT untuk check-in selama tiga hari",
    "Hadiah program referral untuk pengguna yang diundang: airdrop BTC dan Mystery Box hingga 500 dan 1.000 USDT",
    "Satu referral mencakup spot, margin, futures, copy trading, kontrak perpetual saham, dan CFD",
    "Diskon 20% untuk biaya spot dan margin jika Anda membayarnya dengan BGB",
  ],
  benefitNote:
    "Angka 6.200 USDT merupakan batas maksimum: 200 USDT berupa voucher position boost futures, sisanya berasal dari tantangan deposit dan trading yang hanya membayar tingkat tertinggi yang Anda capai, sehingga hadiah teratas mensyaratkan deposit bersih 100.000 USDT dan volume futures 80 juta USDT. Persyaratan harus dipenuhi dalam tujuh hari; untuk futures hanya order taker yang dihitung, sedangkan transaksi dari copy trading, API, dan bot tidak dihitung. Hadiah diklaim secara manual, dan bonus trading tidak bisa ditarik sebagai uang tunai. Hadiah referral bergantung pada keikutsertaan pengundang dalam promosi Bitget dan tidak dibayarkan kepada atau melalui akun afiliasi.",
  headquarters: "Tidak disebutkan oleh Bitget (operator yang disebut dalam Ketentuan Penggunaan: BTG Technology Holdings Limited)",
  regulation:
    "Terdaftar atau berlisensi di Australia (AUSTRAC), El Salvador (BSP, DASP), Argentina (VASP), Afrika Selatan, Meksiko, Mauritius, dan Georgia; sudah mendapat izin tetapi belum dibuka: Uni Eropa (MiCAR, FMA Austria) dan Dubai (VARA)",
  users: "150 juta pengguna terdaftar (menurut Bitget)",
  assets: "600+ pasangan trading spot, 200+ pasangan futures",
  maxLeverage: "Hingga 150x (futures BTC dan ETH)",
  feeNote: "Biaya makin rendah di level VIP yang lebih tinggi.",
  products: ["Futures USDT-M, Coin-M & USDC-M", "Spot", "Margin", "Copy trading", "Bot trading", "Saham tokenisasi & CFD", "Earn", "Bitget Wallet"],
  tagline: "Copy trading kripto mulai 50 USDT",
  quickAnswer:
    "Kode referral Bitget adalah JZVEV1M3. Masukkan kode ini di kolom “Referral code” saat mendaftar – tombol di halaman ini mengisinya secara otomatis dan menguncinya. Kode harus dimasukkan saat pendaftaran: Pusat Bantuan Bitget menyatakan bahwa kode tidak bisa ditambahkan atau diubah sesudahnya, kecuali lewat tiket support. Pengguna baru bisa mengklaim paket selamat datang hingga 6.200 USDT, dimulai dengan voucher futures senilai 200 USDT untuk check-in selama tiga hari.",
  about: [
    "Bitget didirikan pada 2018 dan melaporkan 150 juta pengguna terdaftar serta volume trading harian lebih dari 20 miliar USDT. Exchange ini dikenal lewat copy trading dan menyebut dirinya platform copy trading kripto terbesar: follower memilih lead trader, menentukan jumlah mulai 50 USDT, lalu Bitget menyalin posisi trader tersebut secara otomatis, sementara lead trader menerima bagian dari keuntungan follower.",
    "Platform ini mencantumkan lebih dari 600 pasangan trading spot dan lebih dari 200 pasangan futures, dengan leverage hingga 150x untuk BTC dan ETH serta hingga 10x untuk margin. Pengguna standar membayar 0,1% untuk spot – 0,08% dengan BGB – dan maker 0,02% / taker 0,06% untuk futures USDT-M, Coin-M, dan USDC-M. Bot trading, produk Earn, saham tokenisasi, CFD, dan Bitget Wallet yang bersifat self-custody melengkapi penawarannya.",
    "Bitget memublikasikan bukti cadangan (proof of reserves) berbasis Merkle tree setiap bulan; snapshot 14 Desember 2026 menunjukkan rasio cadangan total 128%, dengan 118% untuk BTC, 107% untuk USDT, dan 138% untuk ETH. Pada 24 September 2026, peretas mencuri sekitar US$388 juta dari hot wallet dan warm wallet Bitget; menurut Bitget, dana perlindungannya (Protection Fund) menutup kerugian itu, dan semua penarikan sudah dibuka kembali pada 2 Oktober. Dana tersebut kini bernilai US$348 juta. Bitget menyebutkan bahwa exchange ini terdaftar atau berlisensi di Australia, El Salvador, Argentina, Afrika Selatan, Meksiko, Mauritius, dan Georgia. Daftar yurisdiksi terlarangnya mencakup seluruh Uni Eropa dan Wilayah Ekonomi Eropa (EEA) serta Amerika Serikat, Kanada, dan Jepang; Bitget EU GmbH mendapat izin berdasarkan MiCAR pada Desember 2026, tetapi layanannya belum dibuka.",
  ],
  highlights: [
    { title: "Berfokus pada copy trading", text: "Ikuti lead trader mulai 50 USDT dan salin posisinya secara otomatis." },
    { title: "Dana perlindungan US$348 juta", text: "Untuk kerugian akibat kejadian yang memengaruhi seluruh platform – dipakai setelah peretasan September 2026." },
    { title: "Cadangan 128%", text: "Bukti cadangan (proof of reserves) bulanan berbasis Merkle tree, snapshot terakhir 14 Desember 2026." },
  ],
  pros: [
    "Copy trading untuk futures dan spot mulai 50 USDT",
    "Bukti cadangan bulanan sebesar 128% dan dana perlindungan senilai US$348 juta",
    "Biaya futures standar maker 0,02% / taker 0,06% dan diskon 20% untuk biaya spot dengan BGB",
    "Tautan referral mengisi kode dan menguncinya, jadi kode tidak mungkin salah ketik",
  ],
  cons: [
    "Kode referral tidak bisa ditambahkan setelah pendaftaran, kecuali lewat tiket support",
    "Tidak tersedia di Uni Eropa dan Wilayah Ekonomi Eropa (EEA), Amerika Serikat, Kanada, Jepang, Singapura, Hong Kong, dan Uni Emirat Arab",
    "Peretas mencuri sekitar US$388 juta dari dompet Bitget pada September 2026, dan penarikan diblokir selama beberapa hari",
    "Hadiah selamat datang tertinggi menuntut deposit dan volume trading yang sangat besar",
    "Copy trading bisa menimbulkan rasa aman yang semu – hasil masa lalu tidak menjamin keuntungan di masa depan",
  ],
  bestFor: ["Trader yang ingin menyalin trader futures berpengalaman", "Trader futures altcoin", "Pengguna yang juga ingin eksposur ke saham lewat kripto"],
  signupTip:
    "Verifikasi identitas segera setelah mendaftar – tanpa itu, Bitget tidak mengizinkan deposit, transaksi, atau penarikan – dan lakukan check-in selama tiga hari untuk mendapatkan voucher position boost futures senilai 200 USDT.",
  safety:
    "Bitget memublikasikan bukti cadangan (proof of reserves) berbasis Merkle tree setiap bulan – total 128% pada snapshot 14 Desember 2026 – dan menyimpan dana perlindungan (Protection Fund) senilai US$348 juta; Bitget sendiri yang menilai klaim atas dana tersebut. Pada 24 September 2026, peretas mencuri sekitar US$388 juta dari hot wallet dan warm wallet. Menurut Bitget, private key dan cold wallet tidak terdampak, dana tersebut menutup kerugiannya, dan penarikan dibuka kembali secara bertahap dari 28 September hingga 2 Oktober. Aktifkan autentikasi dua faktor saat mendaftar. Hasil copy trading adalah kinerja masa lalu dan tidak menjamin keuntungan di masa depan.",
  restricted:
    "Daftar yurisdiksi terlarang Bitget (terakhir diperbarui 18 Desember 2026) mencantumkan semua negara Uni Eropa dan Wilayah Ekonomi Eropa (EEA) serta, antara lain: Belarus, Kanada, Kuba, Hong Kong, Iran, Jepang, Kazakhstan, Malaysia, Korea Utara, Rusia, Singapura, Sudan, Thailand, Uni Emirat Arab, dan Amerika Serikat beserta wilayahnya. Halaman verifikasi Bitget juga menyebut India. Menggunakan VPN untuk menghindari pembatasan ini dilarang.",
  faqs: [
    {
      topic: "referral",
      q: "Apakah kode referral Bitget JZVEV1M3 masih berlaku?",
      a: "Ya. Pada 16 November 2026, tautan di halaman ini membuka halaman pendaftaran referral Bitget dengan JZVEV1M3 yang sudah terisi dan terkunci di kolom kode referral.",
    },
    {
      topic: "referral",
      q: "Mengapa tautan pendaftaran Bitget terbuka di domain atau bahasa yang berbeda?",
      a: "Tautan berbagi Bitget dialihkan lewat beberapa domain milik Bitget sendiri – saat kami periksa, tautan yang sama sekali terbuka di bitget.com dan sekali di bitget.site – dan bisa terbuka dalam bahasa yang dipakai saat tautan dibuat. Kode referral JZVEV1M3 selalu sudah terisi.",
    },
    {
      topic: "referral",
      q: "Transaksi apa saja yang dihitung dalam program referral Bitget?",
      a: "Trading spot termasuk copy trading dan margin, trading futures, kontrak perpetual saham, kontrak perpetual komoditas, trading saham spot, dan trading CFD.",
    },
    {
      topic: "referral",
      q: "Apa itu Mystery Box Bitget?",
      a: "Hadiah dari program referral Bitget. Isinya bisa berupa USDT, bonus trading futures, voucher position boost futures, voucher APR Earn, atau voucher rebate biaya spot, dan harus diklaim dalam 30 hari setelah dikreditkan.",
    },
    {
      topic: "signup",
      q: "Apakah saya perlu dokumen untuk mendaftar di Bitget?",
      a: "Tidak untuk membuat akun – panduan Bitget menyatakan bahwa pendaftaran tidak memerlukan dokumen. Namun, Anda memerlukan dokumen identitas dan pemeriksaan wajah untuk verifikasi identitas sesudahnya, dan tanpa verifikasi itu Anda tidak bisa melakukan deposit, trading, atau penarikan.",
    },
    {
      topic: "signup",
      q: "Apa syarat kata sandi Bitget?",
      a: "Panjang kata sandi Bitget harus antara 8 dan 32 karakter.",
    },
    {
      topic: "signup",
      q: "Bisakah saya mendaftar di Bitget dengan Google atau Telegram?",
      a: "Bisa. Selain alamat email atau nomor ponsel, halaman pendaftaran menyediakan pilihan Google, Apple, Telegram, dan dompet.",
    },
    {
      topic: "signup",
      q: "Apakah Bitget bisa dipakai tanpa KYC?",
      a: "Tidak. Sejak 1 September 2023, semua pengguna baru wajib menyelesaikan verifikasi identitas segera setelah mendaftar; tanpa itu, Bitget tidak mengizinkan deposit, transaksi, atau penarikan.",
    },
    {
      topic: "bonus",
      q: "Berapa bonus selamat datang Bitget untuk pengguna baru?",
      a: "Bitget mengiklankan hadiah pengguna baru hingga 6.200 USDT. Hadiah ini terdiri dari voucher position boost futures BTC USDT-M senilai 200 USDT untuk check-in selama tiga hari serta tantangan deposit dan trading senilai 50, 400, atau 6.000 USDT, dan hanya tingkat tertinggi yang Anda capai yang dibayarkan.",
    },
    {
      topic: "bonus",
      q: "Apa yang harus saya lakukan untuk hadiah 6.000 USDT dari Bitget?",
      a: "Dalam tujuh hari: deposit bersih minimal 100.000 USDT, volume spot 100.000 USDT, dan volume futures 80.000.000 USDT. Tingkat 50 USDT mensyaratkan deposit 1.000 USDT, volume spot 100 USDT, dan volume futures 300.000 USDT. Untuk futures, hanya order taker yang dihitung, sedangkan transaksi dari copy trading, API, dan bot tidak dihitung.",
    },
    {
      topic: "bonus",
      q: "Bisakah saya menarik bonus trading Bitget?",
      a: "Tidak. Bitget menyatakan bahwa bonus trading tidak bisa ditarik dan tidak bisa dicairkan sebagai uang tunai. Menarik dana dalam tiga hari setelah periode tantangan juga membuat hadiah tantangan hangus.",
    },
    {
      topic: "fees",
      q: "Berapa biaya futures Bitget?",
      a: "Pengguna standar membayar maker 0,02% dan taker 0,06% untuk futures USDT-M, Coin-M, dan USDC-M.",
    },
    {
      topic: "fees",
      q: "Berapa diskon biaya dengan BGB di Bitget?",
      a: "Diskonnya 20% untuk biaya spot dan margin, sehingga tarif spot standar turun dari 0,1% menjadi 0,08%. Tabel biaya Bitget tidak mencantumkan diskon BGB untuk futures.",
    },
    {
      topic: "fees",
      q: "Berapa leverage maksimum di Bitget?",
      a: "Hingga 150x untuk futures BTC dan ETH; batas maksimumnya berbeda untuk tiap koin. Trading margin bisa mencapai 10x. Leverage tinggi meningkatkan risiko likuidasi secara tajam.",
    },
    {
      topic: "fees",
      q: "Bagaimana cara kerja copy trading Bitget dan berapa biayanya?",
      a: "Anda memilih lead trader, menentukan jumlah dana – minimal 50 USDT – lalu Bitget menyalin posisi trader tersebut ke akun Anda. Lead trader menerima bagian dari keuntungan Anda; halaman bantuan Bitget sendiri menyebutkan kisaran yang tidak sama untuk bagian ini, jadi periksa tarif yang tertera di profil trader sebelum Anda mengikutinya.",
    },
    {
      topic: "safety",
      q: "Apa itu Protection Fund Bitget?",
      a: "Dana perlindungan yang disimpan Bitget untuk menutup kerugian pengguna akibat kejadian yang memengaruhi seluruh platform dan bukan disebabkan oleh tindakan pengguna sendiri. Menurut Bitget, nilainya US$348 juta dan disimpan dalam bentuk 4.204,71 BTC dan 150 juta USDGO; Bitget sendiri yang menilai setiap klaim. Bitget menyatakan bahwa dana ini menutup kerugian sekitar US$388 juta akibat peretasan 24 September 2026 dan sejak itu isinya sudah ditambah lagi.",
    },
    {
      topic: "safety",
      q: "Apakah Bitget tersedia di Amerika Serikat atau Jerman?",
      a: "Tidak. Amerika Serikat dan Jerman sama-sama tercantum dalam daftar yurisdiksi terlarang Bitget, begitu pula semua negara lain di Uni Eropa dan Wilayah Ekonomi Eropa (EEA). Bitget EU GmbH mendapat izin berdasarkan MiCAR pada Desember 2026, tetapi layanannya belum dibuka.",
    },
    {
      topic: "safety",
      q: "Apakah Bitget memublikasikan bukti cadangan (proof of reserves)?",
      a: "Ya, setiap bulan, dalam bentuk bukti berbasis Merkle tree. Snapshot 14 Desember 2026 menunjukkan rasio cadangan total 128%: 118% untuk BTC, 107% untuk USDT, dan 138% untuk ETH.",
    },
    {
      topic: "safety",
      q: "Apakah Bitget pernah diretas?",
      a: "Ya. Pada 24 September 2026, peretas memanfaatkan celah di produk keamanan pihak ketiga untuk memindahkan sekitar US$388 juta dari hot wallet dan warm wallet Bitget. Bitget memblokir penarikan pada hari yang sama dan membukanya kembali secara bertahap: BTC pada 28 September, ETH pada 29 September, USDT pada 30 September, dan semua koin lainnya pada 2 Oktober. Menurut Bitget, cold wallet dan private key tidak terdampak, dan saldo akun tidak berubah. Mandiant dan SlowMist telah memublikasikan laporan investigasi.",
    },
  ],
};
