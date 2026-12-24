import type { AlternativesText } from "../../../types";

export const mexc: AlternativesText = {
  role: "Ada ya maker sifuri, hadi 500x",
  pick: "MEXC ina ada za kawaida za chini zaidi (0% maker) na leverage ya juu zaidi (hadi 500x kwenye BTCUSDT) kati ya majukwaa saba ya tovuti hii, lakini haina leseni ya daraja la kwanza na inakabiliwa na amri ya Marekani inayoanza kutumika 9 Januari 2027",
  pitch:
    "MEXC inashindana kwa bei: hakuna ada ya maker kwenye spot na kwenye mikataba mingi ya futures, 0.02% taker kwenye futures za ETHUSDT na leverage ya hadi 500x kwenye BTCUSDT na ETHUSDT. Inaorodhesha jozi 1,224 za spot na mikataba 1,157 ya futures – na yenyewe inasema haina leseni ya daraja la kwanza wala kibali cha MiCA. Kuanzia 9 Januari 2027 amri ya Marekani inazikataza taasisi za fedha za Marekani kufanya uhamisho wa pesa unaohusisha MEXC Global.",
  chooseIf: [
    "Unafanya biashara mara kwa mara na ada ndizo gharama yako kubwa zaidi – maker hulipa 0% kwenye spot na kwenye mikataba mingi ya futures",
    "Unatafuta tokeni mpya mara tu zinapoorodheshwa: jozi 1,224 za spot na mikataba 1,157 ya futures",
    "Ulijisajili bila msimbo wa rufaa – MEXC inakuruhusu kuunganisha mwalikaji wewe mwenyewe ndani ya siku 30",
  ],
  thinkTwiceIf: [
    "Unajali udhibiti – MEXC inasema haina leseni ya daraja la kwanza wala kibali cha MiCA, na mamlaka ya Marekani FinCEN imeitaja MEXC Global kuwa chanzo kikuu cha wasiwasi wa utakatishaji fedha",
    "Unaishi Marekani, Uingereza, Kanada, Ufaransa, Uholanzi, Singapore au Hong Kong – Makubaliano ya Mtumiaji ya MEXC yanayataja yote kuwa maeneo yaliyopigwa marufuku",
    "Unategemea bonasi – haziwezi kutolewa na unazipoteza ukihamisha pesa kutoka akaunti ya Futures mapema",
  ],
  intro:
    "MEXC inawavutia wafanyabiashara kwa kutotoza ada ya maker, leverage ya hadi 500x na orodha ndefu sana ya masoko. Watu hutafuta mbadala wa MEXC hasa kwa sababu za udhibiti (MEXC inasema haina leseni ya daraja la kwanza wala kibali cha MiCA, na amri ya Marekani dhidi yake inaanza kutumika 9 Januari 2027), kwa sababu imeondoka Uholanzi, inajiondoa hatua kwa hatua Ufaransa na imefungwa kwa wakazi wa Marekani, Uingereza na Kanada, au kwa sababu wanahitaji bidhaa ambazo MEXC haionyeshi kwenye tovuti yake, kama options au margin ya spot. Ukurasa huu unalinganisha MEXC na majukwaa mbadala sita yanayokaribiana nayo zaidi, kwa kutumia takwimu kutoka kwenye tovuti za majukwaa yenyewe.",
  reasons: [
    {
      title: "Hakuna leseni ya daraja la kwanza",
      text: "Kampuni unayoingia nayo mkataba ni MEXC (Comoros) Ltd, iliyosajiliwa katika Muungano wa Comoro. MEXC haitaji leseni yoyote kwenye kurasa zake, inasema haina leseni ya daraja la kwanza wala kibali cha MiCA, na mwongozo wake yenyewe unaeleza kuwa imo kwenye rejista ya muda ya ESMA ya taasisi zisizozingatia kanuni.",
    },
    {
      title: "Amri ya Marekani inaanza kutumika 9 Januari 2027",
      text: "Mnamo 6 Novemba 2026, FinCEN – mamlaka ya Wizara ya Fedha ya Marekani inayopambana na uhalifu wa kifedha – iliitaja MEXC Global kuwa chanzo kikuu cha wasiwasi wa utakatishaji fedha kuhusiana na fedha haramu za Urusi. Kuanzia 9 Januari 2027, taasisi za fedha za Marekani haziruhusiwi kuitumia pesa wala kupokea pesa kutoka kwayo, ikiwemo crypto. MEXC inasema inaendelea na shughuli zake kama kawaida na mali za watumiaji ziko salama.",
    },
    {
      title: "MEXC imeondoka Uholanzi na inaondoka Ufaransa",
      text: "Makubaliano ya Mtumiaji (yaliyosasishwa 9 Desemba 2026) yanazitaja Ufaransa na Uholanzi kuwa nchi zilizopigwa marufuku. Tarehe ya mwisho ya kuwaondoa watumiaji nchini Uholanzi ilikuwa 16 Novemba 2026; nchini Ufaransa MEXC inasitisha huduma kwa awamu hadi 5 Machi 2027.",
    },
    {
      title: "Imefungwa kwa Marekani, Uingereza na Kanada",
      text: "Marekani, Uingereza, Kanada, Singapore, Hong Kong, Malaysia, China bara, Urusi, Belarus na Kazakhstan nazo ni maeneo yaliyopigwa marufuku.",
    },
    {
      title: "Kwa vitendo, uthibitishaji unahitajika",
      text: "MEXC inasema kutokamilisha KYC kunaweza kuathiri uwezo wako wa kuweka pesa, kutoa pesa na kufanya biashara, na zawadi zake zinahitaji angalau Primary KYC.",
    },
    {
      title: "Bonasi zenye masharti",
      text: "Bonasi haziwezi kutolewa – faida unayopata kwa kuzitumia pekee ndiyo inayoweza kutolewa – na ukihamisha pesa kutoka akaunti ya Futures kabla bonasi haijatumika yote, unapoteza bonasi nzima.",
    },
    {
      title: "Bidhaa ambazo hatukuzipata",
      text: "Mnamo 24 Desemba 2026, menyu za tovuti ya MEXC yenyewe hazikuwa na biashara ya options, margin ya spot wala pochi ya kujihifadhia mwenyewe (self-custody).",
    },
  ],
  stayIf: [
    "Unaamua kwa kuangalia ada: 0% maker na 0.02% taker kwenye futures za ETHUSDT, 0% / 0.05% kwenye spot ya BTC/USDT",
    "Unafanya biashara ya tokeni mpya na ndogo mapema – jozi 1,224 za spot na mikataba 1,157 ya futures",
    "Unakubali jukwaa la offshore na unaweka huko mtaji wako wa biashara pekee",
  ],
  faqs: [
    {
      q: "Je, MEXC inaondoka Ufaransa na Uholanzi?",
      a: "Ndiyo. Makubaliano ya Mtumiaji ya MEXC (yaliyosasishwa 9 Desemba 2026) yanazitaja nchi zote mbili kuwa maeneo yaliyopigwa marufuku. Kwa Uholanzi, tarehe ya mwisho ya kuwaondoa watumiaji ilikuwa 16 Novemba 2026; nchini Ufaransa inasitisha huduma kwa awamu kati ya 28 Oktoba 2026 na 5 Machi 2027, na usajili mpya tayari umefungwa.",
    },
    {
      q: "Je, MEXC inahudumia Umoja wa Ulaya (EU)?",
      a: "Kurasa za MEXC yenyewe hazikubaliani. Makubaliano yake ya Mtumiaji yanapiga marufuku Ufaransa na Uholanzi, na makala yake kuhusu nchi zilizozuiwa inasema nchi nyingine za EU na Eneo la Kiuchumi la Ulaya (EEA) hazijapigwa marufuku – huku ikieleza kwamba MEXC haina kibali cha MiCA na imeorodheshwa kwenye rejista ya muda ya ESMA ya taasisi zisizozingatia kanuni. Makala mbili mpya zaidi za MEXC, za 22 Oktoba na 7 Novemba 2026, zinasema MEXC haihudumii EEA. Yeyote aliye katika EEA anayetaka jukwaa lenye kibali chini ya MiCA atalazimika kuangalia majukwaa mbadala.",
    },
    {
      q: "Je, MEXC ina options au biashara ya margin kwenye spot?",
      a: "Hatukupata yoyote kati ya hizo kwenye tovuti ya MEXC yenyewe. Mnamo 24 Desemba 2026 menyu zake hazikuwa na bidhaa hizo mbili; mnamo 16 Novemba 2026 kituo chake cha msaada hakikutoa matokeo yoyote ya options, na aina za akaunti kilizozieleza zilikuwa Spot, Futures, Fiat na Copy Trade. Derivatives za MEXC ni futures zenye margin ya USDT na zenye margin ya sarafu (coin-margined).",
    },
  ],
  reserves: "USDT 130%, USDC 134%, BTC 411%, ETH 111% (snapshot ya 9 Desemba 2026)",
  fund: "Guardian Fund wa dola milioni 100 na 2,000 BTC, pamoja na mfuko wa bima wa futures",
  featureNotes: {
    copyTrading: "Copy trading ya futures yenye akaunti tofauti ya Copy Trade",
    tradingBots: "Roboti ya grid kwa futures, pamoja na roboti za grid na DCA kwa spot",
    options: "",
    demoTrading: "Biashara ya demo ya futures kwa data halisi ya soko",
    margin: "",
    p2p: "P2P bila ada kwa USDT, BTC, ETH na sarafu nyingine",
    fiat: "Kadi za Visa na Mastercard, uhamisho wa benki na Apple Pay",
    earn: "Akiba isiyo na muda maalum na yenye muda maalum, pamoja na On-Chain Earn",
    launchpad: "Kujiandikisha kununua tokeni mpya kupitia Launchpad",
    web3Wallet: "",
    card: "MEXC Global Card, kadi ya malipo ya crypto; APAC Card ilifikia mwisho 11 Novemba 2026",
  },
  countryNotes: {
    de: "nje ya orodha ya marufuku, lakini MEXC haina kibali cha MiCA, na kwa mujibu wa makala yake mpya zaidi haihudumii EU/EEA",
    fr: "huduma zinasitishwa hatua kwa hatua hadi 5 Machi 2027",
    nl: "uondoaji wa mwisho wa watumiaji mnamo 16 Novemba 2026",
    es: "nje ya orodha ya marufuku, lakini MEXC haina kibali cha MiCA, na kwa mujibu wa makala yake mpya zaidi haihudumii EU/EEA",
    it: "nje ya orodha ya marufuku, lakini MEXC haina kibali cha MiCA, na kwa mujibu wa makala yake mpya zaidi haihudumii EU/EEA",
    au: "nje ya orodha ya marufuku; leverage ya 500x haitolewi",
    jp: "bila marufuku, lakini MEXC inaiweka Japani kwenye kundi la nchi zenye vizuizi – app yake haipo kwenye maduka ya app ya Japani",
    in: "bila marufuku, lakini MEXC inaiweka India kwenye kundi la nchi zenye vizuizi – app yake haipatikani kwenye maduka ya app huko",
  },
  regional:
    "Nchini Brazili huduma za MEXC hutolewa na MEXC Brasil, kampuni ya ndani ya nchi iliyo sehemu ya kundi hilo na isiyotoa futures (tangazo la MEXC la 16 Desemba 2026).",
  mica: "",
  sourceLabels: [
    "MEXC: Copy trading",
    "MEXC: Roboti ya grid kwa futures",
    "MEXC: Biashara ya demo ya futures",
    "MEXC: Aina za akaunti zimefafanuliwa",
    "MEXC: Biashara ya P2P",
    "MEXC: Kununua crypto kwa kadi au uhamisho wa benki",
    "MEXC: Earn",
    "MEXC: Launchpad",
    "MEXC: Kuielewa MEXC Card",
    "MEXC: Kusitishwa kwa huduma nchini Ufaransa",
    "MEXC: Mabadiliko ya huduma nchini Brazili",
    "MEXC: Mwisho wa APAC Card",
    "MEXC Learn: MEXC vs HTX (EEA, 22 Oktoba 2026)",
    "MEXC Learn: Kutafuta mbadala wa MEXC",
  ],
};
