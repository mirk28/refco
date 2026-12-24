import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Feld “Referral ID (Optional)” im letzten Schritt der Registrierung",
    apply:
      "Gib ihn im letzten Schritt der Registrierung in das Feld “Referral ID (Optional)” ein – oder öffne den Registrierungslink auf dieser Seite, der ihn automatisch für dich einträgt.",
    whereToEnter:
      "Binance fragt den Empfehlungscode im letzten Schritt der Registrierung ab – nachdem du deine E-Mail-Adresse oder Telefonnummer bestätigt und ein Passwort festgelegt hast –, und zwar auf der Website ebenso wie in der App. Kommst du über einen Empfehlungslink, trägt Binance den Code selbst ein und zeigt daneben einen grünen Haken mit “Linked” an. Andernfalls gibst du NAKAMOTOS in das Feld “Referral ID (Optional)” ein. Der Schritt ist optional und lässt sich überspringen.",
    afterSignupShort: "Ja – innerhalb von 30 Tagen, vor der ersten Einzahlung oder dem ersten Trade",
    afterSignup:
      "Ja, unter bestimmten Voraussetzungen. Bei der Standardverknüpfung von Binance trägst du einen fehlenden Empfehlungscode auf der Seite zum Verknüpfen von Empfehlungen (binance.com/en/activity/referral/bind-ref) nach, wenn dein Konto jünger als 30 Tage ist, weder Einzahlungen noch Handelsaktivität aufweist, noch keine Empfehlung hat und ein Hauptkonto ist, wenn deine Identitätsprüfung in den letzten 180 Tagen nicht für ein anderes Konto verwendet wurde und wenn das Konto nicht wegen Wash Trading markiert ist. Ist eine Empfehlung einmal verknüpft, lässt sie sich laut Binance weder ändern noch entfernen. Für einige bestehende Konten ohne Werber beschreibt Binance daneben einen gesonderten Antrag, Affiliate Rebind: Der Affiliate stößt ihn an, Binance legt eigene Bedingungen fest – darunter weniger als 5.000 USD Handelsvolumen in den letzten 90 Tagen und 150.000 USD Volumen innerhalb von 30 Tagen nach dem Antrag – und garantiert keine Genehmigung. So viel zu handeln kostet Gebühren und birgt ein echtes Verlustrisiko – ein Grund, mehr zu handeln, ist das also nie.",
    inviteeReward:
      "Mit NAKAMOTOS bekommst du bis zu 20 % deiner Handelsgebühren zurück: Am 17. Dezember 2026 zeigte die Registrierungsseite von Binance für den Code “Son of Nakamoto (Code: NAKAMOTOS)” zusammen mit “Up to 20% trade rebates”. Binance rechnet die Rückvergütung stündlich zusammen und zahlt sie innerhalb von etwa sechs Stunden nach jedem Trade, für den eine Gebühr angefallen ist, auf dein Spot-Konto aus. Dazu kommt: NAKAMOTOS ist ein Affiliate-Code mit dem Affiliate-Boosted Welcome Bonus von Binance – Aufgaben im Wert von bis zu 100 USD direkt nach der Registrierung und, sobald deine Identität innerhalb von 30 Tagen verifiziert ist, sieben Einzahlungs- und Handelsstufen im Wert von bis zu weiteren 19.700 USD, insgesamt also bis zu 19.800 USD in Gutscheinen.",
    guide: [
      "Binance betreibt zwei Empfehlungsmodi, und jeder Neukunde kann nur einem davon angehören. Ein Link mit Gebührenbeteiligung wie binance.com/join?ref=NAKAMOTOS – der auf dieser Seite – gehört zur Pro-Seite: Der Werber erhält eine Provision auf deine Handelsgebühren und gibt dir einen Teil davon als Rückvergütung weiter. Der andere Modus, Referral Lite, arbeitet mit Rabattgutscheinen für Handelsgebühren bei kleinen ersten Käufen und Trades; unter einem Code mit Gebührenbeteiligung wie NAKAMOTOS gibt Binance diese Gutscheine nicht aus.",
      "Eine Empfehlung gilt für Spot, Margin und Futures. Eröffnest du später ein Futures-Konto, zeigt Binance ein zweites, optionales Feld “Futures Referral ID” an. Es akzeptiert nur einen Code desselben Werbers, der auch dein Hauptkonto eingeladen hat: Mit NAKAMOTOS gibst du dort noch einmal NAKAMOTOS ein oder lässt das Feld leer.",
      "Entscheidend ist, wo du wohnst. Seit dem 1. Juli 2026 können Nutzer, die in Ländern des EWR registriert sind, in keiner Form mehr am Empfehlungsprogramm von Binance teilnehmen. Die Referral Program Additional Notes von Binance (ergänzende Hinweise zum Empfehlungsprogramm) schließen außerdem Einwohner Singapurs, Nutzer von Binance FZE (der Gesellschaft in Dubai) und von Binance Israel, in Japan wohnhafte Nutzer als Geworbene, Nutzer mit Sitz in der Türkei und in Hongkong ansässige Geworbene aus, und für Nutzer im Vereinigten Königreich hat Binance die Empfehlungsprovisionen abgeschafft. Aus den Ländern, die Binance bedient, kannst du trotzdem ein Konto eröffnen – die Empfehlung hat dann aber keine Wirkung.",
    ],
  },
  signup: {
    methods: ["E-Mail-Adresse", "Telefonnummer", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Öffne die Registrierungsseite von Binance",
        text: "Nutze den Registrierungsbutton auf dieser Seite. Er öffnet die Registrierungsseite von Binance mit hinterlegter Empfehlung – Binance zeigt neben dem Formular “Son of Nakamoto (Code: NAKAMOTOS)” an.",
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
        text: "Im letzten Schritt sollte die Referral ID bereits eingetragen sein, mit grünem Haken und “Linked”. Ist das Feld leer, gib NAKAMOTOS ein – oder überspring es, wenn du keine Empfehlung möchtest.",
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
    minAge: "18 Jahre oder das Volljährigkeitsalter an deinem Wohnort, falls es höher ist (Nutzungsbedingungen von Binance)",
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
    "Binance: Funktion Affiliates Rebind (gesonderter Antrag für bestehende Konten)",
    "Binance: Die Modi Referral Pro und Referral Lite",
    "Binance: Referral Program Additional Notes (regionale Einschränkungen)",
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
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures"],
  bonusHeadline: "Bis zu 20 % Gebührenrückvergütung plus Willkommensbonus von bis zu 19.800 USD",
  titleOffer: "bis zu 20 % und 19.800 $",
  codePage: {
    top: ["Auch auf binance.com: die Seite zum ", "Binance Empfehlungscode", " NAKAMOTOS."],
    inText: ["Rückvergütung und Willkommensbonus fasst auch die ", "NAKAMOTOS-Seite auf binance.com", " zusammen – mit einem Registrierungsbutton, der den Code schon einträgt."],
  },
  benefits: [
    "Bis zu 20 % deiner Handelsgebühren zurück, wie die Registrierungsseite von Binance für den Code zeigt",
    "Affiliate-Willkommensbonus: Aufgaben im Wert von bis zu 100 USD nach der Registrierung, danach bis zu 19.700 USD mehr in sieben Stufen nach der Identitätsprüfung innerhalb von 30 Tagen",
    "Eine Empfehlung gilt für Spot, Margin und Futures – ein zweiter Code ist nicht nötig",
    "25 % Rabatt auf Spot-Gebühren und 10 % auf Gebühren für USDⓈ-M-Futures, wenn du die Gebühren in BNB zahlst",
    "Über die Standardverknüpfung von Binance lässt sich der Code bis zu 30 Tage nach der Registrierung noch nachtragen, solange du weder eingezahlt noch gehandelt hast",
  ],
  benefitNote:
    "Der Willkommensbonus ist der Affiliate-Boosted Welcome Bonus von Binance. Er gilt nur für Registrierungen über den Link eines zugelassenen Affiliates wie NAKAMOTOS (geprüft am 19. Dezember 2026; am 17. Dezember 2026 zeigte die Registrierungsseite für NAKAMOTOS “Up to $19,800 new user bonus”). Binance zahlt die Prämien als Gutscheine im Rewards Hub aus. Die Aufgaben im Wert von bis zu 19.700 USD werden innerhalb von 2 Stunden nach der Identitätsprüfung zugewiesen – und nur, wenn du dich innerhalb von 30 Tagen nach der Registrierung verifizierst. Jede Stufe verlangt eine Nettoeinzahlung und ein Handelsvolumen innerhalb von 7 bis 30 Tagen: in der ersten Stufe 100 USD und 3.000 USD, in der letzten, die für den vollen Betrag nötig ist, 20.000 USD und 50.000.000 USD. Binance vergibt diese Aufgaben an die ersten 1.000 Neukunden pro Affiliate in jedem gleitenden Zeitraum von 30 Tagen, kann je nach Nutzer und Region andere Aufgaben anzeigen und das Programm ohne Vorankündigung ändern. Wo das Empfehlungsprogramm nicht gilt, etwa im EWR, gilt auch der Bonus nicht.",
  headquarters: "Betrieb über ADGM-lizenzierte Gesellschaften in Abu Dhabi",
  regulation:
    "Reguliert durch die ADGM FSRA (Abu Dhabi); weitere Lizenzen und Registrierungen u. a. in Dubai (VARA), Bahrain, Kasachstan, Australien und Japan",
  users: "320 Mio.+ registrierte Nutzer (laut Binance)",
  assets: "600+ Kryptowährungen",
  maxLeverage: "Bis zu 150x (BTCUSDT- und ETHUSDT-Perpetuals)",
  feeNote: "Höhere VIP-Stufen senken die Sätze weiter.",
  products: ["Spot", "Margin", "USDⓈ-M- und COIN-M-Futures", "Optionen", "Copy Trading", "Trading-Bots", "Earn & Launchpool"],
  tagline: "Der größte Derivatemarkt nach Open Interest",
  quickAnswer:
    "Der Binance Empfehlungscode lautet NAKAMOTOS. Er bringt dir bis zu 20 % deiner Handelsgebühren zurück und schaltet den Willkommensbonus von Binance von bis zu 19.800 USD in Gutscheinen frei: bis zu 100 USD nach der Registrierung, den Rest über Einzahlungs- und Handelsaufgaben nach der Identitätsprüfung. Gib ihn im letzten Schritt der Registrierung in das Feld “Referral ID (Optional)” ein; der Button auf dieser Seite trägt ihn automatisch für dich ein. Vergessen? Über die Standardverknüpfung von Binance kannst du ihn innerhalb von 30 Tagen nachtragen, vor der ersten Einzahlung oder dem ersten Trade. Einwohner des EWR sind seit dem 1. Juli 2026 ausgeschlossen. Code geprüft am 17. Dezember 2026. NAKAMOTOS ist unser Code: Binance zahlt uns eine Provision, für dich ohne Mehrkosten.",
  about: [
    "Binance ging im Juli 2017 an den Start und wurde nach eigenen Angaben innerhalb von 180 Tagen zur größten Kryptobörse der Welt. Heute meldet die Börse mehr als 320 Millionen registrierte Nutzer in über 180 Ländern und listet mehr als 600 Kryptowährungen. Bei Derivaten ist sie die größte der sieben hier verglichenen Börsen: Zum Stichtag unserer Marktdaten hatte Binance mehr Open Interest als die drei nächstplatzierten Börsen im Derivate-Ranking von CoinMarketCap zusammen. Das Open Interest zeigt die Größe, nicht die Handelskosten – Spreads und Slippage haben wir nicht gemessen.",
    "Mit einem Login hast du Zugriff auf Spot- und Margin-Handel, Futures mit USDⓈ-Margin und mit Coin-Margin, Optionen, Trading-Bots und Copy Trading sowie auf Earn und Launchpool. Der Hebel bei USDⓈ-M-Futures reicht bei den Perpetuals BTCUSDT und ETHUSDT bis 150x für Positionen bis 300.000 USDT; Kontrakte mit Coin-Margin gehen bis 125x. Neue Futures-Konten können in den ersten 30 Tagen höchstens 20x nutzen.",
    "Binance.com wird über drei lizenzierte Gesellschaften von der Financial Services Regulatory Authority des Abu Dhabi Global Market (ADGM) reguliert. Daneben nennt Binance Lizenzen und Registrierungen in Dubai (VARA), Bahrain, Kasachstan, Australien (AUSTRAC), Indien, Indonesien, Japan, Neuseeland, Thailand, Mexiko, El Salvador, Argentinien, Brasilien und Südafrika. Binance veröffentlicht einen Reservenachweis und lässt eingeloggte Nutzer prüfen, ob ihr eigenes Guthaben enthalten ist, und der Notfallfonds SAFU verfügte im Februar 2026 über rund 1 Mrd. US-Dollar.",
  ],
  highlights: [
    { title: "Größter Derivatemarkt", text: "Platz 1 nach Open Interest im Derivate-Ranking von CoinMarketCap." },
    { title: "Niedrige Futures-Gebühren", text: "0,02 % Maker / 0,05 % Taker im Standardtarif, mit BNB 10 % weniger." },
    { title: "Alles in einer App", text: "Futures, Optionen, Bots, Copy Trading und Earn unter einem Konto." },
  ],
  pros: [
    "Das größte Open Interest im Derivate-Ranking von CoinMarketCap",
    "Wettbewerbsfähige Standardgebühren plus zusätzlicher BNB-Rabatt",
    "Ein veröffentlichter Reservenachweis und der SAFU-Fonds mit rund 1 Mrd. US-Dollar",
    "Ein fehlender Empfehlungscode lässt sich per Standardverknüpfung innerhalb von 30 Tagen noch nachtragen, vor der ersten Einzahlung oder dem ersten Trade",
  ],
  cons: [
    "Nicht verfügbar in den USA, in Kanada und in den Niederlanden",
    "Ohne Identitätsprüfung keine Einzahlung und kein Handel",
    "Neue Futures-Konten sind in den ersten 30 Tagen auf einen Hebel von 20x begrenzt",
    "Einwohner des EWR sind seit Juli 2026 vom Empfehlungsprogramm ausgeschlossen",
  ],
  bestFor: [
    "Aktive Futures-Trader, die den größten Derivatemarkt suchen",
    "Trader, die eine Plattform für alles wollen",
    "Nutzer mit hohem Handelsvolumen, die von VIP-Stufen profitieren",
  ],
  firstTrade: {
    heading: "Eingezahlt, aber noch keine Rückvergütung? Mach deinen ersten Trade",
    intro:
      "Die NAKAMOTOS-Rückvergütung ist ein Anteil an den Handelsgebühren, die du zahlst. Eine Einzahlung allein verursacht keine Gebühr, also kommt bis zu deinem ersten Trade nichts zurück – und viele neue Nutzer hören direkt nach der Einzahlung auf.",
    steps: [
      { title: "Spot-Handel öffnen", text: "Tippe in der App auf Trade, öffne auf der Website Trade → Spot und wähle ein Paar wie BTC/USDT." },
      { title: "Eine kleine Order platzieren", text: "Kauf einen kleinen Betrag mit einer Market- oder einer Limit-Order – als normaler Nutzer zahlst du in beiden Fällen dieselbe Spot-Gebühr von 0,10 %. Das Orderformular zeigt den kleinsten Betrag, den Binance für das Paar annimmt." },
      { title: "Die Gebühr in BNB zahlen", text: "Mit BNB in deinem Spot-Wallet und aktivierter BNB-Gebührenzahlung ist die Spot-Gebühr 25 % niedriger – die NAKAMOTOS-Rückvergütung kommt obendrauf." },
      { title: "Die Rückvergütung finden", text: "Binance rechnet die Rückvergütung stündlich zusammen und zahlt sie innerhalb von etwa sechs Stunden nach jedem Trade, für den eine Gebühr angefallen ist, auf dein Spot-Konto aus; deine Handelshistorie zeigt, was jeder Trade an Gebühren gekostet hat." },
      { title: "Die Willkommensaufgaben prüfen", text: "Öffne in der App den Rewards Hub: Die Willkommensaufgaben müssen innerhalb einer festgelegten Zahl von Tagen erledigt werden, sieh sie dir also direkt nach deiner ersten Einzahlung an." },
    ],
    note: "Handle nur mit Geld, dessen Verlust du dir leisten kannst. Die Rückvergütung senkt deine Gebühren; vor Kursverlusten schützt sie dich nicht.",
  },
  signupTip:
    "Schließ die Identitätsprüfung gleich ab: Ohne sie lässt Binance neue Konten weder einzahlen noch handeln, und die Willkommensstufen im Wert von bis zu 19.700 USD werden nur zugewiesen, wenn du dich innerhalb von 30 Tagen nach der Registrierung verifizierst.",
  safety:
    "Binance veröffentlicht einen Reservenachweis und lässt eingeloggte Nutzer prüfen, ob ihr eigenes Guthaben enthalten ist. Aktiviere direkt nach der Registrierung die Zwei-Faktor-Authentifizierung – Binance empfiehlt mindestens eine 2FA-Methode. Der SAFU-Fonds soll Nutzer in Extremfällen schützen. Keine zentralisierte Börse ist risikofrei – lass dort also nur Guthaben liegen, mit dem du aktiv handelst.",
  restricted:
    "Die Liste der verbotenen Länder von Binance (aktualisiert am 5. Januar 2026) nennt die USA, Kanada, die Niederlande, Kuba, Nordkorea, den Iran, die Krim sowie die sogenannten Volksrepubliken Donezk und Luhansk.",
  faqs: [
    {
      topic: "referral",
      q: "Funktioniert der Binance Empfehlungscode NAKAMOTOS?",
      a: "Ja. Am 17. Dezember 2026 öffnete der Link binance.com/join?ref=NAKAMOTOS die Registrierungsseite von Binance selbst, auf der neben dem Anmeldeformular “Son of Nakamoto (Code: NAKAMOTOS)” zusammen mit “Up to 20% trade rebates” und “Up to $19,800 new user bonus” angezeigt wurde.",
    },
    {
      topic: "referral",
      q: "Was ist der Unterschied zwischen Binance Referral Pro und Referral Lite?",
      a: "Es sind zwei getrennte Modi, und ein Neukunde kann nur in einem davon sein. Bei Referral Pro verdient der Werber eine Provision auf deine Handelsgebühren und kann einen Teil davon als Rückvergütung an dich weitergeben. Bei Referral Lite erhalten beide Seiten Rabattgutscheine für Handelsgebühren, wenn kleine Aufgaben zum ersten Kauf und zum ersten Trade erledigt sind. NAKAMOTOS beteiligt dich an den Gebühren, gehört also zur Pro-Seite, und die Lite-Gutscheine gelten hier nicht.",
    },
    {
      topic: "referral",
      q: "Gibt es einen eigenen Binance Futures Empfehlungscode?",
      a: "Wenn du ein Futures-Konto eröffnest, zeigt Binance ein optionales Feld “Futures Referral ID” an. Es akzeptiert nur einen Code desselben Werbers, mit dessen Code oder Link du dich registriert hast – bei NAKAMOTOS ist das wieder NAKAMOTOS –, also deckt eine Empfehlung Spot, Margin und Futures ab.",
    },
    {
      topic: "referral",
      q: "Kann ich meinen Binance Empfehlungscode später ändern?",
      a: "Nein. Laut Binance lässt sich eine einmal hergestellte Empfehlungsbeziehung weder ändern noch entfernen. Nur ein Konto ganz ohne Empfehlung kann noch eine verknüpfen: per Standardverknüpfung innerhalb von 30 Tagen nach der Registrierung und vor der ersten Einzahlung oder dem ersten Trade oder – bei einigen bestehenden Konten – über den gesonderten Antrag Affiliate Rebind, für den eigene Bedingungen gelten und dessen Genehmigung nicht garantiert ist.",
    },
    {
      topic: "referral",
      q: "Funktioniert der Binance Empfehlungscode in der EU?",
      a: "Nicht mehr. Nach den Referral Program Additional Notes von Binance dürfen Nutzer, die in Ländern des EWR registriert sind, seit dem 1. Juli 2026 nicht mehr am Binance Referral Program teilnehmen. Dieselben Hinweise schließen außerdem Nutzer in Singapur, von Binance FZE (Dubai) und von Binance Israel, in Japan wohnhafte Geworbene, Nutzer mit Sitz in der Türkei und in Hongkong ansässige Geworbene aus, und für Nutzer im Vereinigten Königreich zahlt Binance keine Empfehlungsprovisionen.",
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
      a: "Mit einem Affiliate-Code wie NAKAMOTOS ist es der Affiliate-Boosted Welcome Bonus von Binance im Wert von bis zu 19.800 USD in Gutscheinen. Aufgaben im Wert von bis zu 100 USD erscheinen nach der Registrierung. Innerhalb von 2 Stunden nach der Identitätsprüfung fügt Binance sieben Stufen im Wert von bis zu 19.700 USD hinzu; jede verlangt eine Nettoeinzahlung und ein Handelsvolumen innerhalb von 7 bis 30 Tagen, von 100 USD und 3.000 USD in der ersten bis zu 20.000 USD und 50.000.000 USD in der letzten Stufe. Verifiziere dich innerhalb von 30 Tagen nach der Registrierung, sonst wird der zweite Teil nicht zugewiesen.",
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
      a: "SAFU (Secure Asset Fund for Users) ist ein Fonds, den Binance eingerichtet hat, um das Vermögen der Nutzer in Extremfällen zu schützen. Nach Angaben von Binance hielt er im Februar 2026 Krypto-Assets im Wert von rund 1 Mrd. US-Dollar und wird aufgestockt, sobald er unter 800 Mio. US-Dollar fällt.",
    },
    {
      topic: "safety",
      q: "Wie prüfe ich den Reservenachweis von Binance?",
      a: "Binance veröffentlicht seinen Reservenachweis auf der Seite zum Reservenachweis (Proof of Reserves) und lässt eingeloggte Nutzer prüfen, ob ihr eigenes Guthaben darin enthalten ist.",
    },
    {
      topic: "referral",
      q: "Ist NAKAMOTOS der beste Binance Empfehlungscode?",
      a: "Codes unterscheiden sich darin, welchen Anteil der Handelsgebühren der Inhaber weitergibt und ob sie ein Affiliate-Willkommensangebot mitbringen. NAKAMOTOS gibt dir bis zu 20 % deiner Handelsgebühren zurück, wie seine Registrierungsseite zeigt (“Up to 20% trade rebates”), und bringt den Willkommensbonus von bis zu 19.800 USD mit. Öffne die Registrierungsseite eines Codes und lies, was sie anzeigt, bevor du dich registrierst – und trau keiner Seite, die mehr verspricht, als die Registrierungsseite zeigt.",
    },
    {
      topic: "referral",
      q: "Wie viel meiner Gebühren gibt mir NAKAMOTOS zurück?",
      a: "Bis zu 20 %, wie die Registrierungsseite von Binance für den Code zeigt (“Up to 20% trade rebates”). Trau keiner Seite, die mehr verspricht, als die Registrierungsseite zeigt.",
    },
    {
      topic: "referral",
      q: "Ist NAKAMOTOS ein offizieller Binance Empfehlungscode?",
      a: "NAKAMOTOS ist ein echter Affiliate-Code von Binance: Die Registrierungsseite von Binance selbst nennt seinen Inhaber, “Son of Nakamoto (Code: NAKAMOTOS)”. Diese Website ist unabhängig und wird nicht von Binance betrieben. NAKAMOTOS ist unser Code, daher zahlt Binance uns eine Provision auf deine Handelsgebühren, für dich ohne Mehrkosten.",
    },
  ],
};
