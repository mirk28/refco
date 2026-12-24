import type { AlternativesText } from "../../../types";

export const mexc: AlternativesText = {
  role: "Sıfır maker komisyonu, 500x'e kadar",
  pick: "MEXC, bu sitedeki yedi borsa arasında en düşük standart komisyonu (%0 maker) ve en yüksek kaldıracı (BTCUSDT'de 500x'e kadar) sunuyor, ancak birinci sınıf (tier-one) bir lisansı yok ve hakkında 9 Ocak 2027'de yürürlüğe giren bir ABD kararı var",
  pitch:
    "MEXC fiyatla rekabet ediyor: Spot'ta ve çoğu vadeli kontratta maker komisyonu yok, ETHUSDT vadeli kontratlarında taker oranı %0,02 ve BTCUSDT ile ETHUSDT'de kaldıraç 500x'e kadar. 1.224 Spot paritesi ve 1.157 vadeli kontrat listeliyor – ve birinci sınıf (tier-one) bir lisansı ya da MiCA yetkisi olmadığını kendisi açıklıyor. Bir ABD kararı, 9 Ocak 2027'den itibaren ABD'li finans kuruluşlarının MEXC Global'le ilgili transfer yapmasını yasaklıyor.",
  chooseIf: [
    "Sık işlem yapıyorsan ve en büyük maliyetin komisyonsa – maker'lar Spot'ta ve çoğu vadeli kontratta %0 ödüyor",
    "Yeni listelemelerin peşindeysen: 1.224 Spot paritesi ve 1.157 vadeli kontrat",
    "Referans kodu olmadan kaydolduysan – MEXC, 30 gün içinde davet edeni kendin bağlamana izin veriyor",
  ],
  thinkTwiceIf: [
    "Regülasyon senin için önemliyse – MEXC birinci sınıf bir lisansı ve MiCA yetkisi olmadığını açıklıyor, ABD kurumu FinCEN de MEXC Global'i birincil kara para aklama endişesi olarak nitelendirdi",
    "ABD, Birleşik Krallık, Kanada, Fransa, Hollanda, Singapur veya Hong Kong'da yaşıyorsan – hepsi MEXC'nin Kullanıcı Sözleşmesi'nde yasaklı yargı bölgeleri arasında",
    "Bonuslara güveniyorsan – bonuslar çekilemiyor ve vadeli işlem hesabından erken fon çıkarırsan kaybediliyor",
  ],
  intro:
    "MEXC; sıfır maker komisyonu, 500x'e kadar kaldıraç ve çok uzun bir piyasa listesiyle trader'ları kendine çekiyor. MEXC'ye alternatif arayanların başlıca nedeni regülasyon – MEXC birinci sınıf (tier-one) bir lisansı ve MiCA yetkisi olmadığını kendisi açıklıyor, hakkındaki bir ABD kararı da 9 Ocak 2027'de yürürlüğe giriyor –; bunun yanında borsanın Hollanda'dan çekilmiş olması, Fransa'da hizmetini aşamalı olarak kapatması, ABD, Birleşik Krallık ve Kanada'ya kapalı olması ya da MEXC'nin sitesinde göstermediği opsiyon veya Spot marjin gibi ürünlere ihtiyaç duyulması da rol oynuyor. Bu sayfa en yakın altı alternatifi, borsaların kendi sitelerindeki rakamlarla MEXC ile karşılaştırıyor.",
  reasons: [
    {
      title: "Birinci sınıf lisans yok",
      text: "Sözleşme tarafı, Komorlar Birliği'nde kayıtlı MEXC (Comoros) Ltd. MEXC kendi sayfalarında herhangi bir lisans belirtmiyor, birinci sınıf (tier-one) bir lisansı ve MiCA yetkisi olmadığını açıklıyor ve kendi rehberinde ESMA'nın uyumsuz kuruluşlar için tuttuğu geçici sicilde (interim register) yer aldığını belirtiyor.",
    },
    {
      title: "ABD kararı 9 Ocak 2027'de yürürlüğe giriyor",
      text: "ABD Hazine Bakanlığı'nın mali suçlarla mücadele kurumu FinCEN, 6 Kasım 2026'da MEXC Global'i Rusya'yla ilişkili yasa dışı finans bağlamında birincil kara para aklama endişesi olarak nitelendirdi. 9 Ocak 2027'den itibaren ABD'li finans kuruluşları MEXC Global'e kripto dahil fon gönderemeyecek, oradan da fon alamayacak. MEXC normal şekilde faaliyet gösterdiğini ve kullanıcı varlıklarının güvende olduğunu söylüyor.",
    },
    {
      title: "MEXC Hollanda'dan çekildi, Fransa'dan çekiliyor",
      text: "Kullanıcı Sözleşmesi (9 Aralık 2026'da güncellendi) Fransa ve Hollanda'yı yasaklı ülkeler arasında sayıyor. Hollanda için son hesap kapatma tarihi 16 Kasım 2026 idi; Fransa'da ise MEXC hizmetini 5 Mart 2027'ye kadar gruplar hâlinde aşamalı olarak kapatıyor.",
    },
    {
      title: "ABD, Birleşik Krallık ve Kanada'ya kapalı",
      text: "ABD, Birleşik Krallık, Kanada, Singapur, Hong Kong, Malezya, Çin anakarası, Rusya, Belarus ve Kazakistan da yasaklı yargı bölgeleri arasında.",
    },
    {
      title: "Pratikte kimlik doğrulama şart",
      text: "MEXC, KYC'yi tamamlamamanın para yatırma, para çekme ve işlem yapmaya erişimini etkileyebileceğini belirtiyor; ödülleri için de en az Primary KYC gerekiyor.",
    },
    {
      title: "Şartlara bağlı bonuslar",
      text: "Bonuslar çekilemiyor – yalnızca onlarla elde edilen kâr çekilebiliyor – ve bir bonus bitmeden vadeli işlem hesabından fon çıkarırsan bonusun tamamını kaybediyorsun.",
    },
    {
      title: "Bulamadığımız ürünler",
      text: "24 Aralık 2026'da MEXC'nin kendi sitesindeki menülerde opsiyon işlemi, Spot marjin veya kendi saklamalı (self-custody) bir cüzdan yer almıyordu.",
    },
  ],
  stayIf: [
    "Kararını komisyonlar belirliyorsa: ETHUSDT vadeli kontratlarında %0 maker ve %0,02 taker, BTC/USDT Spot'ta %0 / %0,05",
    "Yeni ve küçük tokenlarda erken işlem yapıyorsan – 1.224 Spot paritesi ve 1.157 vadeli kontrat",
    "Offshore bir platformu kabul ediyorsan ve orada yalnızca işlem sermayeni tutuyorsan",
  ],
  faqs: [
    {
      q: "MEXC Fransa ve Hollanda'dan çekiliyor mu?",
      a: "Evet. MEXC'nin Kullanıcı Sözleşmesi (9 Aralık 2026'da güncellendi) iki ülkeyi de yasaklı yargı bölgeleri arasında sayıyor. Hollanda için son hesap kapatma tarihi 16 Kasım 2026 idi; Fransa'da ise MEXC hizmetini 28 Ekim 2026 ile 5 Mart 2027 arasında gruplar hâlinde aşamalı olarak kapatıyor ve yeni kayıtlar şimdiden kapalı.",
    },
    {
      q: "MEXC AB'de hizmet veriyor mu?",
      a: "MEXC'nin kendi sayfaları bu konuda birbirini tutmuyor. Kullanıcı Sözleşmesi Fransa ve Hollanda'yı yasaklıyor; kısıtlı ülkeler hakkındaki makalesi ise diğer AB ve AEA ülkelerini yasaklı saymıyor – bunu söylerken MEXC'nin MiCA yetkisi bulunmadığını ve ESMA'nın uyumsuz kuruluşlar için tuttuğu geçici sicilde yer aldığını da belirtiyor. MEXC'nin 22 Ekim ve 7 Kasım 2026 tarihli daha yeni iki makalesi ise MEXC'nin AEA'ya hizmet vermediğini söylüyor. AEA'da bulunan ve MiCA kapsamında yetkilendirilmiş bir platform isteyen herkes alternatiflere bakmak zorunda.",
    },
    {
      q: "MEXC'de opsiyon veya Spot marjin işlemi var mı?",
      a: "MEXC'nin kendi sitesinde ikisini de bulamadık. 24 Aralık 2026'da menülerinde iki ürün de yer almıyordu; 16 Kasım 2026'da yardım merkezindeki opsiyon araması sonuç vermiyor, hesap türleri olarak da Spot, Futures, Fiat ve Copy Trade tanımlanıyordu. MEXC'nin türev ürünleri USDT marjinli ve coin marjinli vadeli kontratlardan oluşuyor.",
    },
  ],
  reserves: "USDT %130, USDC %134, BTC %411, ETH %111 (9 Aralık 2026 tarihli anlık görüntü)",
  fund: "100 milyon ABD doları ve 2.000 BTC'lik Guardian Fund, ayrıca bir vadeli işlem sigorta fonu",
  featureNotes: {
    copyTrading: "Ayrı bir Copy Trade hesabıyla vadeli kopya işlem",
    tradingBots: "Vadeli grid botu, ayrıca Spot grid ve DCA botları",
    options: "",
    demoTrading: "Canlı piyasa verileriyle vadeli işlemlerde demo hesap",
    margin: "",
    p2p: "USDT, BTC, ETH ve diğer coinler için komisyonsuz P2P",
    fiat: "Visa ve Mastercard kartları, banka havalesi ve Apple Pay",
    earn: "Esnek ve vadeli birikim ürünleri ile On-Chain Earn",
    launchpad: "Launchpad üzerinden token satışlarına katılım (subscription)",
    web3Wallet: "",
    card: "MEXC Global Card, bir kripto ödeme kartı; APAC Card 11 Kasım 2026'da sona erdi",
  },
  countryNotes: {
    de: "yasaklı listede değil, ancak MEXC'nin MiCA yetkisi yok ve MEXC daha yeni bir makalesinde AB/AEA'ya hizmet vermediğini söylüyor",
    fr: "5 Mart 2027'ye kadar aşamalı kapanış",
    nl: "son hesap kapatma tarihi: 16 Kasım 2026",
    es: "yasaklı listede değil, ancak MEXC'nin MiCA yetkisi yok ve MEXC daha yeni bir makalesinde AB/AEA'ya hizmet vermediğini söylüyor",
    it: "yasaklı listede değil, ancak MEXC'nin MiCA yetkisi yok ve MEXC daha yeni bir makalesinde AB/AEA'ya hizmet vermediğini söylüyor",
    au: "yasaklı listede değil; 500x kaldıraç sunulmuyor",
    jp: "yasak değil, ancak MEXC Japonya'yı sınırlı bölgeler arasında sayıyor – uygulaması Japon uygulama mağazalarında yok",
    in: "yasak değil, ancak MEXC Hindistan'ı sınırlı bölgeler arasında sayıyor – uygulaması orada listelenmiyor",
  },
  regional:
    "Brezilya'da MEXC'nin hizmetlerini, grubun vadeli işlem sunmayan yerel şirketi MEXC Brasil veriyor (MEXC'nin 16 Aralık 2026 tarihli duyurusu).",
  mica: "",
  sourceLabels: [
    "MEXC: Kopya işlem (copy trading)",
    "MEXC: Vadeli grid botu",
    "MEXC: Vadeli işlem demo hesabı",
    "MEXC: Hesap türlerinin açıklaması",
    "MEXC: P2P işlemleri",
    "MEXC: Kart veya banka havalesiyle kripto satın alma",
    "MEXC: Earn",
    "MEXC: Launchpad",
    "MEXC: MEXC Card nedir?",
    "MEXC: Fransa'da hizmetlerin aşamalı olarak sonlandırılması",
    "MEXC: Brezilya'da hizmet değişiklikleri",
    "MEXC: APAC Card'ın sona ermesi",
    "MEXC Learn: MEXC vs HTX (AEA, 22 Ekim 2026)",
    "MEXC Learn: MEXC alternatifleri arayanlar için",
  ],
};
