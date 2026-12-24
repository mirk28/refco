import type { AlternativesText } from "../../../types";

export const gate: AlternativesText = {
  role: "Geniş altcoin yelpazesi",
  pick: "Gate, kendi verisine göre 5.500'den fazla varlık listeliyor ve BTCUSDT sürekli vadeli kontratında 200x'e kadar kaldıraç sunuyor",
  pitch:
    "Gate, kendi verisine göre 5.500'den fazla dijital varlık listeliyor ve BTCUSDT sürekli vadeli kontratında %0,02 maker / %0,05 taker komisyonla 200x'e kadar kaldıraç sunuyor. Bağlantımızla kayıt olursan işlem ücretlerinin bir kısmı bir yıl boyunca sana geri döner (31 Aralık 2026'ya kadar %10, sonrasında hesabında gösterilen oran); Gate ayrıca 2020'den beri rezerv kanıtı yayımlıyor.",
  chooseIf: [
    "Altcoin işlemi yapıyor ve uzun bir token listesiyle altcoin vadeli işlemlerini tek yerde istiyorsan",
    "İşlem ücretlerinin bir kısmını geri istiyorsan – bağlantımızla bir yıl boyunca",
    "Uzun bir geçmişe önem veriyorsan: 2013'te kuruldu, 2020'den beri rezerv kanıtı yayımlıyor ve son raporda oran %114",
  ],
  thinkTwiceIf: [
    "Global sitenin kapsamadığı bir ülkede yaşıyorsan – listede ABD, Birleşik Krallık, Kanada, Almanya, Fransa, İspanya ve Hollanda da var; bunların bazılarına hizmet veren bölgesel Gate siteleri ise daha az ürün sunuyor",
    "Referans bağlantısını kullanmayı unutma ihtimalin varsa – Gate, kodu sonradan eklemenin bir yolunu belgelemiyor",
    "Çoğunlukla küçük tokenlarda kaldıraçla işlem yapıyorsan – bunlar yüksek volatilite ve likidite riski taşır",
  ],
  intro:
    "2025'e kadar Gate.io adıyla bilinen Gate, kendi verisine göre 5.500'den fazla dijital varlık listeliyor ve 2013'ten beri faaliyette. Gate alternatifi arayanların başlıca nedenleri şunlar: global site uzun bir ülke listesine kapalı, bölgesel Gate siteleri daha az ürün sunuyor ya da kullanıcı daha az piyasası olan, daha sade bir platformu tercih ediyor. Bu sayfada Gate'e en yakın altı alternatifi, borsaların kendi sitelerindeki rakamlarla Gate ile karşılaştırıyoruz.",
  reasons: [
    {
      title: "Global site birçok ülkeyi dışarıda bırakıyor",
      text: "Gate'in Kullanıcı Sözleşmesi (güncelleme: 22 Temmuz 2026) 36 kısıtlı bölge sayıyor; aralarında ABD, Birleşik Krallık, Kanada, Almanya, Fransa, İspanya, Hollanda, Avusturya, Hindistan, Japonya, Singapur, Hong Kong, Güney Kore ve Birleşik Arap Emirlikleri var – ve listenin eksiksiz olmadığını belirtiyor.",
    },
    {
      title: "Bölgesel siteler daha az ürün sunuyor",
      text: "AEA, ABD, Birleşik Krallık, Avustralya ve Dubai'de yaşayanlara ayrı Gate platformları hizmet veriyor. Kontrolümüz sırasında Gate EU platformu Spot, convert, OTC, staking ve bir kart; Gate UK platformu ise Spot, convert ve OTC gösteriyordu.",
    },
    {
      title: "Referanslar siteler arasında taşınmıyor",
      text: "Gate siteler arası davetleri desteklemiyor: global sitede yapılan bir referans bölgesel bir Gate sitesine aktarılmıyor. AEA'da komisyon yalnızca Spot işlemler için ödeniyor.",
    },
    {
      title: "Referans kodunu sonradan eklemenin yolu yok",
      text: "Gate, mevcut bir hesaba referans kodu eklemenin bir yolunu yayımlamıyor; kendi rehberi de bağlantı olmadan kayıt olursan referansın kaydedilmeyebileceği konusunda uyarıyor.",
    },
    {
      title: "Küçük tokenlar riskli",
      text: "5.500'den fazla varlık olunca birçok piyasa küçük kalıyor. Gate'teki küçük tokenlar, özellikle kaldıraçla işlem yapıldığında yüksek volatilite ve likidite riski taşıyor.",
    },
    {
      title: "Yeni hesaplar için kısa süreler",
      text: "Yeni kullanıcı görevleri kayıttan sonraki 15 gün içinde tamamlanmalı; yeni vadeli işlem hesapları ise ilk üç gün boyunca 20x kaldıraçla sınırlı.",
    },
  ],
  stayIf: [
    "Alternatiflerin listelemediği tokenlarla işlem yapıyorsan",
    "Henüz ilk yılındaysan – Super Commission programındaki işlem ücreti iadesi bir yıl sürüyor",
    "Spot komisyonlarını GT ile ödüyorsan – bu, standart oranı %0,10'dan %0,09'a düşürüyor",
  ],
  faqs: [
    {
      q: "Gate.io ile Gate aynı borsa mı?",
      a: "Evet. Gate.io, Mayıs 2025'te uluslararası gate.com alan adına geçti; 2013'te kurulan aynı borsadır. Gate.io alternatifleri arayan herkes aslında Gate alternatifleri arıyor.",
    },
    {
      q: "Gate ABD'de kullanılabilir mi?",
      a: "Global sitede hayır: Kullanıcı Sözleşmesi ABD'yi kısıtlı bölge olarak listeliyor ve ABD'li kişilerin (US persons) erişimini yasaklıyor. ABD'de yaşayanlara, eyalet düzeyinde para transferi (money transmitter) lisanslarına sahip Gate US, Inc. (gate.com/en-us) hizmet veriyor; bu şirket New York, Teksas, Washington, Kuzey Karolina, Louisiana, Alaska ve ABD Virjin Adaları'nda faaliyet göstermiyor.",
    },
    {
      q: "Gate'in MiCA lisansı var mı?",
      a: "Evet, Avrupa platformu için. Malta'daki Gate Technology Ltd, MiCA kapsamında kripto varlık hizmet sağlayıcısı olarak Malta Financial Services Authority tarafından yetkilendirilmiştir ve AEA'da yaşayanlara gate.com/en-eu üzerinden hizmet verir. Bu platform global siteden ayrıdır ve orada referans komisyonu yalnızca Spot işlemler için ödenir.",
    },
  ],
  reserves: "493 varlıkta %114 (22 Aralık 2026 tarihli rapor)",
  fund: "500 milyon ABD doları tutarında Gate SAFU fonu (8 Ağustos 2025 itibarıyla)",
  featureNotes: {
    copyTrading: "Vadeli işlemlerde kopya işlem (copy trading), ayrıca CFD ve hisse senedi sekmeleri",
    tradingBots: "Spot ve vadeli grid, DCA, marjin grid, yeniden dengeleme (rebalance) ve arbitraj botları",
    options: "BTC, ETH ve SOL gibi 12 dayanak varlık üzerinde opsiyonlar",
    demoTrading: "Demo hesap: testnet.gate.com üzerinde sanal fonlarla işlem",
    margin: "İzole ve çapraz marjin",
    p2p: "USDT, USDC, BTC ve DOGE için P2P Express",
    fiat: "Kart, banka havalesi, Apple Pay, Google Pay, PIX ve PromptPay",
    earn: "Simple Earn, staking, çift yatırım (dual investment) ve otomatik yatırım",
    launchpad: "Launchpad, Launchpool ve CandyDrop",
    web3Wallet: "Gate Wallet, gözetimsiz (self-custodial) cüzdan; uygulama ve Chrome eklentisi olarak",
    card: "Visa veya Mastercard altyapılı Gate Card, yalnızca kısıtlı olmayan ülkelerde",
  },
  countryNotes: {
    us: "Gate US; New York, Teksas ve beş başka yargı bölgesi hariç",
    uk: "Gate UK; yalnızca Spot, convert ve OTC",
    de: "Gate EU",
    fr: "Gate EU",
    nl: "Gate EU",
    es: "Gate EU",
    it: "Gate EU",
    au: "Gate Australia",
    jp: "Gate Japan ayrı bir şirket; sitesinde işlem hizmeti görünmüyor",
    ae: "Gate Dubai",
  },
  regional:
    "Gate birçok bölgeye ayrı platformlar üzerinden hizmet veriyor: Gate EU (Gate Technology Ltd, Malta; MiCA kapsamında MFSA tarafından yetkilendirilmiş ve pasaport hakkıyla tüm AEA'da faaliyet gösteriyor), Gate US (Gate US, Inc., eyalet düzeyinde para transferi lisansları; New York, Teksas, Washington, Kuzey Karolina, Louisiana, Alaska ve ABD Virjin Adaları hariç), Gate UK (Spot, convert ve OTC), Gate Australia (AUSTRAC kaydı) ve Gate Dubai (Gate Technology FZE, VARA lisanslı). Gate Japan ise ayrı bir şirket; kontrolümüz sırasında sitesinde işlem hizmeti görünmüyordu. Bölgesel siteler global siteye göre daha az ürün gösteriyor ve referanslar siteler arasında taşınmıyor.",
  mica: "Gate Technology Ltd, Malta, MFSA tarafından yetkilendirilmiş",
  sourceLabels: [
    "Gate: Kopya işlem (copy trading)",
    "Gate: Trading botları",
    "Gate: Opsiyonlar",
    "Gate: Demo hesap (testnet)",
    "Gate: Marjin işlemleri",
    "Gate: P2P Express",
    "Gate: Kart veya banka havalesiyle kripto satın alma",
    "Gate: Earn",
    "Gate: Launchpad",
    "Gate Wallet",
    "Gate: Gate Card",
    "Gate: SAFU kullanıcı varlıkları güvenlik fonu",
    "Gate EU",
    "Gate US: Lisanslar",
    "Gate UK",
    "Gate Australia",
    "Gate Dubai",
    "Gate Japan",
  ],
};
