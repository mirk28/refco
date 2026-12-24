import type { AlternativesText } from "../../../types";

export const kucoin: AlternativesText = {
  role: "Ücretsiz trading botları",
  pick: "KuCoin ücretsiz trading botları sunuyor, ancak AB hukuku KuCoin ile işlem yapılmasını yasaklıyor",
  pitch:
    "KuCoin 1.000'den fazla token listeliyor ve otomatik işlemi kolaylaştırıyor: Trading botlarının işlem ücreti dışında hiçbir maliyeti yok. Vadeli işlemlerde komisyon %0,02 maker / %0,06 taker, kaldıraç BTCUSDT sürekli vadeli kontratında 125x'e kadar; referans ilişkisi ise 365 gün sürüyor. AB'de yaşayanlar KuCoin'i kullanamaz: 18 Aralık 2026'dan bu yana AB hukuku KuCoin Global ile işlem yapılmasını yasaklıyor.",
  chooseIf: [
    "KuCoin'in botlarını ücretsiz kullanarak işlemlerini otomatikleştirmek istiyorsan",
    "1.000'den fazla listelenmiş token ve 1.300+ parite arasında altcoin arıyorsan",
    "Kayıtta referans kodunu kaçırmış olma ihtimalin varsa – KuCoin'in Yardım Merkezi'nde bir “Link Referrer” talebi bulunuyor",
  ],
  thinkTwiceIf: [
    "KuCoin Global ile işlemlerin 18 Aralık 2026'dan bu yana yasak olduğu AB'de ya da ABD'de, Singapur'da, Hong Kong'da veya Kanada'nın Ontario ve Britanya Kolumbiyası eyaletlerinde yaşıyorsan",
    "Küçük tokenlarla işlem yapıyorsan – B ve C sınıfı tokenlarda Spot komisyonu %0,20 ve %0,30'a çıkıyor",
    "Opsiyon işlemi yapmak istiyorsan – KuCoin opsiyon işlemlerini 15 Ocak 2026'da kapattı",
  ],
  intro:
    "KuCoin denince akla ücretsiz trading botları ve uzun bir altcoin listesi geliyor. KuCoin alternatifi aramanın başlıca nedenleri: AB hukukunun 18 Aralık 2026'dan bu yana KuCoin Global ile işlem yapılmasını yasaklaması, borsanın Ocak 2025'te ABD'li kullanıcıların hesaplarını kapatması, Singapur, Hong Kong ve Kanada'nın bazı bölgelerinin kısıtlı olması ya da KuCoin'dekinden daha büyük bir vadeli işlem piyasası arayışı. Bu sayfa en yakın altı alternatifi, borsaların kendi sitelerindeki rakamlarla KuCoin ile karşılaştırıyor.",
  reasons: [
    {
      title: "AB, KuCoin ile işlem yapılmasını yasakladı",
      text: "(AB) 2026/2846 sayılı Konsey Tüzüğü, KuCoin'i (Peken Global Limited) 18 Aralık 2026 itibarıyla Rusya'ya yönelik yaptırımlar kapsamındaki AB listesine aldı. KuCoin'e göre AB'deki kullanıcılar artık KuCoin Global ile işlem yapamaz; para yatırma ve çekme de buna dahil. İlişkiyi sona erdirmek için gereken işlemlere 7 Ocak 2027'ye kadar izin veriliyor. KuCoin suçlamayı reddediyor ve karara itiraz edeceğini söylüyor.",
    },
    {
      title: "KuCoin ABD'den çekildi",
      text: "KuCoin, 27 Ocak 2025'te ABD Adalet Bakanlığı ile bir uzlaşmaya vardığını duyurdu; ABD'li kullanıcıların hesaplarını ise 23 Ocak 2025 itibarıyla zaten kapatmıştı. KuCoin'in Kullanım Koşulları'nda ABD, bağlı toprakları dahil, kısıtlı bölge olarak yer alıyor.",
    },
    {
      title: "Daha fazla kısıtlı ülke",
      text: "Kullanım Koşulları (29 Ekim 2026'da güncellendi) ayrıca Singapur, Çin anakarası ve Hong Kong, Malezya, Kazakistan, Özbekistan, Rusya, Belarus, Fransa, Hollanda ile Kanada'nın Ontario ve Britanya Kolumbiyası eyaletlerini de sayıyor.",
    },
    {
      title: "Daha küçük bir vadeli işlem piyasası",
      text: "KuCoin'in vadeli işlem hacmi, CoinMarketCap türev sıralamasındaki ilk beş borsanın gerisinde. Alış-satış makasını (spread) ve emir defteri derinliğini ölçmedik.",
    },
    {
      title: "Küçük tokenlarda daha yüksek komisyon",
      text: "%0,10'luk standart Spot oranı yalnızca A sınıfı tokenlar için geçerli. B sınıfı tokenlarda komisyon %0,20, C sınıfı tokenlarda %0,30; vadeli işlemlerde taker'lar %0,06 öder.",
    },
    {
      title: "Artık opsiyon yok",
      text: "KuCoin 24 Aralık 2025'te opsiyon işlem hizmetini sonlandıracağını duyurdu; web ve uygulamadaki giriş noktaları 15 Ocak 2026'da kapandı.",
    },
    {
      title: "2020'deki hack saldırısı",
      text: "2020'de bir hack saldırısı yaklaşık 285 milyon ABD dolarlık varlığı etkiledi. KuCoin, geri alınamayan yaklaşık 45,55 milyon ABD dolarını kendisinin ve sigorta fonunun karşıladığını, hiçbir kullanıcının zarar görmediğini belirtiyor.",
    },
  ],
  stayIf: [
    "KuCoin'in ücretsiz trading botlarını kullanıyorsan ve ihtiyacını karşılıyorlarsa",
    "KCS tutuyorsan – komisyonları KCS ile ödemek Spot ve marjin komisyonlarında %20 indirim sağlıyor",
    "AB dışında, KuCoin'in kısıtlamadığı bir ülkede yaşıyorsan – KuCoin'e göre senin için hiçbir şey değişmiyor",
  ],
  faqs: [
    {
      q: "ABD'li kullanıcılar KuCoin'de hâlâ işlem yapabilir mi?",
      a: "Hayır. KuCoin'in Kullanım Koşulları'nda ABD, bağlı toprakları dahil, kısıtlı bölge olarak yer alıyor ve KuCoin, ABD'li kullanıcıların hesaplarını 23 Ocak 2025 itibarıyla kapattı. Bu sayfadaki ülke tablosu, alternatiflerin ABD'ye nasıl yaklaştığını gösteriyor.",
    },
    {
      q: "KuCoin'de hâlâ opsiyon işlemi var mı?",
      a: "Hayır. KuCoin 24 Aralık 2025'te opsiyon işlem hizmetini sonlandıracağını duyurdu ve web ile uygulamadaki giriş noktaları 15 Ocak 2026'da kapandı.",
    },
    {
      q: "KuCoin EU ile KuCoin aynı şey mi?",
      a: "Hayır. Viyana'daki KuCoin EU Exchange GmbH, MiCAR lisansı ve kucoin.eu adresinde kendi sitesi olan ayrı bir şirket. 4 Şubat 2026'dan beri işlem hizmeti sunmuyor ve yeni müşteri kabul etmiyor; Avusturya Finans Piyasası Otoritesi (FMA) de faaliyetini sürdürmesini yasakladı. Varlıklar hâlâ çekilebiliyor. AB'nin işlem yasağı KuCoin EU'yu değil, KuCoin Global'i hedef alıyor.",
    },
    {
      q: "AB'nin KuCoin yasağı hangi ülkeleri etkiliyor?",
      a: "AB'nin tüm üye ülkelerini. Yasak 18 Aralık 2026'dan beri geçerli ve başka yerlerdeki AB vatandaşlarını ve AB şirketlerini de kapsıyor. KuCoin'e göre AB dışındaki kullanıcılar için hiçbir şey değişmiyor, ancak Singapur, Hong Kong, ABD ve başka bazı ülkeler Kullanım Koşulları gereği kısıtlı olmaya devam ediyor.",
    },
  ],
  reserves: "BTC %118, ETH %117, USDT %108, USDC %136 (30 Kasım 2026 verileri)",
  fund: "",
  featureNotes: {
    copyTrading: "USDT sürekli vadeli kontratlarda (perpetual) vadeli kopya işlem",
    tradingBots: "Spot grid ve DCA dahil ücretsiz botlar",
    options: "Opsiyon işlemleri 15 Ocak 2026'da kapatıldı",
    demoTrading: "",
    margin: "Spot marjin, BTC/USDT'de 10x",
    p2p: "Yerel para birimleriyle USDT almak için P2P pazar yeri",
    fiat: "Visa ve Mastercard kartlar, Apple Pay ve banka havalesi",
    earn: "Esnek birikim ve çift yatırım (dual investment) dahil KuCoin Earn",
    launchpad: "Spotlight token satışları ve GemPool",
    web3Wallet: "KuCoin Web3 Wallet, çoklu zincir ve kendi kendine saklama (self-custody)",
    card: "KuCard: Avustralya'da Mastercard; AEA'daki Visa kart ise işlem hizmeti askıda olan KuCoin EU'ya ait",
  },
  countryNotes: {
    ca: "Ontario ve Britanya Kolumbiyası'nda kısıtlama",
    de: "18 Aralık 2026'dan beri AB işlem yasağı",
    fr: "18 Aralık 2026'dan beri AB işlem yasağı",
    nl: "18 Aralık 2026'dan beri AB işlem yasağı",
    es: "18 Aralık 2026'dan beri AB işlem yasağı",
    it: "18 Aralık 2026'dan beri AB işlem yasağı",
    au: "KuCoin AU",
    ae: "Dubai'nin düzenleyici kurumu, Haziran 2026'da lisanssız faaliyet nedeniyle KuCoin'e para cezası verdi",
  },
  regional:
    "Viyana'daki KuCoin EU Exchange GmbH'nin (kucoin.eu) MiCAR lisansı var, ancak şirket 4 Şubat 2026'dan beri işlem hizmeti sunmuyor ve Avusturya FMA, faaliyetini sürdürmesini yasakladı. KuCoin AU (AUSTRAC'a kayıtlı Axis One Markets Pty Ltd) Avustralya'ya hizmet veriyor, KuCoin Thailand kucoin.th adresinde faaliyet gösteriyor; Brezilya'da yaşayanlar ise ayrı KuCoin Brasil koşullarına tabi.",
  mica: "KuCoin EU Exchange GmbH, Viyana – lisanslı, ancak Avusturya FMA faaliyetini yasakladı (Aralık 2026)",
  sourceLabels: [
    "KuCoin: Vadeli kopya işlem (copy trading)",
    "KuCoin: Trading botları (strateji işlemleri)",
    "KuCoin: Opsiyon işlemlerinin sonlandırılmasına ilişkin duyuru",
    "KuCoin: Marjin işlemleri",
    "KuCoin: P2P işlemleri",
    "KuCoin: Kart veya banka havalesiyle kripto satın alma",
    "KuCoin: Earn",
    "KuCoin: Spotlight launchpad",
    "KuCoin: Web3 Wallet",
    "KuCoin: KuCard",
    "KuCoin EU: Genel Koşullar",
    "VARA: Peken Global Limited (KuCoin) hakkındaki para cezası duyurusu",
    "KuCoin AU",
  ],
};
