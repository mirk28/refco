import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Feld “Referral ID (Optional)” im letzten Schritt der Registrierung",
    apply:
      "Gib ihn im letzten Schritt der Registrierung in das Feld “Referral ID (Optional)” ein – oder öffne den Registrierungslink auf dieser Seite, der ihn automatisch für dich einträgt.",
    whereToEnter:
      "Binance fragt den Empfehlungscode im letzten Schritt der Registrierung ab – nachdem du deine E-Mail-Adresse oder Telefonnummer bestätigt und ein Passwort festgelegt hast –, und zwar auf der Website ebenso wie in der App. Kommst du über einen Empfehlungslink, trägt Binance den Code selbst ein und zeigt daneben einen grünen Haken mit “Linked” an. Andernfalls gibst du TOPBINANCE in das Feld “Referral ID (Optional)” ein. Der Schritt ist optional und lässt sich überspringen.",
    afterSignupShort: "Ja – innerhalb von 30 Tagen, vor der ersten Einzahlung oder dem ersten Trade",
    afterSignup:
      "Ja, unter bestimmten Voraussetzungen. Auf der Binance-Seite zum Verknüpfen von Empfehlungen (binance.com/en/activity/referral/bind-ref) kannst du einen fehlenden Empfehlungscode nachtragen, wenn dein Konto jünger als 30 Tage ist, weder Einzahlungen noch Handelsaktivität aufweist, noch keine Empfehlung hat und ein Hauptkonto ist, wenn deine Identitätsprüfung in den letzten 180 Tagen nicht für ein anderes Konto verwendet wurde und wenn das Konto nicht wegen Wash Trading markiert ist. Ist eine Empfehlung einmal verknüpft, lässt sie sich laut Binance weder ändern noch entfernen.",
    inviteeReward:
      "TOPBINANCE ist ein Code für Binance Referral Pro. Im Pro-Modus bekommt der eingeladene Nutzer einen Teil seiner eigenen Handelsgebühren in USDC zurück. Mit TOPBINANCE sind das 20 % der Spot- und 10 % der Futures-Gebühren – die Registrierungsseite von Binance für den Code zeigt “up to 20% trading fee rebates”. Dazu kommt: TOPBINANCE ist ein Affiliate-Code mit dem Affiliate-Boosted Welcome Bonus von Binance – Aufgaben im Wert von bis zu 100 USD direkt nach der Registrierung und, sobald deine Identität verifiziert ist, sieben Einzahlungs- und Handelsstufen im Wert von bis zu weiteren 19.700 USD, insgesamt also bis zu 19.800 USD in Gutscheinen.",
    guide: [
      "Binance betreibt zwei Empfehlungsmodi, und jeder Neukunde kann nur einem davon angehören. Links der Form binance.com/register?ref=… – wie der auf dieser Seite – gehören zu Referral Pro: Der Werber erhält eine Provision auf deine Handelsgebühren und kann dir einen Teil davon als Rückvergütung in USDC weitergeben. Der andere Modus, Referral Lite, arbeitet mit Rabattgutscheinen für Handelsgebühren bei kleinen ersten Käufen und Trades; unter einem Pro-Code gibt Binance diese Gutscheine nicht aus.",
      "Eine Pro-Empfehlung gilt für Spot, Margin und Futures. Eröffnest du später ein Futures-Konto, zeigt Binance ein zweites, optionales Feld “Futures Referral ID” an. Es akzeptiert nur einen Code desselben Werbers, der auch dein Hauptkonto eingeladen hat – zwei verschiedene Werber lassen sich also nicht kombinieren.",
      "Entscheidend ist, wo du wohnst. Seit dem 1. Juli 2026 können Nutzer, die in Ländern des EWR registriert sind, in keiner Form mehr am Empfehlungsprogramm von Binance teilnehmen, und die Empfehlungsbedingungen von Binance nennen außerdem Einschränkungen für das Vereinigte Königreich, Singapur, Japan, die Türkei, Hongkong und Israel. Aus den Ländern, die Binance bedient, kannst du trotzdem ein Konto eröffnen – die Empfehlung hat dann aber keine Wirkung.",
    ],
  },
  signup: {
    methods: ["E-Mail-Adresse", "Telefonnummer", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Öffne die Registrierungsseite von Binance",
        text: "Nutze den Registrierungsbutton auf dieser Seite. Er öffnet accounts.binance.com mit hinterlegter Empfehlung – Binance zeigt den Code TOPBINANCE neben dem Formular an.",
      },
      {
        title: "Gib deine E-Mail-Adresse oder Telefonnummer ein",
        text: "Oder fahre mit Google, Apple oder Telegram fort. Akzeptiere die Nutzungsbedingungen und den Datenschutzhinweis, um weiterzukommen.",
      },
      {
        title: "Bestätige den 6-stelligen Code",
        text: "Binance schickt einen 6-stelligen Bestätigungscode an deine E-Mail-Adresse oder Telefonnummer. Er bleibt 30 Minuten gültig.",
      },
      {
        title: "Lege ein Passwort fest",
        text: "Mindestens 8 Zeichen, darunter ein Großbuchstabe und eine Ziffer.",
      },
      {
        title: "Prüfe den Empfehlungscode",
        text: "Im letzten Schritt sollte die Referral ID bereits eingetragen sein, mit grünem Haken und “Linked”. Ist das Feld leer, gib TOPBINANCE ein – oder überspring es, wenn du keine Empfehlung möchtest.",
      },
      {
        title: "Verifiziere deine Identität",
        text: "Anschließend führt Binance dich zur Identitätsprüfung. Jeder Neukunde muss sie abschließen, bevor er einzahlen oder handeln kann.",
      },
    ],
    kycShort: "Pflicht für alle Produkte",
    kyc: "Ja. Binance verlangt von jedem Neukunden eine abgeschlossene Identitätsprüfung (Status “Verified”), bevor er irgendein Produkt nutzen kann – auch Krypto-Einzahlungen und Trades. Du wählst ein Dokument aus, lädst es hoch und durchläufst einen Liveness-Check; laut Binance ist die Prüfung in der Regel innerhalb von 48 Stunden abgeschlossen. Ältere Konten, die nie verifiziert wurden, sind auf Auszahlungen beschränkt.",
    documents:
      "Die meisten Nutzer können sich mit Reisepass, Personalausweis oder Führerschein verifizieren; danach folgt ein Liveness-Check, bei dem dein Gesicht geprüft wird.",
    minAge: "18 Jahre (Nutzungsbedingungen von Binance)",
  },
  welcomeTasks: [
    { task: "Nach der Registrierung: Einsteigeraufgaben", reward: "Bis zu 100 USD" },
    { task: "Nach der Identitätsprüfung, Stufe 1: Nettoeinzahlung von 100 USD und 3.000 USD Spot-Handelsvolumen innerhalb von 7 Tagen", reward: "Bis zu 100 USD" },
    { task: "Stufe 2: Nettoeinzahlung von 200 USD und 10.000 USD Spot-Handelsvolumen innerhalb von 7 Tagen", reward: "Bis zu 200 USD" },
    { task: "Stufe 3: Nettoeinzahlung von 500 USD und 30.000 USD Spot-Handelsvolumen innerhalb von 7 Tagen", reward: "Bis zu 400 USD" },
    { task: "Stufe 4: Nettoeinzahlung von 2.000 USD und 500.000 USD Handelsvolumen in Spot oder Futures innerhalb von 14 Tagen", reward: "Bis zu 1.000 USD" },
    { task: "Stufe 5: Nettoeinzahlung von 5.000 USD und 5.000.000 USD Handelsvolumen in Spot oder Futures innerhalb von 14 Tagen", reward: "Bis zu 3.000 USD" },
    { task: "Stufe 6: Nettoeinzahlung von 10.000 USD und 20.000.000 USD Handelsvolumen in Spot oder Futures innerhalb von 30 Tagen", reward: "Bis zu 5.000 USD" },
    { task: "Stufe 7: Nettoeinzahlung von 20.000 USD und 50.000.000 USD Handelsvolumen in Spot oder Futures innerhalb von 30 Tagen", reward: "Bis zu 10.000 USD" },
  ],
  tokenDiscount:
    "Zahlst du die Gebühren in BNB, sparst du 25 % bei den Spot-Gebühren (0,075 % statt 0,10 %) und 10 % bei den Gebühren für USDⓈ-M-Futures (0,018 % Maker / 0,045 % Taker statt 0,02 % / 0,05 %).",
  extraFeeMarkets: ["COIN-M-Futures"],
  sourceLabels: [
    "Binance: Registrierung auf der Website (Schritt mit dem Empfehlungscode)",
    "Binance: Registrierung in der App",
    "Binance: Empfehlungscode nach der Registrierung verknüpfen",
    "Binance: Die Modi Referral Pro und Referral Lite",
    "Binance: Bedingungen des Empfehlungsprogramms und regionale Einschränkungen",
    "Binance: Willkommensprämien für Neukunden (Rabattgutscheine für Gebühren)",
    "Binance: Affiliate-Boosted Welcome Bonus (Aufgaben und Stufen)",
    "Binance: Gebührensätze im Spot-Handel",
    "Binance: Gebührensätze für USDⓈ-M-Futures",
    "Binance: Gebührensätze für COIN-M-Futures",
    "Binance: Hebel und Margin bei USDⓈ-M-Futures",
    "Binance: Hebelgrenzen für neue Futures-Konten",
    "Binance: Identitätsprüfung",
    "Binance: Nutzungsbedingungen",
    "Binance: Liste der verbotenen Länder",
    "Binance: Lizenzen und Registrierungen",
    "Binance: Reservenachweis (Proof of Reserves)",
    "Binance: SAFU-Fonds",
    "Binance: Über Binance",
  ],
  guides: {
    heading: "Ratgeber auf Binance Square",
    intro:
      "Auf Binance Square, der hauseigenen Content-Plattform von Binance, gibt es außerdem unser kurzes Video dazu, wo du den Code bei der Anmeldung eingibst. Dasselbe Thema behandeln wir auf X und YouTube:",
    linkLabel: "FAQ zum Binance Empfehlungscode",
    videoLinkLabel: "Video: Wo du den Binance Empfehlungscode bei der Anmeldung eingibst",
    featuredLead: "Ausführlicher Ratgeber auf Binance Square:",
  },
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures"],
  bonusHeadline: "Willkommensbonus von bis zu 19.800 USD",
  titleOffer: "Bis 19.800 $",
  benefits: [
    "Affiliate-Willkommensbonus: Aufgaben im Wert von bis zu 100 USD nach der Registrierung, danach bis zu 19.700 USD mehr in sieben Stufen nach der Identitätsprüfung",
    "Eine Empfehlung gilt für Spot, Margin und Futures – ein zweiter Code ist nicht nötig",
    "25 % Rabatt auf Spot-Gebühren und 10 % auf Gebühren für USDⓈ-M-Futures, wenn du die Gebühren in BNB zahlst",
    "Der Code lässt sich bis zu 30 Tage nach der Registrierung noch verknüpfen, solange du weder eingezahlt noch gehandelt hast",
  ],
  benefitNote:
    "Der Willkommensbonus ist der Affiliate-Boosted Welcome Bonus von Binance. Er gilt nur für Registrierungen über den Referral-Pro-Link eines zugelassenen Affiliates wie TOPBINANCE (geprüft am 5. Dezember 2026). Binance zahlt die Prämien als Gutscheine im Rewards Hub aus. Die Aufgaben im Wert von bis zu 19.700 USD werden innerhalb von 2 Stunden nach der Identitätsprüfung zugewiesen – und nur, wenn du dich innerhalb von 30 Tagen nach der Registrierung verifizierst. Jede Stufe verlangt eine Nettoeinzahlung und ein Handelsvolumen innerhalb von 7 bis 30 Tagen – in der ersten Stufe 100 USD und 3.000 USD, in der letzten 20.000 USD und 50.000.000 USD –, deshalb erreichen die meisten Neukunden die ersten Stufen, nicht den vollen Betrag. Binance vergibt diese Aufgaben an die ersten 1.000 Neukunden pro Affiliate in jedem Zeitraum von 30 Tagen, kann je nach Nutzer und Region andere Aufgaben anzeigen und das Programm ohne Vorankündigung ändern. Wo das Empfehlungsprogramm nicht gilt, etwa im EWR, gilt auch der Bonus nicht.",
  headquarters: "Betrieb über ADGM-lizenzierte Gesellschaften in Abu Dhabi",
  regulation:
    "Reguliert durch die ADGM FSRA (Abu Dhabi); weitere Lizenzen und Registrierungen u. a. in Dubai (VARA), Bahrain, Kasachstan, Australien und Japan",
  users: "320 Mio.+ registrierte Nutzer (laut Binance)",
  assets: "600+ Kryptowährungen",
  maxLeverage: "Bis zu 150x (BTCUSDT- und ETHUSDT-Perpetuals)",
  feeNote: "Höhere VIP-Stufen senken die Sätze weiter.",
  products: ["Spot", "Margin", "USDⓈ-M- und COIN-M-Futures", "Optionen", "Copy Trading", "Trading-Bots", "Earn & Launchpool"],
  tagline: "Die tiefste Liquidität bei Krypto-Derivaten",
  quickAnswer:
    "Der Binance Empfehlungscode lautet TOPBINANCE. Binance fragt ihn im letzten Schritt der Registrierung ab; über den Button auf dieser Seite wird er automatisch eingetragen. Ein Code gilt für Spot, Margin und Futures. Hast du ihn vergessen, kannst du bei Binance innerhalb von 30 Tagen nach der Registrierung noch einen Code verknüpfen, solange du weder eingezahlt noch gehandelt hast. Über diesen Affiliate-Code können Neukunden außerdem den Willkommensbonus von Binance von bis zu 19.800 USD in Gutscheinen freischalten: bis zu 100 USD nach der Registrierung und bis zu 19.700 USD über Einzahlungs- und Handelsaufgaben nach der Identitätsprüfung.",
  about: [
    "Binance ging im Juli 2017 an den Start und wurde nach eigenen Angaben innerhalb von 180 Tagen zur größten Kryptobörse der Welt. Heute meldet die Börse mehr als 320 Millionen registrierte Nutzer in über 180 Ländern und listet mehr als 600 Kryptowährungen. Bei Derivaten ist sie die klare Nummer eins: Zum Stichtag unserer Marktdaten hatte Binance mehr Open Interest als die drei nächstplatzierten Börsen im Derivate-Ranking von CoinMarketCap zusammen. Für Trader zählt das, denn tiefe Orderbücher bedeuten engere Spreads und weniger Slippage bei großen Orders.",
    "Mit einem Login hast du Zugriff auf Spot- und Margin-Handel, Futures mit USDⓈ-Margin und mit Coin-Margin, Optionen, Trading-Bots und Copy Trading sowie auf Earn und Launchpool. Der Hebel bei USDⓈ-M-Futures reicht bei den Perpetuals BTCUSDT und ETHUSDT bis 150x für Positionen bis 300.000 USDT; Kontrakte mit Coin-Margin gehen bis 125x. Neue Futures-Konten können in den ersten 30 Tagen höchstens 20x nutzen.",
    "Binance.com wird über drei lizenzierte Gesellschaften von der Financial Services Regulatory Authority des Abu Dhabi Global Market (ADGM) reguliert. Daneben nennt Binance Lizenzen und Registrierungen in Dubai (VARA), Bahrain, Kasachstan, Australien (AUSTRAC), Indien, Indonesien, Japan, Neuseeland, Thailand, Mexiko, El Salvador, Argentinien, Brasilien und Südafrika. Der Reservenachweis kombiniert einen Merkle-Baum mit zk-SNARKs, sodass Nutzer prüfen können, ob ihr eigenes Guthaben enthalten ist, und der 2018 eingerichtete Notfallfonds SAFU verfügte im Februar 2026 über rund 1 Mrd. US-Dollar.",
  ],
  highlights: [
    { title: "Liquidität Nr. 1", text: "Das größte Open Interest und das höchste Futures-Volumen aller Börsen." },
    { title: "Niedrige Futures-Gebühren", text: "0,02 % Maker / 0,05 % Taker im Standardtarif, mit BNB 10 % weniger." },
    { title: "Alles in einer App", text: "Futures, Optionen, Bots, Copy Trading und Earn unter einem Konto." },
  ],
  pros: [
    "Unerreichte Liquidität bei Perpetuals auf BTC, ETH und große Altcoins",
    "Wettbewerbsfähige Standardgebühren plus zusätzlicher BNB-Rabatt",
    "Ein selbst überprüfbarer Reservenachweis und der SAFU-Fonds mit rund 1 Mrd. US-Dollar",
    "Ein fehlender Empfehlungscode lässt sich innerhalb von 30 Tagen noch verknüpfen",
  ],
  cons: [
    "Nicht verfügbar in den USA, in Kanada und in den Niederlanden",
    "Ohne Identitätsprüfung keine Einzahlung und kein Handel",
    "Neue Futures-Konten sind in den ersten 30 Tagen auf einen Hebel von 20x begrenzt",
    "Einwohner des EWR sind seit Juli 2026 vom Empfehlungsprogramm ausgeschlossen",
  ],
  bestFor: [
    "Aktive Futures-Trader, die tiefe Liquidität brauchen",
    "Trader, die eine Plattform für alles wollen",
    "Nutzer mit hohem Handelsvolumen, die von VIP-Stufen profitieren",
  ],
  firstTrade: {
    heading: "Eingezahlt, aber noch keine Rückvergütung? Mach deinen ersten Trade",
    intro:
      "Die TOPBINANCE-Rückvergütung ist ein Anteil an den Handelsgebühren, die du zahlst. Eine Einzahlung allein verursacht keine Gebühr, also kommt bis zu deinem ersten Trade nichts zurück – und viele neue Nutzer hören direkt nach der Einzahlung auf.",
    steps: [
      { title: "Spot-Handel öffnen", text: "Tippe in der App auf Trade, öffne auf der Website Trade → Spot und wähle ein Paar wie BTC/USDT." },
      { title: "Eine kleine Order platzieren", text: "Kauf einen kleinen Betrag mit einer Market-Order oder mit einer Limit-Order, für die die niedrigere Maker-Gebühr gilt. Das Orderformular zeigt den kleinsten Betrag, den Binance für das Paar annimmt." },
      { title: "Die Gebühr in BNB zahlen", text: "Mit BNB in deinem Spot-Wallet und aktivierter BNB-Gebührenzahlung ist die Spot-Gebühr 25 % niedriger – die TOPBINANCE-Rückvergütung kommt obendrauf." },
      { title: "Die Rückvergütung finden", text: "Binance zahlt sie in USDC auf dein Spot-Wallet; deine Handelshistorie zeigt, was jeder Trade an Gebühren gekostet hat." },
      { title: "Die Willkommensaufgaben prüfen", text: "Öffne in der App den Rewards Hub: Mehrere Einsteigeraufgaben sind Handelsaufgaben mit Frist, sieh sie dir also direkt nach deiner ersten Einzahlung an." },
    ],
    note: "Handle nur mit Geld, dessen Verlust du dir leisten kannst. Die Rückvergütung senkt deine Gebühren; vor Kursverlusten schützt sie dich nicht.",
  },
  signupTip:
    "Schließ die Identitätsprüfung gleich ab: Ohne sie lässt Binance neue Konten weder einzahlen noch handeln, und die Willkommensaufgaben gibt es erst, wenn du verifiziert bist.",
  safety:
    "Binance veröffentlicht einen Reservenachweis, der nach eigenen Angaben alle Kontoguthaben im Verhältnis 1:1 gedeckt zeigt – die Prüfung vom 12. November 2026 ergab für BTC eine Reservequote von 100,05 % –, und du kannst dein eigenes Konto unter Wallet → Verification überprüfen. Zum Kontoschutz gehören Zwei-Faktor-Authentifizierung, Passkeys und eine Whitelist für Auszahlungen. Der SAFU-Fonds soll Nutzer in Extremfällen schützen. Keine zentralisierte Börse ist risikofrei – lass dort also nur Guthaben liegen, mit dem du aktiv handelst.",
  restricted:
    "Die Liste der verbotenen Länder von Binance (aktualisiert am 5. Januar 2026) nennt die USA, Kanada, die Niederlande, Kuba, Nordkorea, den Iran, die Krim sowie die sogenannten Volksrepubliken Donezk und Luhansk.",
  faqs: [
    {
      topic: "referral",
      q: "Funktioniert der Binance Empfehlungscode TOPBINANCE?",
      a: "Ja. Am 2. Dezember 2026 öffnete der Link binance.com/register?ref=TOPBINANCE die offizielle Registrierungsseite von Binance, auf der neben dem Anmeldeformular der Code TOPBINANCE zusammen mit “up to 20% trading fee rebates” angezeigt wurde.",
    },
    {
      topic: "referral",
      q: "Was ist der Unterschied zwischen Binance Referral Pro und Referral Lite?",
      a: "Es sind zwei getrennte Modi, und ein Neukunde kann nur in einem davon sein. Bei Referral Pro verdient der Werber eine Provision auf deine Handelsgebühren und kann einen Teil davon als Rückvergütung in USDC an dich weitergeben. Bei Referral Lite erhalten beide Seiten Rabattgutscheine für Handelsgebühren, wenn kleine Aufgaben zum ersten Kauf und zum ersten Trade erledigt sind. TOPBINANCE ist ein Referral-Pro-Code, die Lite-Gutscheine gelten hier also nicht.",
    },
    {
      topic: "referral",
      q: "Gibt es einen eigenen Binance Futures Empfehlungscode?",
      a: "Wenn du ein Futures-Konto eröffnest, zeigt Binance ein optionales Feld “Futures Referral ID” an. Es akzeptiert nur einen Code desselben Werbers, mit dessen Referral-Pro-Code oder -Link du dich registriert hast – eine Empfehlung deckt also praktisch Spot, Margin und Futures ab.",
    },
    {
      topic: "referral",
      q: "Kann ich meinen Binance Empfehlungscode später ändern?",
      a: "Nein. Laut Binance lässt sich eine einmal hergestellte Empfehlungsbeziehung weder ändern noch entfernen. Nur ein Konto ganz ohne Empfehlung kann noch eine verknüpfen – innerhalb von 30 Tagen nach der Registrierung und vor der ersten Einzahlung oder dem ersten Trade.",
    },
    {
      topic: "referral",
      q: "Funktioniert der Binance Empfehlungscode in der EU?",
      a: "Nicht mehr. Nach den Empfehlungsbedingungen von Binance dürfen Nutzer, die in Ländern des EWR registriert sind, seit dem 1. Juli 2026 nicht mehr am Binance Referral Program teilnehmen. Die Bedingungen nennen außerdem Einschränkungen für das Vereinigte Königreich, Singapur, Japan, die Türkei, Hongkong und Israel.",
    },
    {
      topic: "signup",
      q: "Kann ich mich bei Binance mit Google, Apple oder Telegram registrieren?",
      a: "Ja. Neben E-Mail-Adresse oder Telefonnummer bietet die Registrierungsseite von Binance “Continue with Google”, “Continue with Apple” und “Continue with Telegram” an.",
    },
    {
      topic: "signup",
      q: "Welche Anforderungen stellt Binance an das Passwort?",
      a: "Ein Passwort bei Binance braucht mindestens 8 Zeichen, darunter einen Großbuchstaben und eine Ziffer.",
    },
    {
      topic: "signup",
      q: "Wie lange ist der Binance Bestätigungscode gültig?",
      a: "Der 6-stellige Code, den Binance dir bei der Registrierung an deine E-Mail-Adresse oder Telefonnummer schickt, ist 30 Minuten gültig.",
    },
    {
      topic: "signup",
      q: "Wie lange dauert die Identitätsprüfung bei Binance?",
      a: "Laut Binance ist die Prüfung in der Regel innerhalb von 48 Stunden abgeschlossen, nachdem du dein Dokument eingereicht und den Liveness-Check bestanden hast.",
    },
    {
      topic: "signup",
      q: "Kann ich Binance ohne KYC nutzen?",
      a: "Nein. Alle Neukunden müssen verifiziert sein, bevor sie Produkte von Binance nutzen können – auch Krypto-Einzahlungen und Trades. Ältere Konten ohne Verifizierung können nur noch auszahlen.",
    },
    {
      topic: "bonus",
      q: "Welchen Willkommensbonus bekommen Neukunden bei Binance?",
      a: "Mit einem Affiliate-Code wie TOPBINANCE ist es der Affiliate-Boosted Welcome Bonus von Binance im Wert von bis zu 19.800 USD in Gutscheinen. Aufgaben im Wert von bis zu 100 USD erscheinen nach der Registrierung. Innerhalb von 2 Stunden nach der Identitätsprüfung fügt Binance sieben Stufen im Wert von bis zu 19.700 USD hinzu; jede verlangt eine Nettoeinzahlung und ein Handelsvolumen innerhalb von 7 bis 30 Tagen, von 100 USD und 3.000 USD in der ersten bis zu 20.000 USD und 50.000.000 USD in der letzten Stufe. Verifiziere dich innerhalb von 30 Tagen nach der Registrierung, sonst wird der zweite Teil nicht zugewiesen.",
    },
    {
      topic: "bonus",
      q: "Kann ich mir den Binance Willkommensbonus auszahlen lassen?",
      a: "Nicht als Bargeld. Binance zahlt die Prämien als Gutscheine im Rewards Hub aus, nicht als Guthaben, das du abheben kannst. Im Rewards Hub siehst du, wofür sich jeder Gutschein nutzen lässt und wann er verfällt.",
    },
    {
      topic: "bonus",
      q: "Welche Länder sind von den Binance Willkommensgutscheinen ausgeschlossen?",
      a: "Der Bonus setzt eine gültige Empfehlung voraus und gilt deshalb nicht dort, wo das Empfehlungsprogramm von Binance geschlossen ist – etwa im EWR seit dem 1. Juli 2026. Für die Willkommensgutscheine schließen die Bedingungen von Binance außerdem unter anderem das Vereinigte Königreich, die USA, Kanada, die Niederlande, Kroatien, Norwegen, Island, Liechtenstein, Serbien, Albanien, Russland, Japan, Singapur und Hongkong aus. Die vollständige Liste steht im Hilfeartikel von Binance zu den Willkommensprämien.",
    },
    {
      topic: "fees",
      q: "Wie hoch ist der BNB-Gebührenrabatt bei Binance?",
      a: "Wer die Gebühren in BNB zahlt, spart 25 % bei den Spot-Gebühren – 0,075 % statt 0,10 % für normale Nutzer – und 10 % bei den Gebühren für USDⓈ-M-Futures, was 0,018 % Maker und 0,045 % Taker ergibt.",
    },
    {
      topic: "fees",
      q: "Wie hoch ist der maximale Hebel bei Binance?",
      a: "Bis zu 150x bei den USDⓈ-M-Perpetuals BTCUSDT und ETHUSDT für Positionen bis 300.000 USDT und bis zu 125x beim BTCUSD-Perpetual mit Coin-Margin. Futures-Konten, die jünger als 30 Tage sind, können höchstens 20x nutzen. Ein hoher Hebel erhöht das Risiko einer Liquidation erheblich.",
    },
    {
      topic: "fees",
      q: "Wie hoch sind die Gebühren für COIN-M-Futures bei Binance?",
      a: "Normale Nutzer zahlen bei COIN-M-Futures 0,02 % Maker und 0,05 % Taker – dieselben Sätze wie bei den USDⓈ-M-Kontrakten mit USDT-Margin.",
    },
    {
      topic: "safety",
      q: "Ist Binance in den USA verfügbar?",
      a: "Nein. Die USA stehen zusammen mit Kanada und den Niederlanden auf der Liste der verbotenen Länder von Binance.",
    },
    {
      topic: "safety",
      q: "Was ist der SAFU-Fonds von Binance?",
      a: "SAFU (Secure Asset Fund for Users) ist ein Notfallfonds, den Binance 2018 eingerichtet hat, um Nutzer in Extremfällen zu schützen. Nach Angaben von Binance hielt er im Februar 2026 Krypto-Assets im Wert von rund 1 Mrd. US-Dollar und wird aufgestockt, sobald er unter 800 Mio. US-Dollar fällt.",
    },
    {
      topic: "safety",
      q: "Wie prüfe ich den Reservenachweis von Binance?",
      a: "Binance veröffentlicht seine Reservequoten auf der Seite zum Reservenachweis (Proof of Reserves) und nutzt dafür einen Merkle-Baum mit zk-SNARKs. Eingeloggte Nutzer können unter Wallet → Verification bestätigen, dass ihr eigenes Guthaben enthalten ist.",
    },
  ],
};
