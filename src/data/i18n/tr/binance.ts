import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Kaydın son adımındaki “Referral ID (Optional)” alanı",
    apply:
      "Kodu kaydın son adımındaki “Referral ID (Optional)” alanına gir ya da bu sayfadaki kayıt bağlantısını aç; bağlantı kodu senin yerine otomatik olarak doldurur.",
    whereToEnter:
      "Binance referans kodunu hem web sitesinde hem de uygulamada kaydın son adımında ister – yani e-posta adresini ya da telefon numaranı doğrulayıp şifreni belirledikten sonra. Bir referans bağlantısıyla gelirsen Binance kodu senin yerine doldurur ve yanında yeşil bir onay işaretiyle birlikte “Linked” ibaresini gösterir. Aksi halde “Referral ID (Optional)” alanına NAKAMOTOS yaz. Bu adım isteğe bağlıdır ve atlanabilir.",
    afterSignupShort: "Evet – 30 gün içinde, ilk para yatırma veya işlemden önce",
    afterSignup:
      "Evet, ama belirli şartlarla. Binance'in standart bağlama yoluyla, eksik bir referans kodunu borsanın referans bağlama sayfasında (binance.com/en/activity/referral/bind-ref) şu durumlarda sonradan bağlayabilirsin: hesabının açılışının üzerinden henüz 30 gün geçmediyse, hesapta hiç para yatırma veya işlem hareketi yoksa, hesap henüz bir referansa bağlı değilse ve bir ana hesapsa; ayrıca kimlik doğrulaman son 180 gün içinde başka bir hesapta kullanılmadıysa ve hesap wash trading nedeniyle işaretlenmemişse. Binance'e göre referans bir kez bağlandıktan sonra değiştirilemez ve kaldırılamaz. Davet edeni olmayan bazı mevcut hesaplar için Binance ayrı bir talep de tanımlıyor: Affiliate Rebind (affiliate aracılığıyla yeniden bağlama). Talebi affiliate başlatır; Binance kendi koşullarını koyar – bunların arasında son 90 günde 5.000 USD'den az işlem hacmi ve talepten sonraki 30 gün içinde 150.000 USD hacim de var – ve onayı garanti etmez. Bu kadar işlem yapmak komisyon maliyeti doğurur ve gerçek bir zarar riski taşır; bu yüzden Affiliate Rebind asla daha fazla işlem yapmak için bir neden değildir.",
    inviteeReward:
      "NAKAMOTOS, işlem komisyonlarının %20'ye varan kısmını sana geri verir: 17 Aralık 2026'da Binance'in bu koda ait kayıt sayfasında “Son of Nakamoto (Code: NAKAMOTOS)” ibaresi “Up to 20% trade rebates” ile birlikte yer alıyordu. Binance iadeyi her saat toplar ve komisyon kesilen her işlemden sonra yaklaşık altı saat içinde Spot hesabına yatırır. Bunun yanında NAKAMOTOS, Binance'in Affiliate-Boosted Welcome Bonus kampanyasına bağlı bir affiliate (iş ortağı) kodudur: kayıttan hemen sonra 100 USD'ye kadar değerinde görevler, kimliğini 30 gün içinde doğruladıktan sonra da 19.700 USD'ye kadar değerinde yedi para yatırma ve işlem kademesi – toplamda 19.800 USD'ye kadar kupon.",
    guide: [
      "Binance'te iki ayrı referans modu var ve yeni bir kullanıcı yalnızca birine dahil olabilir. Komisyon paylaşan bir bağlantı – örneğin bu sayfadaki binance.com/join?ref=NAKAMOTOS – Pro tarafında çalışır: davet eden kişi senin işlem ücretlerinden komisyon kazanır ve bunun bir kısmını sana iade olarak geri verir. Diğer mod olan Referral Lite ise küçük ilk alımlar ve ilk işlemler için komisyon iade kuponlarıyla çalışır; Binance bu kuponları NAKAMOTOS gibi komisyon paylaşan bir kodla yapılan kayıtlarda vermez.",
      "Tek bir referans Spot, Marjin ve Vadeli İşlemler için geçerlidir. Daha sonra bir Vadeli İşlemler hesabı açtığında Binance ikinci, isteğe bağlı bir “Futures Referral ID” alanı gösterir. Bu alan yalnızca ana hesabını davet eden kişinin kodunu kabul eder: NAKAMOTOS ile kayıt olduysan buraya yine NAKAMOTOS yaz ya da alanı boş bırak.",
      "Nerede yaşadığın önemli. 1 Temmuz 2026'dan bu yana AEA (Avrupa Ekonomik Alanı) ülkelerinde kayıtlı kullanıcılar Binance referans programına hiçbir şekilde katılamıyor. Binance'in Referral Program Additional Notes (referans programına ek notlar) sayfası ayrıca Singapur'da yaşayanları, Binance FZE (Binance'in Dubai'deki şirketi) ve Binance Israel kullanıcılarını, davet edilen kullanıcı olarak Japonya'da yaşayanları, Türkiye'de bulunan kullanıcıları ve Hong Kong'da yaşayan davet edilen kullanıcıları da programın dışında tutuyor; Birleşik Krallık'taki kullanıcılar için ise Binance referans komisyonlarını kaldırdı. Binance'in hizmet verdiği ülkelerden yine hesap açabilirsin, ancak bu durumda referansın hiçbir etkisi olmaz.",
    ],
  },
  signup: {
    methods: ["e-posta adresi", "telefon numarası", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Binance kayıt sayfasını aç",
        text: "Bu sayfadaki kayıt butonunu kullan. Buton, referansın eklenmiş olduğu Binance kayıt sayfasını açar – Binance formun yanında “Son of Nakamoto (Code: NAKAMOTOS)” ibaresini gösterir.",
      },
      {
        title: "E-posta adresini veya telefon numaranı gir",
        text: "Ya da Google, Apple veya Telegram ile devam et. İlerlemek için Kullanım Koşullarını ve Gizlilik Bildirimini kabul et.",
      },
      {
        title: "6 haneli kodu onayla",
        text: "Binance, e-postana veya telefonuna 6 haneli bir doğrulama kodu gönderir. Kod 30 dakika boyunca geçerlidir.",
      },
      {
        title: "Şifreni belirle",
        text: "En az 8 karakter; içinde bir büyük harf ve bir rakam bulunmalı.",
      },
      {
        title: "Referans kodunu kontrol et",
        text: "Son adımda Referral ID alanı yeşil bir onay işareti ve “Linked” ibaresiyle zaten dolu olmalı. Alan boşsa NAKAMOTOS yaz – referans istemiyorsan bu adımı atla.",
      },
      {
        title: "Kimliğini doğrula",
        text: "Ardından Binance seni kimlik doğrulamaya yönlendirir. Her yeni kullanıcının para yatırmadan veya işlem yapmadan önce bu adımı tamamlaması gerekir.",
      },
    ],
    kycShort: "Tüm ürünler için zorunlu",
    kyc: "Evet. Binance, her yeni kullanıcının herhangi bir ürünü kullanmadan önce kimlik doğrulamasını tamamlamasını (“Verified” durumu) şart koşar – kripto para yatırma ve alım satım işlemleri de buna dahildir. Bir belge seçer, yükler ve canlılık kontrolünden geçersin; Binance'e göre inceleme genellikle 48 saat içinde tamamlanır. Hiç doğrulama yapmamış eski hesaplar yalnızca para çekebilir.",
    documents:
      "Çoğu kullanıcı pasaport, ulusal kimlik kartı veya sürücü belgesiyle doğrulama yapabilir; ardından bir canlılık (yüz) kontrolü gelir.",
    minAge: "18 yaş ya da yaşadığın yerde reşit olma yaşı daha yüksekse o yaş (Binance Kullanım Koşulları)",
  },
  welcomeTasks: [
    { task: "Kayıttan sonra: başlangıç görevleri", reward: "100 USD'ye kadar" },
    { task: "Kimlik doğrulamasından sonra, 1. kademe: 7 gün içinde 100 USD net para yatırma ve 3.000 USD Spot işlem hacmi", reward: "100 USD'ye kadar" },
    { task: "2. kademe: 7 gün içinde 200 USD net para yatırma ve 10.000 USD Spot işlem hacmi", reward: "200 USD'ye kadar" },
    { task: "3. kademe: 7 gün içinde 500 USD net para yatırma ve 30.000 USD Spot işlem hacmi", reward: "400 USD'ye kadar" },
    { task: "4. kademe: 14 gün içinde 2.000 USD net para yatırma ve 500.000 USD Spot veya vadeli işlem hacmi", reward: "1.000 USD'ye kadar" },
    { task: "5. kademe: 14 gün içinde 5.000 USD net para yatırma ve 5.000.000 USD Spot veya vadeli işlem hacmi", reward: "3.000 USD'ye kadar" },
    { task: "6. kademe: 30 gün içinde 10.000 USD net para yatırma ve 20.000.000 USD Spot veya vadeli işlem hacmi", reward: "5.000 USD'ye kadar" },
    { task: "7. kademe: 30 gün içinde 20.000 USD net para yatırma ve 50.000.000 USD Spot veya vadeli işlem hacmi", reward: "10.000 USD'ye kadar" },
  ],
  tokenDiscount:
    "Komisyonları BNB ile ödersen Spot komisyonlarında %25 (%0,10 yerine %0,075), USDⓈ-M vadeli işlem komisyonlarında ise %10 indirim alırsın (%0,02 / %0,05 yerine %0,018 maker / %0,045 taker).",
  extraFeeMarkets: ["COIN-M vadeli işlemler"],
  sourceLabels: [
    "Binance: Web sitesinde kayıt olma (referans adımı)",
    "Binance: Uygulamada kayıt olma",
    "Binance: Kayıttan sonra referans kodu bağlama",
    "Binance: Affiliates Rebind özelliği (mevcut hesaplar için ayrı talep)",
    "Binance: Referral Pro ve Referral Lite modları",
    "Binance: Referral Program Additional Notes (bölgesel kısıtlamalar)",
    "Binance: Yeni kullanıcı hoş geldin ödülleri (komisyon iade kuponları)",
    "Binance: Affiliate-Boosted Welcome Bonus (görevler ve kademeler)",
    "Binance: Spot işlem komisyon oranları",
    "Binance: USDⓈ-M vadeli işlem komisyon oranları",
    "Binance: COIN-M vadeli işlem komisyon oranları",
    "Binance: USDⓈ-M vadeli işlemlerde kaldıraç ve marjin",
    "Binance: Yeni vadeli işlem hesaplarında kaldıraç sınırları",
    "Binance: Kimlik doğrulama",
    "Binance: Kullanım Koşulları",
    "Binance: Yasaklı ülkeler listesi",
    "Binance: Lisanslar ve kayıtlar",
    "Binance: Rezerv kanıtı (Proof of Reserves)",
    "Binance: SAFU fonu",
    "Binance: Hakkında",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Marjin", "Vadeli İşlemler"],
  bonusHeadline: "%20'ye varan komisyon iadesi ve 19.800 USD'ye kadar hoş geldin bonusu",
  titleOffer: "%20'ye ve 19.800 $'a Kadar",
  codePage: {
    top: ["binance.com'da da: ", "Binance referans kodu", " NAKAMOTOS sayfası."],
    inText: ["İade ve hoş geldin bonusu ", "binance.com'daki NAKAMOTOS sayfasında", " da özetleniyor; oradaki kayıt düğmesi kodu kendisi giriyor."],
  },
  benefits: [
    "İşlem komisyonlarının %20'ye varan kısmı sana geri döner – Binance'in bu koda ait kayıt sayfasının gösterdiği gibi",
    "Affiliate hoş geldin bonusu: kayıttan sonra 100 USD'ye kadar görevler, 30 gün içinde yapılan kimlik doğrulamasının ardından yedi kademede 19.700 USD'ye kadar daha",
    "Tek referans Spot, Marjin ve Vadeli İşlemler için geçerli – ikinci bir koda gerek yok",
    "Komisyonları BNB ile ödediğinde Spot komisyonlarında %25, USDⓈ-M vadeli işlem komisyonlarında %10 indirim",
    "Para yatırmadıysan ve işlem yapmadıysan kod, Binance'in standart bağlama yoluyla kayıttan sonraki 30 güne kadar hâlâ bağlanabilir",
  ],
  benefitNote:
    "Hoş geldin bonusu, Binance'in Affiliate-Boosted Welcome Bonus kampanyasıdır. Yalnızca NAKAMOTOS gibi onaylı bir affiliate'in bağlantısıyla yapılan kayıtlarda geçerlidir (19 Aralık 2026'da kontrol edildi; 17 Aralık 2026'da NAKAMOTOS kodunun kayıt sayfasında “Up to $19,800 new user bonus” yazıyordu). Binance ödülleri Rewards Hub'da kupon olarak verir. 19.700 USD'ye kadar değerindeki görevler kimlik doğrulamasından sonraki 2 saat içinde tanımlanır; bunun için kimliğini kayıttan sonraki 30 gün içinde doğrulaman gerekir. Her kademe 7 ila 30 gün içinde net para yatırma ve işlem hacmi ister: ilk kademede 100 USD ve 3.000 USD, tam tutar için gereken son kademede ise 20.000 USD ve 50.000.000 USD. Binance bu görevleri her affiliate için kayan her 30 günlük dönemde ilk 1.000 yeni kullanıcıya verir, kullanıcıya ve bölgeye göre farklı görevler gösterebilir ve kampanyayı önceden haber vermeden değiştirebilir. Referans programının geçerli olmadığı yerlerde, örneğin AEA'da, bonus da geçerli olmaz.",
  headquarters: "Abu Dabi'deki ADGM lisanslı şirketler üzerinden işletiliyor",
  regulation:
    "ADGM FSRA (Abu Dabi) tarafından düzenleniyor; Dubai (VARA), Bahreyn, Kazakistan, Avustralya ve Japonya dahil başka lisans ve kayıtlar",
  users: "320 milyondan fazla kayıtlı kullanıcı (Binance'e göre)",
  assets: "600+ kripto para",
  maxLeverage: "150x'e kadar (BTCUSDT ve ETHUSDT sürekli vadeli kontratları)",
  feeNote: "Daha yüksek VIP seviyeleri oranları daha da düşürür.",
  products: [
    "Spot",
    "Marjin",
    "USDⓈ-M ve COIN-M vadeli işlemler",
    "Opsiyon",
    "Kopya işlem (copy trading)",
    "Trading botları",
    "Earn ve Launchpool",
  ],
  tagline: "Açık pozisyona göre en büyük türev piyasası",
  quickAnswer:
    "Binance referans kodu: NAKAMOTOS. Bu kod, işlem komisyonlarının %20'ye varan kısmını sana geri verir ve Binance'in 19.800 USD'ye kadar kupon değerindeki hoş geldin bonusunun kilidini açar: kayıttan sonra 100 USD'ye kadar, kalanı ise kimlik doğrulamasından sonra para yatırma ve işlem görevleriyle. Kodu kaydın son adımındaki “Referral ID (Optional)” alanına gir; bu sayfadaki buton kodu senin yerine doldurur. Girmeyi mi unuttun? Herhangi bir para yatırma veya işlemden önce olmak şartıyla kodu Binance'in standart bağlama yoluyla 30 gün içinde bağlayabilirsin. AEA sakinleri 1 Temmuz 2026'dan bu yana referans programının dışında. Kod 17 Aralık 2026'da kontrol edildi. NAKAMOTOS bizim kodumuz: Binance bize komisyon öder, sana ek bir maliyeti olmaz.",
  about: [
    "Binance Temmuz 2017'de faaliyete geçti ve kendi açıklamasına göre 180 gün içinde dünyanın en büyük kripto para borsası oldu. Bugün 180'den fazla ülkede 320 milyonun üzerinde kayıtlı kullanıcısı olduğunu açıklıyor ve 600'den fazla kripto parayı listeliyor. Türev ürünlerde, burada karşılaştırdığımız yedi borsanın en büyüğü: piyasa verilerimizin tarihinde, CoinMarketCap türev sıralamasında kendisinden sonra gelen üç borsanın toplamından daha fazla açık pozisyona (open interest) sahipti. Açık pozisyon işlem maliyetlerini değil, büyüklüğü gösterir – alış-satış makasını (spread) ve kaymayı (slippage) ölçmedik.",
    "Tek bir girişle Spot ve marjin işlemlerine, USDⓈ teminatlı ve coin teminatlı vadeli işlemlere, opsiyonlara, trading botlarına ve kopya işleme, ayrıca Earn ve Launchpool ürünlerine erişirsin. USDⓈ-M vadeli işlemlerde kaldıraç, 300.000 USDT'ye kadar olan pozisyonlarda BTCUSDT ve ETHUSDT sürekli vadeli kontratlarında (perpetual) 150x'e kadar çıkar; coin teminatlı kontratlarda üst sınır 125x. Yeni vadeli işlem hesapları ilk 30 gün boyunca 20x'ten fazla kaldıraç kullanamaz.",
    "Binance.com, üç lisanslı şirket aracılığıyla Abu Dhabi Global Market (ADGM) bünyesindeki Financial Services Regulatory Authority tarafından düzenleniyor. Binance ayrıca Dubai (VARA), Bahreyn, Kazakistan, Avustralya (AUSTRAC), Hindistan, Endonezya, Japonya, Yeni Zelanda, Tayland, Meksika, El Salvador, Arjantin, Brezilya ve Güney Afrika'daki lisans ve kayıtlarını listeliyor. Binance bir rezerv kanıtı yayımlıyor ve giriş yapmış kullanıcıların kendi bakiyelerinin buna dahil olduğunu kontrol etmesine olanak tanıyor; SAFU acil durum fonunda ise Şubat 2026 itibarıyla yaklaşık 1 milyar ABD doları bulunuyordu.",
  ],
  highlights: [
    { title: "En büyük türev piyasası", text: "CoinMarketCap türev sıralamasında açık pozisyona göre 1. sırada." },
    { title: "Düşük vadeli işlem komisyonu", text: "Standart seviyede %0,02 maker / %0,05 taker, BNB ile %10 daha az." },
    { title: "Her şey tek uygulamada", text: "Vadeli işlemler, opsiyonlar, botlar, kopya işlem ve Earn tek bir hesapta." },
  ],
  pros: [
    "CoinMarketCap türev sıralamasındaki en yüksek açık pozisyon",
    "Ek BNB indirimiyle rekabetçi standart komisyonlar",
    "Yayımlanmış bir rezerv kanıtı ve yaklaşık 1 milyar ABD dolarlık SAFU fonu",
    "Eksik referans kodu, herhangi bir para yatırma veya işlemden önce standart bağlama yoluyla 30 gün içinde hâlâ bağlanabiliyor",
  ],
  cons: [
    "ABD, Kanada ve Hollanda'da kullanılamıyor",
    "Para yatırmadan veya işlem yapmadan önce kimlik doğrulama zorunlu",
    "Yeni vadeli işlem hesaplarında kaldıraç ilk 30 gün 20x ile sınırlı",
    "AEA sakinleri Temmuz 2026'dan bu yana referans programının dışında",
  ],
  bestFor: [
    "En büyük türev piyasasını isteyen aktif vadeli işlem trader'ları",
    "Her şey için tek bir platform isteyen trader'lar",
    "VIP seviyelerinden yararlanan yüksek hacimli kullanıcılar",
  ],
  firstTrade: {
    heading: "Para yatırdın ama iade gelmedi mi? İlk işlemini yap",
    intro:
      "NAKAMOTOS iadesi, ödediğin işlem komisyonlarının bir payıdır. Tek başına para yatırmak komisyon doğurmaz; bu yüzden ilk işlemine kadar geri bir şey gelmez – ve yeni kullanıcıların çoğu para yatırdıktan hemen sonra duruyor.",
    steps: [
      { title: "Spot işlem ekranını aç", text: "Uygulamada Trade'e dokun, web sitesinde Trade → Spot'u aç ve BTC/USDT gibi bir parite seç." },
      { title: "Küçük bir emir ver", text: "Piyasa emriyle ya da limit emriyle küçük bir miktar al – normal bir kullanıcı olarak iki durumda da aynı %0,10 Spot komisyonunu ödersin. Emir formu, Binance'in o parite için kabul ettiği en küçük tutarı gösterir." },
      { title: "Komisyonu BNB ile öde", text: "Spot cüzdanında BNB varsa ve BNB ile komisyon ödeme açıksa Spot komisyonu %25 düşer – NAKAMOTOS iadesi bunun üzerine eklenir." },
      { title: "İadeyi bul", text: "Binance iadeyi her saat toplar ve komisyon kesilen her işlemden sonra yaklaşık altı saat içinde Spot hesabına yatırır; işlem geçmişin her işlemin ne kadar komisyon tuttuğunu gösterir." },
      { title: "Hoş geldin görevlerine bak", text: "Uygulamada Rewards Hub'ı aç: hoş geldin görevlerinin belirli bir gün sayısı içinde tamamlanması gerekir, bu yüzden ilk para yatırma işleminin hemen ardından onlara göz at." },
    ],
    note: "Yalnızca kaybetmeyi göze alabileceğin parayla işlem yap. İade komisyonlarını düşürür; seni fiyat kayıplarına karşı korumaz.",
  },
  signupTip:
    "Kimlik doğrulamayı hemen tamamla: Binance yeni hesapların doğrulama olmadan para yatırmasına veya işlem yapmasına izin vermiyor, 19.700 USD'ye kadar değerindeki hoş geldin kademeleri de yalnızca kayıttan sonraki 30 gün içinde doğrulanırsan tanımlanıyor.",
  safety:
    "Binance bir rezerv kanıtı yayımlıyor ve giriş yapmış kullanıcıların kendi bakiyelerinin buna dahil olduğunu kontrol etmesine olanak tanıyor. Kayıttan hemen sonra iki faktörlü kimlik doğrulamayı aç – Binance en az bir 2FA yöntemi öneriyor. SAFU fonunun amacı, olağanüstü durumlarda kullanıcıları korumak. Hiçbir merkezi borsa risksiz değildir; bu yüzden orada yalnızca aktif olarak işlem yaptığın fonları tut.",
  restricted:
    "Binance'in yasaklı ülkeler listesinde (5 Ocak 2026'da güncellendi) şunlar yer alıyor: ABD, Kanada, Hollanda, Küba, Kuzey Kore, İran, Kırım ve sözde Donetsk ve Luhansk Halk Cumhuriyetleri.",
  faqs: [
    {
      topic: "referral",
      q: "NAKAMOTOS Binance referans kodu geçerli mi?",
      a: "Evet. 17 Aralık 2026'da binance.com/join?ref=NAKAMOTOS bağlantısı Binance'in kendi kayıt sayfasını açtı ve sayfa, kayıt formunun yanında “Son of Nakamoto (Code: NAKAMOTOS)” ibaresini “Up to 20% trade rebates” ve “Up to $19,800 new user bonus” ibareleriyle birlikte gösterdi.",
    },
    {
      topic: "referral",
      q: "Binance Referral Pro ile Referral Lite arasındaki fark nedir?",
      a: "İkisi ayrı modlardır ve yeni bir kullanıcı yalnızca birinde yer alabilir. Referral Pro modunda davet eden kişi senin işlem ücretlerinden komisyon kazanır ve bunun bir kısmını iade şeklinde seninle paylaşabilir. Referral Lite modunda ise iki taraf da küçük ilk alım ve ilk işlem görevlerini tamamladığında komisyon iade kuponu alır. NAKAMOTOS komisyonları seninle paylaştığı için Pro tarafında çalışır ve Lite kuponları geçerli değildir.",
    },
    {
      topic: "referral",
      q: "Binance Futures için ayrı bir referans kodu var mı?",
      a: "Binance, bir Vadeli İşlemler hesabı açtığında isteğe bağlı bir “Futures Referral ID” alanı gösterir. Bu alan yalnızca kayıt olurken kodunu veya bağlantısını kullandığın davet edenin kodunu kabul eder – NAKAMOTOS ile kayıt olduysan bu kod yine NAKAMOTOS olur – dolayısıyla tek bir referans Spot, Marjin ve Vadeli İşlemler için geçerli olur.",
    },
    {
      topic: "referral",
      q: "Binance referans kodunu sonradan değiştirebilir miyim?",
      a: "Hayır. Binance, referans ilişkisi bir kez kurulduktan sonra değiştirilemeyeceğini ve kaldırılamayacağını belirtiyor. Yalnızca hiçbir referansa bağlı olmayan bir hesap kod bağlayabilir: standart bağlama yoluyla, kayıttan sonraki 30 gün içinde ve ilk para yatırma ya da ilk işlemden önce; ya da – bazı mevcut hesaplar için – kendi koşulları olan ve onayı garanti edilmeyen ayrı Affiliate Rebind talebiyle.",
    },
    {
      topic: "referral",
      q: "Binance referans kodu AB'de geçerli mi?",
      a: "Artık değil. Binance'in Referral Program Additional Notes sayfasına göre AEA ülkelerinde kayıtlı kullanıcılar 1 Temmuz 2026'dan bu yana Binance referans programına katılma hakkına sahip değil. Aynı notlar Singapur, Binance FZE (Dubai) ve Binance Israel kullanıcılarını, davet edilen kullanıcı olarak Japonya'da yaşayanları, Türkiye'de bulunan kullanıcıları ve Hong Kong'da yaşayan davet edilen kullanıcıları da hariç tutuyor; Birleşik Krallık'taki kullanıcılar için ise referans komisyonu ödenmiyor.",
    },
    {
      topic: "signup",
      q: "Binance'e Google, Apple veya Telegram ile kayıt olabilir miyim?",
      a: "Evet. Binance'in kayıt sayfası, e-posta adresi veya telefon numarasının yanı sıra “Continue with Google”, “Continue with Apple” ve “Continue with Telegram” seçeneklerini de sunuyor.",
    },
    {
      topic: "signup",
      q: "Binance şifresi nasıl olmalı?",
      a: "Binance şifresi en az 8 karakterden oluşmalı ve bir büyük harf ile bir rakam içermelidir.",
    },
    {
      topic: "signup",
      q: "Binance doğrulama kodu ne kadar süre geçerli?",
      a: "Binance'in kayıt sırasında e-postana veya telefonuna gönderdiği 6 haneli kod 30 dakika boyunca geçerlidir.",
    },
    {
      topic: "signup",
      q: "Binance kimlik doğrulama ne kadar sürer?",
      a: "Binance'e göre inceleme, belgeni gönderip canlılık kontrolünden geçtikten sonra genellikle 48 saat içinde tamamlanır.",
    },
    {
      topic: "signup",
      q: "Binance KYC olmadan kullanılabilir mi?",
      a: "Hayır. Tüm yeni kullanıcıların, kripto para yatırma ve alım satım dahil Binance ürünlerini kullanabilmesi için önce doğrulanmış olması gerekir. Doğrulanmamış eski hesaplar yalnızca para çekebilir.",
    },
    {
      topic: "bonus",
      q: "Binance yeni kullanıcı hoş geldin bonusu nedir?",
      a: "NAKAMOTOS gibi bir affiliate koduyla bu, Binance'in 19.800 USD'ye kadar kupon değerindeki Affiliate-Boosted Welcome Bonus kampanyasıdır. Kayıttan sonra 100 USD'ye kadar değerinde görevler görünür. Kimlik doğrulamasından sonraki 2 saat içinde Binance 19.700 USD'ye kadar değerinde yedi kademe ekler; her biri 7 ila 30 gün içinde net para yatırma ve işlem hacmi ister – ilk kademede 100 USD ve 3.000 USD'den son kademede 20.000 USD ve 50.000.000 USD'ye kadar. Kimliğini kayıttan sonraki 30 gün içinde doğrula, aksi halde ikinci kısım tanımlanmaz.",
    },
    {
      topic: "bonus",
      q: "Binance hoş geldin bonusu çekilebilir mi?",
      a: "Nakit olarak değil. Binance ödülleri nakit bakiye olarak değil, Rewards Hub'da kupon olarak verir. Her kuponun ne için kullanılabileceği ve ne zaman sona ereceği Rewards Hub'da görünür.",
    },
    {
      topic: "bonus",
      q: "Binance hoş geldin kuponlarından hangi ülkeler yararlanamaz?",
      a: "Bonus geçerli bir referans gerektirdiği için Binance referans programının kapalı olduğu yerlerde, örneğin 1 Temmuz 2026'dan bu yana AEA'da geçerli değildir. Hoş geldin kuponları için Binance'in koşulları ayrıca, diğerlerinin yanı sıra şu ülkeleri kapsam dışında bırakıyor: Birleşik Krallık, ABD, Kanada, Hollanda, Hırvatistan, Norveç, İzlanda, Lihtenştayn, Sırbistan, Arnavutluk, Rusya, Japonya, Singapur ve Hong Kong. Tam liste, Binance'in hoş geldin ödülleriyle ilgili yardım makalesinde yer alıyor.",
    },
    {
      topic: "fees",
      q: "Binance BNB komisyon indirimi ne kadar?",
      a: "Komisyonları BNB ile ödemek Spot komisyonlarını %25 düşürür – normal kullanıcılar için %0,10 yerine %0,075 – ve USDⓈ-M vadeli işlem komisyonlarını %10 azaltır; böylece maker %0,018, taker %0,045 olur.",
    },
    {
      topic: "fees",
      q: "Binance'te maksimum kaldıraç ne kadar?",
      a: "300.000 USDT'ye kadar olan pozisyonlarda BTCUSDT ve ETHUSDT USDⓈ-M sürekli vadeli kontratlarında 150x'e, coin teminatlı BTCUSD sürekli kontratında ise 125x'e kadar. Açılışının üzerinden 30 gün geçmemiş vadeli işlem hesapları 20x'ten fazla kaldıraç kullanamaz. Yüksek kaldıraç likidasyon riskini keskin biçimde artırır.",
    },
    {
      topic: "fees",
      q: "Binance COIN-M vadeli işlem komisyonları ne kadar?",
      a: "Normal kullanıcılar COIN-M vadeli işlemlerde %0,02 maker ve %0,05 taker öder; bu oranlar USDT teminatlı USDⓈ-M kontratlarıyla aynıdır.",
    },
    {
      topic: "safety",
      q: "Binance ABD'de kullanılabilir mi?",
      a: "Hayır. ABD, Kanada ve Hollanda ile birlikte Binance'in yasaklı ülkeler listesinde yer alıyor.",
    },
    {
      topic: "safety",
      q: "Binance SAFU fonu nedir?",
      a: "SAFU (Secure Asset Fund for Users), Binance'in olağanüstü durumlarda kullanıcıların varlıklarını korumak için kurduğu bir fondur. Binance'e göre fonda Şubat 2026 itibarıyla yaklaşık 1 milyar ABD doları değerinde kripto varlık bulunuyordu ve fon 800 milyon ABD dolarının altına düşerse yeniden takviye ediliyor.",
    },
    {
      topic: "safety",
      q: "Binance rezerv kanıtı nasıl kontrol edilir?",
      a: "Binance rezerv kanıtını kendi rezerv kanıtı sayfasında yayımlıyor; giriş yapmış kullanıcılar kendi bakiyelerinin buna dahil olduğunu kontrol edebiliyor.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS en iyi Binance referans kodu mu?",
      a: "Kodlar, sahibinin işlem komisyonlarından geri verdiği pay ve bir affiliate hoş geldin teklifi içerip içermedikleri bakımından farklıdır. NAKAMOTOS, kayıt sayfasının gösterdiği gibi (“Up to 20% trade rebates”) işlem komisyonlarının %20'ye varan kısmını sana geri verir ve 19.800 USD'ye kadar hoş geldin bonusunu içerir. Kayıt olmadan önce bir kodun kayıt sayfasını aç ve orada ne gösterildiğini oku; kayıt sayfasının gösterdiğinden fazlasını vaat eden bir sayfaya güvenme.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS komisyonlarımın ne kadarını geri verir?",
      a: "%20'ye kadar – Binance'in bu koda ait kayıt sayfasının gösterdiği gibi (“Up to 20% trade rebates”). Kayıt sayfasının gösterdiğinden fazlasını vaat eden bir sayfaya güvenme.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS resmi bir Binance referans kodu mu?",
      a: "NAKAMOTOS gerçek bir Binance affiliate kodudur: Binance'in kendi kayıt sayfası, kodun sahibini adıyla gösterir: “Son of Nakamoto (Code: NAKAMOTOS)”. Bu web sitesi bağımsızdır ve Binance tarafından işletilmez. NAKAMOTOS bizim kodumuz; bu yüzden Binance bize senin işlem komisyonların üzerinden bir komisyon öder, sana ek bir maliyeti olmaz.",
    },
  ],
};
