import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Field na “Referral ID (Optional)” sa huling hakbang ng registration",
    apply:
      "Ilagay ito sa field na “Referral ID (Optional)” sa huling hakbang ng registration, o buksan ang sign-up link sa page na ito para awtomatiko itong mailagay para sa iyo.",
    whereToEnter:
      "Sa huling hakbang ng registration, hinihingi ng Binance ang referral code – pagkatapos mong kumpirmahin ang email address o phone number mo at gumawa ng password – sa website man o sa app. Kung dumaan ka sa isang referral link, kusang inilalagay ng Binance ang code at may lumalabas na berdeng tsek at “Linked” sa tabi nito. Kung hindi, ilagay ang NAKAMOTOS sa field na “Referral ID (Optional)”. Opsyonal ang hakbang na ito at puwedeng laktawan.",
    afterSignupShort: "Oo – sa loob ng 30 araw, bago ang anumang deposit o trade",
    afterSignup:
      "Oo, may mga kondisyon. Sa standard na pag-link ng Binance, puwede mong i-link ang nawawalang referral code sa referral binding page nito (binance.com/en/activity/referral/bind-ref) kung wala pang 30 araw ang account mo, wala pa itong deposit o trading activity, wala pa itong referral at main account ito, kung hindi nagamit sa ibang account ang identity verification mo sa nakaraang 180 araw, at kung hindi minarkahan ang account dahil sa wash trading. Kapag na-link na ang referral, ayon sa Binance, hindi na ito mababago o matatanggal. Para sa ilang dati nang account na walang referrer, may inilalarawan ang Binance na hiwalay na request, ang Affiliate Rebind: ang affiliate ang nagsisimula nito, nagtatakda ang Binance ng sarili nitong mga kondisyon – kabilang ang trading volume na mas mababa sa 5,000 USD sa nakaraang 90 araw at 150,000 USD na volume sa loob ng 30 araw mula sa request – at hindi nito ginagarantiya ang pag-apruba. Kapag ganoon kalaki ang trading, may babayaran kang fees at totoo ang panganib na malugi ka, kaya hindi ito kailanman dahilan para mag-trade nang mas marami.",
    inviteeReward:
      "Ibinabalik sa iyo ng NAKAMOTOS ang hanggang 20% ng trading fees mo: noong Disyembre 17, 2026, ipinakita ng sign-up page ng Binance para sa code ang “Son of Nakamoto (Code: NAKAMOTOS)” kasama ang “Up to 20% trade rebates”. Pinagsasama-sama ng Binance ang rebate kada oras at ipinapasok ito sa Spot account mo sa loob ng humigit-kumulang anim na oras pagkatapos ng bawat trade na may siningil na fee. Bukod diyan, affiliate code ang NAKAMOTOS na may kasamang Affiliate-Boosted Welcome Bonus ng Binance: mga task na nagkakahalaga ng hanggang 100 USD pagkatapos mismo ng registration at, kapag na-verify ang identity mo sa loob ng 30 araw, pitong deposit-and-trading tier na nagkakahalaga ng hanggang 19,700 USD pa – hanggang 19,800 USD na voucher sa kabuuan.",
    guide: [
      "May dalawang referral mode ang Binance, at sa isa lang puwedeng mapabilang ang bagong user. Sa Pro side gumagana ang isang fee-sharing link gaya ng binance.com/join?ref=NAKAMOTOS – ang nasa page na ito: kumikita ang referrer ng komisyon mula sa trading fees mo at ibinabalik niya sa iyo ang bahagi nito bilang rebate. Gumagamit naman ang isa pang mode, ang Referral Lite, ng mga trading fee rebate voucher para sa maliliit na unang pagbili at trade; hindi naglalabas ang Binance ng mga voucher na ito sa ilalim ng isang fee-sharing code gaya ng NAKAMOTOS.",
      "Sakop ng iisang referral ang Spot, Margin at Futures. Kapag nagbukas ka kalaunan ng Futures account, may ipapakitang pangalawa at opsyonal na field ang Binance, ang “Futures Referral ID”. Code lang mula sa parehong referrer na nag-imbita sa main account mo ang tinatanggap nito: kung NAKAMOTOS ang ginamit mo, ilagay ulit ang NAKAMOTOS o iwanang walang laman ang field.",
      "Mahalaga kung saan ka nakatira. Mula Hulyo 1, 2026, hindi na puwedeng sumali sa anumang paraan sa Binance referral program ang mga user na rehistrado sa mga bansa ng EEA (European Economic Area). Hindi rin kasama ayon sa Referral Program Additional Notes ng Binance (mga karagdagang tala ng referral program) ang mga residente ng Singapore, ang mga user ng Binance FZE (ang entity nito sa Dubai) at ng Binance Israel, ang mga nakatira sa Japan bilang referred user, ang mga user na nasa Turkey at ang mga referred user na residente ng Hong Kong, at inalis na ng Binance ang referral commission para sa mga user na nasa UK. Puwede ka pa ring gumawa ng account mula sa mga bansang sineserbisyuhan ng Binance, pero wala nang epekto ang referral sa ganoong kaso.",
    ],
  },
  signup: {
    methods: ["email address", "phone number", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Buksan ang registration page ng Binance",
        text: "Gamitin ang sign-up button sa page na ito. Binubuksan nito ang registration page ng Binance na may kasamang referral – ipinapakita ng Binance ang “Son of Nakamoto (Code: NAKAMOTOS)” sa tabi ng form.",
      },
      {
        title: "Ilagay ang email address o phone number mo",
        text: "O magpatuloy gamit ang Google, Apple o Telegram. Tanggapin ang Terms of Use at Privacy Notice para makapagpatuloy.",
      },
      {
        title: "Kumpirmahin ang 6-digit na code",
        text: "Magpapadala ang Binance ng 6-digit na verification code sa email o phone mo. May bisa ito nang 30 minuto.",
      },
      {
        title: "Gumawa ng password",
        text: "Hindi bababa sa 8 character, kasama ang isang malaking titik at isang numero.",
      },
      {
        title: "Suriin ang referral code",
        text: "Sa huling hakbang, dapat nakalagay na ang Referral ID, may berdeng tsek at “Linked”. Kung walang laman ang field, ilagay ang NAKAMOTOS – o laktawan ito kung ayaw mo ng referral.",
      },
      {
        title: "I-verify ang identity mo",
        text: "Pagkatapos nito, dadalhin ka ng Binance sa identity verification. Kailangan itong tapusin ng bawat bagong user bago mag-deposit o mag-trade.",
      },
    ],
    kycShort: "Kailangan para sa lahat ng produkto",
    kyc: "Oo. Hinihingi ng Binance sa bawat bagong user na tapusin ang identity verification (status na “Verified”) bago gumamit ng anumang produkto – kasama ang crypto deposit at trade. Pipili ka ng dokumento, isusumite ito, saka papasa sa isang liveness check; ayon sa Binance, karaniwang natatapos ang review sa loob ng 48 oras. Withdrawal lang ang puwede sa mga lumang account na hindi kailanman na-verify.",
    documents:
      "Sa karamihan ng user, puwedeng gamitin sa verification ang passport, national ID card o driver's license, at susundan ito ng liveness check (pagsusuri ng mukha).",
    minAge: "18 taong gulang, o ang edad ng hustong gulang sa lugar mo kung mas mataas iyon (Terms of Use ng Binance)",
  },
  welcomeTasks: [
    { task: "Pagkatapos ng registration: mga beginner task", reward: "Hanggang 100 USD" },
    { task: "Pagkatapos ng identity verification, tier 1: net deposit na 100 USD at 3,000 USD na spot trading volume sa loob ng 7 araw", reward: "Hanggang 100 USD" },
    { task: "Tier 2: net deposit na 200 USD at 10,000 USD na spot trading volume sa loob ng 7 araw", reward: "Hanggang 200 USD" },
    { task: "Tier 3: net deposit na 500 USD at 30,000 USD na spot trading volume sa loob ng 7 araw", reward: "Hanggang 400 USD" },
    { task: "Tier 4: net deposit na 2,000 USD at 500,000 USD na spot o futures trading volume sa loob ng 14 araw", reward: "Hanggang 1,000 USD" },
    { task: "Tier 5: net deposit na 5,000 USD at 5,000,000 USD na spot o futures trading volume sa loob ng 14 araw", reward: "Hanggang 3,000 USD" },
    { task: "Tier 6: net deposit na 10,000 USD at 20,000,000 USD na spot o futures trading volume sa loob ng 30 araw", reward: "Hanggang 5,000 USD" },
    { task: "Tier 7: net deposit na 20,000 USD at 50,000,000 USD na spot o futures trading volume sa loob ng 30 araw", reward: "Hanggang 10,000 USD" },
  ],
  tokenDiscount:
    "Kapag sa BNB mo binayaran ang fees, may 25% diskwento sa spot fees (0.075% sa halip na 0.10%) at 10% diskwento sa USDⓈ-M futures fees (0.018% maker / 0.045% taker sa halip na 0.02% / 0.05%).",
  extraFeeMarkets: ["COIN-M futures"],
  sourceLabels: [
    "Binance: Paano mag-sign up sa website (hakbang ng referral)",
    "Binance: Paano mag-sign up sa app",
    "Binance: Pag-link ng referral code pagkatapos ng registration",
    "Binance: Affiliates Rebind feature (hiwalay na request para sa mga dati nang account)",
    "Binance: Ang Referral Pro at Referral Lite mode",
    "Binance: Referral Program Additional Notes (mga restriction sa rehiyon)",
    "Binance: Welcome reward para sa bagong user (fee rebate voucher)",
    "Binance: Affiliate-Boosted Welcome Bonus (mga task at tier)",
    "Binance: Mga rate ng spot trading fees",
    "Binance: Mga rate ng USDⓈ-M futures fees",
    "Binance: Mga rate ng COIN-M futures fees",
    "Binance: Leverage at margin ng USDⓈ-M futures",
    "Binance: Limitasyon sa leverage ng mga bagong futures account",
    "Binance: Paano i-verify ang identity",
    "Binance: Terms of Use",
    "Binance: Listahan ng mga ipinagbabawal na bansa",
    "Binance: Mga lisensya at rehistro",
    "Binance: Proof of reserves",
    "Binance: SAFU fund",
    "Binance: Tungkol sa Binance",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures"],
  bonusHeadline: "Hanggang 20% fee rebate at hanggang 19,800 USD na welcome bonus",
  titleOffer: "Hanggang 20% at $19,800",
  codePage: {
    top: ["Nasa binance.com din: ang page ng ", "Binance referral code", " NAKAMOTOS."],
    inText: ["Buod din ng rebate at welcome bonus ang ", "NAKAMOTOS page sa binance.com", ", na may sign-up button na kusang naglalagay ng code."],
  },
  benefits: [
    "Hanggang 20% ng trading fees mo ang ibinabalik, gaya ng ipinapakita ng sign-up page ng Binance para sa code",
    "Affiliate welcome bonus: mga task na hanggang 100 USD pagkatapos ng registration, at hanggang 19,700 USD pa sa pitong tier pagkatapos ng identity verification sa loob ng 30 araw",
    "Sakop ng iisang referral ang Spot, Margin at Futures – hindi na kailangan ng pangalawang code",
    "25% diskwento sa spot fees at 10% diskwento sa USDⓈ-M futures fees kapag sa BNB mo binayaran ang fees",
    "Sa standard na pag-link ng Binance, puwede pang i-link ang code hanggang 30 araw pagkatapos ng registration kung wala ka pang deposit o trade",
  ],
  benefitNote:
    "Ang welcome bonus ay ang Affiliate-Boosted Welcome Bonus ng Binance. Para lang ito sa mga sign-up gamit ang link ng aprubadong affiliate gaya ng NAKAMOTOS (sinuri noong Disyembre 19, 2026; noong Disyembre 17, 2026, ipinakita ng sign-up page para sa NAKAMOTOS ang “Up to $19,800 new user bonus”). Ibinibigay ng Binance ang mga reward bilang voucher sa Rewards Hub. Lumalabas ang mga task na nagkakahalaga ng hanggang 19,700 USD sa loob ng 2 oras pagkatapos ng identity verification, basta nakapag-verify ka sa loob ng 30 araw mula sa registration. Bawat tier ay nangangailangan ng net deposit at trading volume sa loob ng 7 hanggang 30 araw: 100 USD at 3,000 USD sa unang tier, at 20,000 USD at 50,000,000 USD sa huling tier, na kailangan para sa buong halaga. Ibinibigay ng Binance ang mga task na ito sa unang 1,000 bagong user ng bawat affiliate sa bawat rolling na 30-araw na panahon, puwedeng magpakita ng ibang task depende sa user at rehiyon, at puwedeng baguhin ang programa nang walang abiso. Kung saan hindi sakop ng referral program, halimbawa sa EEA, hindi rin sakop ang bonus.",
  headquarters: "Pinapatakbo ng mga entity sa Abu Dhabi na may lisensya mula sa ADGM",
  regulation:
    "Nasa ilalim ng regulasyon ng ADGM FSRA (Abu Dhabi); may iba pang lisensya at rehistro, kabilang ang Dubai (VARA), Bahrain, Kazakhstan, Australia at Japan",
  users: "Mahigit 320 milyong rehistradong user (ayon sa Binance)",
  assets: "600+ cryptocurrency",
  maxLeverage: "Hanggang 150x (BTCUSDT at ETHUSDT perpetual contract)",
  feeNote: "Mas mababa pa ang mga rate sa mas matataas na VIP level.",
  products: ["Spot", "Margin", "USDⓈ-M at COIN-M futures", "Options", "Copy trading", "Trading bot", "Earn at Launchpool"],
  tagline: "Pinakamalaking derivatives market batay sa open interest",
  quickAnswer:
    "Ang Binance referral code ay NAKAMOTOS. Ibinabalik nito sa iyo ang hanggang 20% ng trading fees mo at ina-unlock nito ang welcome bonus ng Binance na hanggang 19,800 USD na voucher: hanggang 100 USD pagkatapos ng registration, at ang natitira sa mga deposit-and-trading task pagkatapos ng identity verification. Ilagay ito sa field na “Referral ID (Optional)” sa huling hakbang ng registration; awtomatiko itong inilalagay ng button sa page na ito. Nakalimutan mo? Sa standard na pag-link ng Binance, puwede mo pa itong i-link sa loob ng 30 araw, bago ang anumang deposit o trade. Hindi na kasama sa referral program ang mga residente ng EEA mula Hulyo 1, 2026. Sinuri ang code noong Disyembre 17, 2026. Amin ang NAKAMOTOS: binabayaran kami ng Binance ng komisyon, nang walang dagdag na gastos sa iyo.",
  about: [
    "Inilunsad ang Binance noong Hulyo 2017, at ayon sa sarili nitong salaysay, naging pinakamalaking crypto exchange ito sa mundo sa loob ng 180 araw. Ngayon, mahigit 320 milyong rehistradong user sa mahigit 180 bansa ang iniuulat nito, at mahigit 600 cryptocurrency ang nakalista rito. Sa derivatives, ito ang pinakamalaki sa pitong exchange na inihahambing dito: sa petsa ng aming market data, mas malaki ang open interest nito kaysa sa pinagsamang open interest ng tatlong sumunod na exchange sa derivatives ranking ng CoinMarketCap. Laki ang ipinapakita ng open interest, hindi ang gastos sa trading – hindi namin sinukat ang spread o slippage.",
    "Sa iisang login, may access ka sa spot at margin trading, USDⓈ-margined at coin-margined futures, options, mga trading bot at copy trading, pati na sa Earn at Launchpool. Sa USDⓈ-M futures, umaabot ang leverage nang hanggang 150x sa BTCUSDT at ETHUSDT perpetual contract para sa mga posisyon na hanggang 300,000 USDT; hanggang 125x naman ang mga coin-margined na kontrata. Hindi puwedeng gumamit ng higit sa 20x ang mga bagong futures account sa unang 30 araw nila.",
    "Tatlong lisensyadong entity ang nagpapatakbo ng Binance.com, at nasa ilalim ang mga ito ng regulasyon ng Financial Services Regulatory Authority ng Abu Dhabi Global Market (ADGM). Naglilista rin ang Binance ng mga lisensya at rehistro sa Dubai (VARA), Bahrain, Kazakhstan, Australia (AUSTRAC), India, Indonesia, Japan, New Zealand, Thailand, Mexico, El Salvador, Argentina, Brazil at South Africa. Naglalathala ang Binance ng proof of reserves at puwedeng suriin ng mga naka-log in na user na kasama ang sarili nilang balance, at ang SAFU emergency fund nito ay may humigit-kumulang US$1 bilyon noong Pebrero 2026.",
  ],
  highlights: [
    { title: "Pinakamalaking derivatives market", text: "Rank 1 batay sa open interest sa derivatives ranking ng CoinMarketCap." },
    { title: "Mababang futures fees", text: "0.02% maker / 0.05% taker sa standard tier, 10% mas mababa gamit ang BNB." },
    { title: "Lahat sa iisang app", text: "Futures, options, mga bot, copy trading at Earn sa iisang account." },
  ],
  pros: [
    "Pinakamalaking open interest sa derivatives ranking ng CoinMarketCap",
    "Mapagkumpitensyang standard fees na may dagdag na diskwento sa BNB",
    "Inilalathalang proof of reserves at SAFU fund na humigit-kumulang US$1 bilyon",
    "Puwede pang i-link ang nawawalang referral code sa loob ng 30 araw gamit ang standard na pag-link, bago ang anumang deposit o trade",
  ],
  cons: [
    "Hindi available sa United States, Canada at Netherlands",
    "Kailangan munang tapusin ang identity verification bago ka mag-deposit o mag-trade",
    "Limitado sa 20x leverage ang mga bagong futures account sa unang 30 araw",
    "Hindi na kasama sa referral program ang mga residente ng EEA mula Hulyo 2026",
  ],
  bestFor: [
    "Mga aktibong futures trader na gusto ng pinakamalaking derivatives market",
    "Mga trader na gusto ng iisang platform para sa lahat",
    "Mga user na malaki ang volume at nakikinabang sa mga VIP level",
  ],
  firstTrade: {
    heading: "May deposit ka na pero wala pang rebate? Gawin ang unang trade mo",
    intro:
      "Bahagi ng trading fees na binabayaran mo ang NAKAMOTOS rebate. Walang fee ang deposit lang, kaya walang babalik sa iyo hangga't wala ka pang unang trade – at maraming bagong user ang humihinto pagkatapos mismo mag-deposit.",
    steps: [
      { title: "Buksan ang Spot trading", text: "Sa app, i-tap ang Trade; sa website, buksan ang Trade → Spot, at pumili ng pair gaya ng BTC/USDT." },
      { title: "Maglagay ng maliit na order", text: "Bumili ng maliit na halaga gamit ang market order o limit order – bilang regular user, pareho ang 0.10% na spot fee na babayaran mo alinman ang piliin mo. Ipinapakita ng order form ang pinakamaliit na halagang tinatanggap ng Binance para sa pair." },
      { title: "Bayaran ang fee sa BNB", text: "Kapag may BNB ka sa Spot wallet at naka-on ang pagbabayad ng fee sa BNB, 25% na mas mababa ang spot fee – dagdag pa rito ang NAKAMOTOS rebate." },
      { title: "Hanapin ang rebate", text: "Pinagsasama-sama ng Binance ang rebate kada oras at ipinapasok ito sa Spot account mo sa loob ng humigit-kumulang anim na oras pagkatapos ng bawat trade na may siningil na fee; makikita sa trade history mo kung magkano ang fee ng bawat trade." },
      { title: "Tingnan ang welcome tasks", text: "Buksan ang Rewards Hub sa app: kailangang matapos ang mga welcome task sa loob ng takdang bilang ng araw, kaya silipin agad ang mga ito pagkatapos ng unang deposit mo." },
    ],
    note: "Mag-trade lang ng perang kaya mong mawala. Pinapababa ng rebate ang fees mo; hindi ka nito pinoprotektahan sa pagkalugi dahil sa galaw ng presyo.",
  },
  signupTip:
    "Tapusin agad ang identity verification: hindi pinapayagan ng Binance na mag-deposit o mag-trade ang mga bagong account kung wala ito, at ibinibigay lang ang mga welcome tier na nagkakahalaga ng hanggang 19,700 USD kung nakapag-verify ka sa loob ng 30 araw mula sa registration.",
  safety:
    "Naglalathala ang Binance ng proof of reserves at puwedeng suriin ng mga naka-log in na user na kasama ang sarili nilang balance. I-on ang two-factor authentication pagkatapos mismo ng sign-up – inirerekomenda ng Binance ang kahit isang 2FA method. Layunin ng SAFU fund na protektahan ang mga user sa matitinding sitwasyon. Walang centralized exchange na walang panganib, kaya pondo lang na aktibo mong ginagamit sa trading ang itago roon.",
  restricted:
    "Sa listahan ng mga ipinagbabawal na bansa ng Binance (na-update noong Enero 5, 2026), nakasaad ang United States, Canada, Netherlands, Cuba, North Korea, Iran, Crimea at ang tinatawag na Donetsk at Luhansk People's Republic.",
  faqs: [
    {
      topic: "referral",
      q: "Gumagana ba ang Binance referral code na NAKAMOTOS?",
      a: "Oo. Noong Disyembre 17, 2026, binuksan ng link na binance.com/join?ref=NAKAMOTOS ang sariling registration page ng Binance, at ipinakita roon ang “Son of Nakamoto (Code: NAKAMOTOS)” sa tabi ng sign-up form, kasama ang “Up to 20% trade rebates” at “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "Ano ang pagkakaiba ng Binance Referral Pro at Referral Lite?",
      a: "Magkahiwalay na mode ang dalawa, at sa isa lang puwedeng mapabilang ang bagong user. Sa Referral Pro, kumikita ang referrer ng komisyon mula sa trading fees mo at puwede niyang ibahagi sa iyo ang bahagi nito bilang rebate. Sa Referral Lite, parehong panig ang tumatanggap ng trading fee rebate voucher kapag natapos ang maliliit na task para sa unang pagbili at unang trade. Nagbabahagi ng fees sa iyo ang NAKAMOTOS, kaya gumagana ito sa Pro side at hindi naaangkop ang mga Lite voucher.",
    },
    {
      topic: "referral",
      q: "May hiwalay bang Binance Futures referral code?",
      a: "Kapag nagbukas ka ng Futures account, magpapakita ang Binance ng opsyonal na field na “Futures Referral ID”. Code lang mula sa parehong referrer na ang code o link ang ginamit mo sa pag-sign up ang tinatanggap nito – sa NAKAMOTOS, NAKAMOTOS ulit iyon – kaya sakop ng iisang referral ang Spot, Margin at Futures.",
    },
    {
      topic: "referral",
      q: "Puwede ko pa bang palitan ang Binance referral code ko?",
      a: "Hindi. Ayon sa Binance, kapag nabuo na ang referral relationship, hindi na ito mababago o matatanggal. Sa account lang na walang anumang referral puwedeng i-link ang code: gamit ang standard na pag-link sa loob ng 30 araw mula sa registration at bago ang unang deposit o trade nito, o – para sa ilang dati nang account – gamit ang hiwalay na request na Affiliate Rebind, na may sariling mga kondisyon at walang garantiya ng pag-apruba.",
    },
    {
      topic: "referral",
      q: "Gumagana ba ang Binance referral code sa EU?",
      a: "Hindi na. Ayon sa Referral Program Additional Notes ng Binance, mula Hulyo 1, 2026, hindi na kwalipikadong sumali sa Binance Referral Program ang mga user na rehistrado sa mga bansa ng EEA (European Economic Area). Hindi rin kasama ayon sa parehong mga tala ang mga user sa Singapore, ng Binance FZE (Dubai) at ng Binance Israel, ang mga residente ng Japan bilang referred user, ang mga user na nasa Turkey at ang mga referred user na residente ng Hong Kong, at walang referral commission para sa mga user na nasa UK.",
    },
    {
      topic: "signup",
      q: "Puwede ba akong mag-sign up sa Binance gamit ang Google, Apple o Telegram?",
      a: "Oo. Bukod sa email address o phone number, may “Continue with Google”, “Continue with Apple” at “Continue with Telegram” sa registration page ng Binance.",
    },
    {
      topic: "signup",
      q: "Ano ang mga kailangan para sa Binance password?",
      a: "Kailangan ng Binance password ng hindi bababa sa 8 character, kasama ang isang malaking titik at isang numero.",
    },
    {
      topic: "signup",
      q: "Gaano katagal may bisa ang Binance verification code?",
      a: "May bisa nang 30 minuto ang 6-digit na code na ipinapadala ng Binance sa email o phone mo sa registration.",
    },
    {
      topic: "signup",
      q: "Gaano katagal ang identity verification sa Binance?",
      a: "Ayon sa Binance, karaniwang natatapos ang review sa loob ng 48 oras pagkatapos mong isumite ang dokumento mo at pumasa sa liveness check.",
    },
    {
      topic: "signup",
      q: "Puwede ko bang gamitin ang Binance nang walang KYC?",
      a: "Hindi. Kailangang verified ang lahat ng bagong user bago nila magamit ang mga produkto ng Binance, kasama ang crypto deposit at trade. Withdrawal lang ang puwede sa mga lumang account na hindi verified.",
    },
    {
      topic: "bonus",
      q: "Ano ang Binance welcome bonus para sa bagong user?",
      a: "Sa affiliate code gaya ng NAKAMOTOS, ito ang Affiliate-Boosted Welcome Bonus ng Binance na nagkakahalaga ng hanggang 19,800 USD na voucher. Lumalabas ang mga task na hanggang 100 USD pagkatapos ng registration. Sa loob ng 2 oras pagkatapos ng identity verification, nagdadagdag ang Binance ng pitong tier na nagkakahalaga ng hanggang 19,700 USD; bawat isa ay humihingi ng net deposit at trading volume sa loob ng 7 hanggang 30 araw, mula 100 USD at 3,000 USD sa unang tier hanggang 20,000 USD at 50,000,000 USD sa huli. Mag-verify sa loob ng 30 araw mula sa registration, kung hindi ay hindi ibibigay ang ikalawang bahagi.",
    },
    {
      topic: "bonus",
      q: "Puwede ko bang i-withdraw ang Binance welcome bonus?",
      a: "Hindi bilang cash. Ibinibigay ng Binance ang mga reward bilang voucher sa Rewards Hub, hindi bilang cash balance. Makikita sa Rewards Hub kung saan magagamit ang bawat voucher at kailan ito mag-e-expire.",
    },
    {
      topic: "bonus",
      q: "Aling mga bansa ang hindi kasama sa Binance welcome voucher?",
      a: "Kailangan ng bonus ang valid na referral, kaya hindi ito sakop kung saan sarado ang referral program ng Binance, gaya ng EEA mula Hulyo 1, 2026. Para sa mga welcome voucher, kabilang din sa mga hindi isinasama ng mga tuntunin ng Binance ang United Kingdom, United States, Canada, Netherlands, Croatia, Norway, Iceland, Liechtenstein, Serbia, Albania, Russia, Japan, Singapore at Hong Kong. Nasa help article ng Binance tungkol sa welcome reward ang buong listahan.",
    },
    {
      topic: "fees",
      q: "Magkano ang diskwento sa Binance fees kapag BNB ang pambayad?",
      a: "Kapag sa BNB mo binayaran ang fees, may 25% diskwento sa spot fees – 0.075% sa halip na 0.10% para sa mga regular na user – at 10% diskwento sa USDⓈ-M futures fees, kaya nagiging 0.018% maker at 0.045% taker.",
    },
    {
      topic: "fees",
      q: "Ano ang pinakamataas na leverage sa Binance?",
      a: "Hanggang 150x sa BTCUSDT at ETHUSDT USDⓈ-M perpetual contract para sa mga posisyon na hanggang 300,000 USDT, at hanggang 125x sa BTCUSD coin-margined perpetual contract. Hindi puwedeng gumamit ng higit sa 20x ang mga futures account na wala pang 30 araw. Malaki ang itinataas ng panganib ng liquidation kapag mataas ang leverage.",
    },
    {
      topic: "fees",
      q: "Magkano ang COIN-M futures fees sa Binance?",
      a: "Nagbabayad ang mga regular na user ng 0.02% maker at 0.05% taker sa COIN-M futures, kapareho ng mga rate sa mga USDⓈ-M na kontratang USDT-margined.",
    },
    {
      topic: "safety",
      q: "Available ba ang Binance sa US?",
      a: "Hindi. Nasa listahan ng mga ipinagbabawal na bansa ng Binance ang United States, kasama ang Canada at Netherlands.",
    },
    {
      topic: "safety",
      q: "Ano ang Binance SAFU fund?",
      a: "Ang SAFU (Secure Asset Fund for Users) ay pondong itinatag ng Binance para protektahan ang mga asset ng mga user sa matitinding sitwasyon. Ayon sa Binance, may laman itong mga crypto asset na nagkakahalaga ng humigit-kumulang US$1 bilyon noong Pebrero 2026, at dinadagdagan ito kapag bumaba sa US$800 milyon.",
    },
    {
      topic: "safety",
      q: "Paano suriin ang proof of reserves ng Binance?",
      a: "Naglalathala ang Binance ng proof of reserves sa proof-of-reserves page nito at puwedeng suriin ng mga naka-log in na user na kasama ang sarili nilang balance.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS ba ang pinakamahusay na Binance referral code?",
      a: "Nagkakaiba ang mga code sa bahagi ng trading fees na ibinabalik ng may-ari at kung may kasama itong affiliate welcome offer. Ibinabalik sa iyo ng NAKAMOTOS ang hanggang 20% ng trading fees mo, gaya ng ipinapakita ng sign-up page nito (“Up to 20% trade rebates”), at may kasama itong welcome bonus na hanggang 19,800 USD. Buksan ang sign-up page ng isang code at basahin kung ano ang ipinapakita nito bago ka mag-register, at huwag magtiwala sa page na nangangako ng higit pa sa ipinapakita ng sign-up page.",
    },
    {
      topic: "referral",
      q: "Magkano sa mga fee ko ang ibinabalik ng NAKAMOTOS?",
      a: "Hanggang 20%, gaya ng ipinapakita ng sign-up page ng Binance para sa code (“Up to 20% trade rebates”). Huwag magtiwala sa page na nangangako ng higit pa sa ipinapakita ng sign-up page.",
    },
    {
      topic: "referral",
      q: "Opisyal na Binance referral code ba ang NAKAMOTOS?",
      a: "Tunay na Binance affiliate code ang NAKAMOTOS: pinapangalanan ng sariling sign-up page ng Binance ang may-ari nito, “Son of Nakamoto (Code: NAKAMOTOS)”. Independent ang website na ito at hindi pinapatakbo ng Binance. Amin ang code na NAKAMOTOS, kaya binabayaran kami ng Binance ng komisyon mula sa trading fees mo, nang walang dagdag na gastos sa iyo.",
    },
  ],
};
