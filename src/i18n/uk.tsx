import Link from "next/link";
import { site } from "@/config/site";
import type { Exchange } from "@/data/types";
import { spotFee, spotPair } from "@/lib/fees";
import type { Dictionary } from "./en";
import { readingOf, withReading } from "./name-readings";
import { slavicCount } from "./slavic-count";
import { DESC_MAX, TITLE_MAX, fit, variant, yearOf } from "@/lib/fit";

/**
 * Interface texts in Ukrainian. Same keys as `en.tsx`.
 *
 * Wording: «реферальний код» for referral code (main keyword, the name follows: «реферальний код Binance»),
 * «код запрошення» and «реферальне посилання» as second terms, «криптобіржа» / «біржа» for the exchange, «комісії»
 * for fees, «спот» / «ф'ючерси» for the markets, polite «ви» in lower case. Exchange names stay Latin and are never
 * declined; a bare name agrees with «біржа» (feminine). The Cyrillic spelling of a name follows it in brackets only in
 * the title, the H1 and the keywords (`withReading`). Numbers with a decimal comma and a space for thousands (0,02%,
 * 10 000 USDT, $34,1 млрд). Counts with a variable number go through `slavicCount`. Field and button names of the
 * exchanges stay in English, because only the English interface was checked.
 */

const benefit = (e: Exchange) => e.feeDiscount || e.bonusHeadline;
/** "A, B та C" – «та» never changes with the sound next to it. */
const list = (items: string[]) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} та ${items[items.length - 1]}`);
const shortLeverage = (e: Exchange) => e.maxLeverage.replace(/\s*\(.*\)/, "");
/** Lower-cases a first Cyrillic letter only ("До 150x" → "до 150x"); Latin names and numbers stay as they are. */
const lcCyr = (s: string) => (/^[А-ЯҐЄІЇ]/.test(s) ? s.charAt(0).toLocaleLowerCase("uk-UA") + s.slice(1) : s);
/** A step title as a sentence in a running answer. */
const asSentence = (s: string) => (/[.!?:]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);
/** A number in Ukrainian notation: 1234.5 → "1 234,5" (an ordinary space; a script makes it no-break). */
const ukNumber = (n: number, digits: number) => {
  const [int, dec] = n.toFixed(digits).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return dec ? `${grouped},${dec}` : grouped;
};
/** The all-Cyrillic spelling for search queries: «бінанс»; an all-capital one («ОКХ») stays as it is. */
const cyrQuery = (slug: string) => {
  const r = readingOf(slug, "uk");
  if (!r) return undefined;
  return r === r.toLocaleUpperCase("uk-UA") ? r : r.toLocaleLowerCase("uk-UA");
};
/** What the exchange itself calls the code: an English interface term in “…”, a Ukrainian one in «…». */
const ownName = (e: Exchange) => {
  const cn = e.referral.codeName.trim();
  return /^[\x20-\x7E]+$/.test(cn) ? `Сама ${e.name} називає його “${cn}”.` : `Сама ${e.name} називає його «${cn}».`;
};

const exchangeForms = ["біржа", "біржі", "бірж"] as const;

export const uk: Dictionary = {
  list,

  format: {
    billions: (n) => `$${ukNumber(n, n >= 10 ? 1 : 2)} млрд`,
    billionsExact: (n) => `$${ukNumber(n, 2)} млрд`,
    billionsFloor: (n) => `$${ukNumber(Math.floor(n), 0)}+ млрд`,
  },

  meta: {
    siteTitle: `${site.name} – перевірені реферальні коди криптобірж`,
    siteDescription:
      "Перевірені реферальні коди Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC – бонуси для нових користувачів і повернення комісій на споті та ф'ючерсах за одним посиланням для реєстрації. Комісії, факти та чесні переваги й недоліки.",
  },

  layout: {
    skip: "Перейти до вмісту",
    mainNav: "Головне меню",
    nav: { exchanges: "Біржі", benefits: "Переваги", compare: "Порівняння", howItWorks: "Як це працює", about: "Про нас" },
    getCodes: "Отримати коди",
    homeLabel: `${site.name} – головна сторінка ${site.domain}`,
    language: "Мова",
    footerAbout:
      "Перевірені реферальні коди Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC – вітальні бонуси та повернення комісій для споту й ф'ючерсів. Чіткі факти з офіційних джерел.",
    referralCodes: "Реферальні коди",
    referralCodeOf: (name) => `Реферальний код ${name}`,
    alternatives: "Альтернативи",
    alternativesOf: (name) => `Альтернативи ${name}`,
    guides: "Посібники",
    comparisons: "Порівняння бірж",
    howCodesWork: "Як працюють реферальні коди",
    faq: "Поширені запитання",
    about: "Про нас і методологію",
    legal: "Правові документи",
    imprint: "Юридична інформація",
    privacy: "Політика конфіденційності",
    disclosure: "Про партнерські посилання",
    cookieSettings: "Налаштування cookie",
    follow: "Стежте за нами",
    risk: (
      <>
        <strong>Попередження про ризики:</strong> торгівля криптодеривативами з кредитним плечем дуже ризикована й може призвести до втрати всього
        депозиту. Торгуйте лише тими коштами, втрату яких можете собі дозволити. Матеріали цього сайту – не фінансова, не інвестиційна й не податкова
        порада.
      </>
    ),
    affiliate: (
      <>
        <strong>Про партнерські посилання:</strong> частина посилань на сайті – реферальні. Якщо ви зареєструєтеся за ними, ми можемо отримати комісійну
        винагороду, а для вас це не означає жодних додаткових витрат. На факти, які ми публікуємо, це ніколи не впливає. Назви й логотипи бірж –
        торговельні марки їхніх власників; {site.name} не пов'язаний із біржами й не має їхнього схвалення.
      </>
    ),
  },

  consent: {
    label: "Згода на аналітику",
    text: (privacyHref) => (
      <>
        <strong>Аналітика – на ваш вибір.</strong> Ми хотіли б використовувати Google Analytics, щоб бачити, які сторінки читають. Сервіс встановлює cookie,
        надсилає дані про використання компанії Google і запускається лише з вашого дозволу. Рекламних cookie немає в жодному разі. Докладніше:{" "}
        <Link href={privacyHref}>Політика конфіденційності</Link>.
      </>
    ),
    decline: "Відхилити",
    allow: "Дозволити аналітику",
  },

  notFound: {
    title: "Такої сторінки не існує",
    text: "Можливо, реферальний код, який ви шукаєте, переїхав на іншу адресу. Спробуйте одну з цих бірж:",
    back: "На головну",
  },

  og: {
    footer: ["Перевірені посилання", "Комісії та факти", "Офіційні джерела"],
    homeAlt: "RefCo – перевірені реферальні коди криптобірж",
    homeKicker: (monthYear) => `Оновлено: ${monthYear}`,
    homeTitle: "Перевірені реферальні коди криптобірж.",
    exchangeAlt: "Реферальний код біржі, альтернативи та порівняння – RefCo",
    exchangeKicker: (monthYear) => `Перевірено: ${monthYear}`,
    exchangeTitle: (e) => `Реферальний код ${e.name}`,
    exchangeSubtitle: (e) => `${benefit(e)} · Спот і ф'ючерси за одним посиланням`,
    versusBadge: "Пряме порівняння",
    versusSubtitle: (feesA, feesB, leverageA, leverageB) =>
      `Комісії на ф'ючерсах ${feesA} vs ${feesB} · Плече ${leverageA}x vs ${leverageB}x · KYC, країни, бонус`,
  },

  blocks: {
    signUpOn: (name) => `Зареєструватися на ${name}`,
    signUp: "Зареєструватися",
    notInEu: "Недоступна в ЄС",
    details: "Докладніше",
    breadcrumb: "Навігаційний ланцюжок",
    copy: "Копіювати",
    copied: "Скопійовано ✓",
    spotMakerTaker: "Спот: мейкер / тейкер",
    futuresMakerTaker: "Ф'ючерси: мейкер / тейкер",
    maxLeverage: "Макс. кредитне плече",
    since: "Рік заснування",
    tableCaption: "Порівняння криптобірж за пропозиціями для нових користувачів, комісіями на споті та ф'ючерсах, кредитним плечем і ринковими даними",
    exchange: "Біржа",
    newUserOffer: "Пропозиція для нових користувачів",
    futuresFees: "Комісії на ф'ючерсах (мейкер / тейкер)",
    spotFees: "Комісії на споті",
    openInterest: "Відкритий інтерес",
    markets: "Ринки",
    action: "Дія",
  },

  /* ------------------------------------ Home page ------------------------------------ */
  home: {
    title: (monthYear) =>
      fit(TITLE_MAX, `Реферальні коди криптобірж і бонуси (${monthYear})`, `Реферальні коди криптобірж (${monthYear})`),
    description: (monthYear) =>
      fit(
        DESC_MAX,
        `Перевірені реферальні коди Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC: бонуси й повернення комісій за одним посиланням. Оновлено: ${monthYear}.`,
        `Перевірені реферальні коди Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC: бонуси й повернення комісій за одним посиланням.`,
      ),
    listName: "Реферальні коди криптобірж для споту та ф'ючерсів",
    updated: (monthYear) => `Оновлено: ${monthYear}`,
    h1: (
      <>
        Реферальні коди криптобірж, <span className="hl">перевірені</span> та пояснені.
      </>
    ),
    lead: (
      <>
        Отримуйте вітальні бонуси та повернення комісій на Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC – з одним реферальним кодом (кодом
        запрошення) і для споту, <em>і</em> для ф'ючерсів. А ще тут факти, потрібні для вибору: комісії, кредитне плече, ліцензії та чесні переваги й недоліки.
      </>
    ),
    browse: "Переглянути реферальні коди",
    seeBenefits: "Переглянути переваги",
    trust: (date) => [`Перевірено ${date}`, "Лише офіційні посилання", "Аналітика – лише з вашої згоди"],
    featured: "Біржі в добірці",
    ticketName: (name) => `Реферальний код ${name}`,
    ticketTag: "СПОТ + Ф'ЮЧЕРСИ",
    stats: ["Біржі споту та ф'ючерсів", "Сукупний відкритий інтерес", "Охоплені ринки деривативів", "Найнижча комісія мейкера (MEXC)"],
    marketData: (date) => `Ринкові дані: рейтинг деривативних бірж CoinMarketCap (знімок від ${date}).`,

    benefitsEyebrow: "Ваші переваги",
    benefitsTitle: `Навіщо реєструватися з реферальним кодом ${site.name}?`,
    benefitsLead: "Та сама біржа, ті самі комісії – але з бонусами для нових користувачів, які пропадуть, якщо реєструватися напряму.",
    benefits: [
      {
        title: "Вітальні бонуси",
        text: "Отримайте пропозицію біржі для нових користувачів: ваучери на повернення торгових комісій, бонуси для ф'ючерсів і винагороди за завдання на суму до кількох тисяч USDT.",
      },
      {
        title: "Нижчі торгові комісії",
        text: "Там, де біржа це дозволяє, частина реферальної комісійної винагороди дістається вам як повернення комісій з кожної угоди.",
      },
      {
        title: "Спот і ф'ючерси за одним посиланням",
        text: "Реферальна прив'язка діє для всього акаунта – вона охоплює спот, ф'ючерси, маржу та опціони. Другий код не потрібен.",
      },
      { title: "Без додаткових витрат", text: "Реферальний код ніколи не підвищує ваших комісій. Ви лише виграєте – реферальну програму оплачує біржа." },
      { title: "Офіційні сторінки реєстрації", text: "Кожне посилання відкриває сайт самої біржі. Жодних посередників і жодних даних, які передавалися б нам." },
      {
        title: "Найкраще – під час реєстрації",
        text: "Одні біржі дозволяють додати код протягом 30 днів, інші – ніколи. Скористайтеся посиланням до того, як створите акаунт, і ви нічого не втратите на жодній біржі.",
      },
    ],
    offersCaption: "Пропозиції для нових користувачів на кожній біржі",
    offersHead: ["Біржа", "Пропозиція для нових користувачів за реферальним кодом", "Одне посилання охоплює"],
    claim: "Отримати",
    offersNote: (date) =>
      `Пропозиції перевірено ${date}: вітальні винагороди прив'язані до завдань, вимагають верифікації особи й відрізняються залежно від регіону – чинні умови показує сторінка реєстрації кожної біржі.`,

    exchangesEyebrow: "Реферальні коди",
    exchangesTitle: "Оберіть свою біржу",
    exchangesLead:
      "Кожна сторінка пояснює реферальну програму, комісії та те, кому біржа підходить найкраще, – щоб ви зареєструвалися один раз і на правильній платформі.",
    sideBySide: "Пліч-о-пліч",
    notSure: "Не знаєте, яку обрати?",
    notSureText: (count) => `${slavicCount(count, exchangeForms)} в одній таблиці: порівняйте комісії, кредитне плече та відкритий інтерес.`,
    compareExchanges: "Порівняти біржі",

    compareTitle: "Порівняння криптобірж: спот і ф'ючерси",
    compareLead: "Пропозиції для нових користувачів, стандартні комісії (без VIP) на споті й ф'ючерсах, кредитне плече та розмір ринку – усе в одній таблиці.",
    compareNote: (reviewed, market) =>
      `Комісії: стандартний рівень за даними самих бірж (перевірено ${reviewed}). Відкритий інтерес і ринки: CoinMarketCap (станом на ${market}). Комісії змінюються – перед торгівлею звірте їх на біржі.`,
    versusStrip: {
      title: "Порівняйте дві біржі напряму",
      text: (pairs, hubHref) => (
        <>
          {slavicCount(pairs, ["пряме порівняння", "прямі порівняння", "прямих порівнянь"])}: у кожному комісії, кредитне плече, продукти, країни, KYC та
          реферальні пропозиції стоять поруч – <Link href={hubHref}>усі порівняння бірж</Link>.
        </>
      ),
    },
    alternativesStrip: {
      title: "Шукаєте альтернативу своїй біржі?",
      text: (others) =>
        `Кожне порівняння зіставляє одну біржу з рештою (${slavicCount(others, exchangeForms)}) за комісіями, кредитним плечем, продуктами, верифікацією особи та країнами, з яких вона приймає користувачів.`,
    },

    picksEyebrow: "Коротка відповідь",
    picksTitle: "Яка біржа підходить саме вам?",
    picks: [
      { label: "Найбільший ринок деривативів", slug: "binance", why: "1-ше місце за відкритим інтересом у рейтингу деривативних бірж CoinMarketCap." },
      {
        label: "Низькі ф'ючерсні комісії та опціони",
        slug: "okx",
        why: "0,02% / 0,05% на ф'ючерсах, 0,03% на опціонах і щомісячне підтвердження резервів (Proof of Reserves).",
      },
      { label: "Безстрокові та інверсні контракти, опціони", slug: "bybit", why: "Усі три види контрактів і спот – в єдиному торговому акаунті." },
      { label: "Копітрейдинг", slug: "bitget", why: "Автоматично повторюйте угоди досвідчених ф'ючерсних трейдерів – недоступно для мешканців ЄС." },
      { label: "Широкий вибір альткоїнів", slug: "gate", why: "5 500+ активів у лістингу, за даними самої Gate, і ф'ючерси на альткоїни." },
      { label: "Торгові боти", slug: "kucoin", why: "Безкоштовні торгові боти для споту та ф'ючерсів – в ЄС користуватися не можна." },
      { label: "Найнижчі стандартні комісії", slug: "mexc", why: "0% мейкер на споті та більшості ф'ючерсних контрактів – найнижчі ставки із семи бірж." },
    ],

    howEyebrow: "Як це працює",
    howTitle: "Як скористатися реферальним кодом: три кроки",
    steps: [
      {
        title: "Оберіть біржу",
        text: "Порівняйте комісії, кредитне плече та функції вище й відкрийте сторінку біржі, яка відповідає вашому стилю торгівлі.",
      },
      {
        title: "Зареєструйтеся за нашим посиланням",
        text: "Реферальна прив'язка додається автоматично. Зареєструйтеся через електронну пошту або номер телефону – раніше, ніж створите акаунт деінде.",
      },
      {
        title: "Пройдіть верифікацію та отримайте винагороди",
        text: "Пройдіть верифікацію особи (KYC), захистіть акаунт двофакторною автентифікацією (2FA) і перевірте вітальні винагороди в особистому кабінеті.",
      },
    ],

    trustEyebrow: `Чому ${site.name}`,
    trustTitle: "Створено для довіри, а не для кліків",
    trustCards: [
      { title: "Перевірені пропозиції", text: "Ми перевіряємо пропозицію для нових користувачів на кожній біржі й публікуємо лише те, що справді можна отримати." },
      { title: "Факти з датою", text: "На сторінці кожної біржі та в кожному порівнянні вказано дату останньої перевірки комісій, кредитного плеча та ліцензій." },
      { title: "Насамперед приватність", text: "Жодних рекламних пікселів і рекламних cookie. Аналітика працює, лише якщо ви її дозволите." },
      { title: "Швидко й зрозуміло", text: "Легкі сторінки, що миттєво відкриваються на будь-якому телефоні: спершу відповідь, потім подробиці." },
      { title: "Чесні переваги й недоліки", text: "Ми пишемо про слабкі сторони, інциденти та регіональні обмеження – а не лише рекламу." },
      { title: "Насамперед ризики", text: "Кредитне плече може швидко знищити депозит. Ми чітко пишемо про це на кожній сторінці." },
    ],

    faqEyebrow: "Поширені запитання",
    faqTitle: "Реферальні коди: поширені запитання",
    faqs: (reviewed, marketDate) => [
      {
        q: "Що таке реферальний код криптобіржі?",
        a: "Реферальний код (його ще називають кодом запрошення або реферальним ID) – це короткий ідентифікатор, який пов'язує новий акаунт на біржі з людиною або сайтом, що цю біржу порекомендували. Біржі використовують його, щоб винагородити обидві сторони: нові користувачі зазвичай отримують вітальні винагороди або знижку на торгові комісії, а реферер – частку комісій.",
      },
      {
        q: "Які переваги дає реферальний код?",
        a: "Нові користувачі, які реєструються за реферальним кодом, отримують доступ до вітальної пропозиції біржі – наприклад, до 250 USDT реферальних винагород на Bybit або до 10 000 USDT винагород для нових користувачів на MEXC, – а якщо реферер ділиться комісійною винагородою, то ще й повертають собі частину торгових комісій, як на Gate протягом одного року. Додатково це нічого не коштує.",
      },
      {
        q: "Чи діє один реферальний код і для споту, і для ф'ючерсів?",
        a: "Так. На Binance, OKX, Bybit, Bitget, Gate, KuCoin та MEXC реферальна прив'язка стосується акаунта, а не окремого продукту. Одна реєстрація охоплює спотову торгівлю та ф'ючерси, а також маржу, опціони або копітрейдинг – там, де біржа їх пропонує.",
      },
      {
        q: "Чи доведеться платити більше, якщо зареєструватися з реферальним кодом?",
        a: "Ні. Реєстрація за реферальним посиланням ніколи не підвищує ваших комісій. Залежно від біржі та регіону ви навіть можете отримати знижку на комісії або вітальний бонус, яких без реферального коду не було б.",
      },
      {
        q: "Чи можна додати реферальний код після створення акаунта?",
        a: "Залежить від біржі. Binance дозволяє прив'язати код протягом 30 днів після реєстрації, якщо ви ще не вносили депозит і не торгували, а MEXC дає змогу самостійно прив'язати реферера протягом 30 днів після реєстрації. KuCoin пропонує в довідковому центрі запит “Link Referrer”. Bybit, OKX та Bitget приймають код лише під час реєстрації, а Gate не описує жодного способу додати його пізніше. Найнадійніше – скористатися посиланням ще до створення акаунта.",
      },
      {
        q: "Яка криптобіржа має найнижчі комісії на ф'ючерсах?",
        a: `Під час нашої останньої перевірки (${reviewed}) найнижчі стандартні комісії на ф'ючерсах мала MEXC: 0% мейкер і 0,02% тейкер на ETHUSDT; на BTCUSDT її ставка залежить від регіону. Binance, OKX та Gate на стандартному рівні беруть 0,02% мейкер / 0,05% тейкер, Bybit – 0,02% / 0,055%, а Bitget і KuCoin – 0,02% / 0,06%.`,
      },
      {
        q: "Яка біржа найкраща для торгівлі криптодеривативами?",
        a: "Залежить від того, чим ви торгуєте. Binance має найбільший ринок деривативів за відкритим інтересом, OKX поєднує низькі ф'ючерсні комісії з опціонами, Bybit має безстрокові та інверсні контракти й опціони в єдиному акаунті, Bitget побудована навколо копітрейдингу, Gate пропонує ф'ючерси на багато альткоїнів, KuCoin має безкоштовних торгових ботів, а MEXC – найнижчі стандартні комісії із семи бірж.",
      },
      {
        q: "Чи доступні ці біржі в США?",
        a: "Здебільшого ні. Binance, Bybit, Bitget, Gate, KuCoin та MEXC відносять США до країн з обмеженнями або до заборонених країн, а OKX обмежує окремі юрисдикції США. Доступність відрізняється також у Великій Британії та Канаді. Мешканців ЄС Bitget не приймає, а операції з KuCoin право ЄС забороняє з 18 грудня 2026 року. На сторінці кожної біржі є список країн з обмеженнями з її власних умов.",
      },
      {
        q: "Як часто оновлюється ця інформація?",
        a: `Фіксованого графіка немає. Кожна сторінка показує дату власної перевірки: факти про біржі ми востаннє звіряли ${reviewed}, якщо сторінка не вказує для біржі чи її комісій пізнішої дати, а ринкові дані – це рейтинг деривативних бірж CoinMarketCap (знімок від ${marketDate}).`,
      },
    ],
    countryFaq: null,

    ctaTitle: "Отримайте вітальний бонус",
    ctaText: "Оберіть біржу, зареєструйтеся за перевіреним реферальним кодом і торгуйте на споті та ф'ючерсах з одного акаунта.",
    ctaButton: "Переглянути всі реферальні коди",
  },

  /* ------------------------------- Exchange (referral-code) page ------------------------------- */
  exchange: {
    // Four wordings, chosen per exchange, so the seven pages do not all start with «Реферальний код».
    // The Cyrillic spelling in brackets stays where it fits and is dropped first.
    title: (e, shortMonthYear) => {
      const r = withReading(e, "uk"), n = e.name, c = e.referralCode, b = lcCyr(benefit(e)), y = yearOf(shortMonthYear);
      // An offer in the title (e.g. Binance's affiliate welcome bonus) comes first when it fits.
      const o = e.titleOffer ? [`Реферальний код ${r} ${c}: ${e.titleOffer} (${shortMonthYear})`, `Реферальний код ${n} ${c}: ${e.titleOffer} (${shortMonthYear})`, `Реферальний код ${n} ${c}: ${e.titleOffer} (${y})`, `Реферальний код ${n} ${c}: ${e.titleOffer}`] : [];
      return [
        () => fit(TITLE_MAX, ...o, `Реферальний код ${r} ${c}: ${b}`, `Реферальний код ${r} ${c} (${shortMonthYear})`, `Реферальний код ${n} ${c} (${shortMonthYear})`, `Реферальний код ${n} ${c}`),
        () => fit(TITLE_MAX, ...o, `${c} – реферальний код ${r}: ${b}`, `${c} – реферальний код ${r} і бонус (${shortMonthYear})`, `${c} – реферальний код ${n} і бонус (${shortMonthYear})`, `${c} – реферальний код ${n}`),
        () => fit(TITLE_MAX, ...o, `${benefit(e)}: реферальний код ${r} ${c}`, `Бонус за реєстрацію ${y}: реферальний код ${r} ${c}`, `Бонус за реєстрацію ${y}: реферальний код ${n} ${c}`, `Реферальний код ${n} ${c} (${y})`),
        () => fit(TITLE_MAX, ...o, `Як ввести реферальний код ${r} ${c} (${y})`, `Як ввести реферальний код ${n} ${c} (${y})`, `Як ввести реферальний код ${n} ${c}`, `Реферальний код ${n} ${c}`),
      ][variant(4, e.slug)]();
    },
    description: (e, monthYear) =>
      fit(
        DESC_MAX,
        `Реферальний код ${e.name}: ${e.referralCode}. ${asSentence(benefit(e))} Де ввести код, реєстрація, KYC і комісії – перевірено: ${monthYear}.`,
        `Реферальний код ${e.name}: ${e.referralCode}. ${asSentence(benefit(e))} Де ввести код, реєстрація, KYC і комісії.`,
        `Реферальний код ${e.name}: ${e.referralCode} – де ввести код, кроки реєстрації, KYC і комісії (перевірено: ${monthYear}).`,
      ),
    keywords: (e) => {
      const same = (k: string) => k.toLocaleLowerCase("uk-UA").replace(/[\s-]/g, "");
      const cn = e.referral.codeName.trim();
      // The exchange's own English term ("Referral ID") follows the name as people type it in English; a Ukrainian one leads.
      const own = /^[\x20-\x7E]+$/.test(cn) ? `${e.name} ${cn.toLowerCase().replace(/\bid\b/, "ID")}` : `${cn} ${e.name}`;
      const cyr = cyrQuery(e.slug);
      return [
        `реферальний код ${e.name}`,
        `реферальний код ${e.name} ${e.referralCode}`,
        `реферальний код ${withReading(e, "uk")}`,
        ...(cyr ? [`реферальний код ${cyr}`] : []),
        `${e.name} referral code`,
        own,
        `код запрошення ${e.name}`,
        ...(cyr ? [`код запрошення ${cyr}`] : []),
        `реферальне посилання ${e.name}`,
        `реферальний ID ${e.name}`,
        `промокод ${e.name}`,
        `бонус за реєстрацію на ${e.name}`,
        `як зареєструватися на ${e.name}`,
        `верифікація на ${e.name}`,
        `комісії на ф'ючерсах ${e.name}`,
      ].filter((k, i, all) => all.findIndex((x) => same(x) === same(k)) === i);
    },
    toc: {
      "code-facts": "Код коротко",
      benefits: "Ваші переваги",
      "use-code": "Як використати код",
      "how-to": "Як зареєструватися",
      verification: "Верифікація (KYC)",
      "key-facts": "Основні факти",
      fees: "Комісії",
      about: "Про біржу",
      "pros-cons": "Переваги й недоліки",
      "best-for": "Кому підходить",
      safety: "Безпека та доступність",
      faq: "Поширені запитання",
      sources: "Джерела",
      alternatives: "Альтернативи та порівняння",
    },
    onThisPage: "На цій сторінці",
    crumbHome: "Головна",
    crumbCodes: "Реферальні коди",
    crumbPage: (e) => `Реферальний код ${e.name}`,

    /* JSON-LD */
    offerName: (e) => `Реферальний код ${e.name} ${e.referralCode}`,
    offerDescription: (e) => `${benefit(e)}. Один реферальний код діє для таких продуктів: ${list(e.referralCovers)}.`,
    offerCategory: "Реєстрація на криптобіржі",
    howToName: (e) => `Як зареєструватися на ${e.name} з реферальним кодом ${e.referralCode}`,
    howToDescription: (e) =>
      `Кроки реєстрації на ${e.name} так, як їх описує сама біржа, – зокрема місце, де вводять реферальний код ${e.referralCode}.`,

    /* Hero */
    updated: (checked, updated) =>
      checked === updated ? `Перевірено та оновлено ${updated}` : `Факти перевірено ${checked} · сторінку оновлено ${updated}`,
    h1: (e) => `Реферальний код ${withReading(e, "uk")}: ${e.referralCode}`,
    lead: (e) => (
      <>
        <strong>{benefit(e)}</strong> – і один реферальний код для всіх продуктів: {list(e.referralCovers)}. Нижче – що ви отримаєте, скільки коштує
        торгівля та чи підходить вам {e.name}.
      </>
    ),
    quickAnswer: "Коротка відповідь",
    highlights: "Головне",
    chips: (e) => [
      `Спот ${spotPair(e)}`,
      `Ф'ючерси ${e.futuresFees.maker} / ${e.futuresFees.taker}`,
      `Кредитне плече ${lcCyr(shortLeverage(e))}`,
      slavicCount(e.market.markets, ["ринок деривативів", "ринки деривативів", "ринків деривативів"]),
      `На ринку з ${e.founded} року`,
    ],

    /* Sign-up box */
    yourSignup: (e) => `Реєстрація на ${e.name}`,
    appliedByLink: "Посилання автоматично додає реферальний код.",
    goesToOfficial: (domain) => `Веде прямо на офіційний сайт ${domain}.`,
    codeLabel: "Реферальний код",
    noCodeToType: "Код вводити не потрібно – його додає посилання",
    officialSite: (domain) => `Офіційний сайт: ${domain}`,
    yourBenefits: "Ваші переваги",
    freeNeverRaises: "Безкоштовно – реферальний код ніколи не підвищує комісій",
    qrLabel: (e) => `QR-код: реєстрація в застосунку ${e.name} з реферальним кодом ${e.referralCode}`,
    preferApp: "Зручніше в застосунку?",
    scan: (e) => (
      <>
        Відскануйте QR-код камерою телефону, щоб відкрити застосунок {e.name}
        {e.referralCode ? (
          <>
            {" "}
            – з реферальним кодом <strong>{e.referralCode}</strong>
          </>
        ) : null}
        . Працює на iOS та Android.
      </>
    ),
    riskLine: (e, links) => (
      <>
        Торгівля з кредитним плечем дуже ризикована. Біржа доступна не в усіх країнах – див. <a href="#safety">доступність</a> або{" "}
        <Link href={links.alternatives}>альтернативи {e.name}</Link>.
      </>
    ),

    /* Code at a glance */
    codeFactsTitle: (e) => `Реферальний код ${e.name} ${e.referralCode}: коротко`,
    codeFactsIntro: (e, monthYear, date) => (
      <>
        Реферальний код (код запрошення) {e.name} станом на {monthYear} – <strong>{e.referralCode}</strong>. У таблиці зведено, що дає код, куди його вводити та
        чого {e.name} вимагає від нового акаунта. Кожен рядок ми {date} звірили з власними сторінками {e.name}.
      </>
    ),
    codeFactsCaption: (e) => `Реферальний код ${e.name} ${e.referralCode}: основні факти`,
    codeFacts: (e, date) => [
      [`Реферальний код ${e.name}`, <strong key="code">{e.referralCode}</strong>],
      [`Як його називає ${e.name}`, e.referral.codeName],
      ["Перевага для нових користувачів", benefit(e)],
      ["Куди вводити", e.referral.whereShort],
      ["Чи можна додати після реєстрації?", e.referral.afterSignupShort],
      ["Де діє код", e.referralCovers.join(", ")],
      ["Верифікація особи (KYC)", e.signup.kycShort],
      ["Вартість", "Безкоштовно – комісії від цього не зростають"],
      ["Остання перевірка", date],
    ],

    /* Benefits */
    benefitsTitle: (e) => `Ваші переваги з реферальним кодом ${e.name}`,
    benefitsIntro: (e) => (
      <>
        Реєстрація з реферальним кодом {e.name} <strong>{e.referralCode}</strong> не коштує вам нічого додатково. Ось що {e.name} зараз пропонує новим
        акаунтам. Той самий код діє для таких продуктів: <strong>{list(e.referralCovers)}</strong> – окремий код для споту й ф'ючерсів не потрібен.
      </>
    ),
    offerChecked: (date) => `Пропозиція для нових користувачів · перевірено ${date}`,
    appliedWhenRegistering: "діє, якщо ви реєструєтеся за цим реферальним кодом",
    noExtraCost: "Без додаткових витрат – через реферальний код торгові комісії ніколи не стають вищими",
    oneReferralCovers: "Один реферальний код охоплює:",
    claimOffer: (e) => `Отримати вітальну пропозицію ${e.name}`,
    tasksTitle: (e) => `Вітальна пропозиція ${e.name}: завдання та винагороди`,
    tasksCaption: (e) => `Завдання для нових користувачів на ${e.name} та винагорода за кожне з них`,
    task: "Завдання",
    reward: "Винагорода",
    tasksNote: (e, date) =>
      `Завдання наведено за даними ${e.name} станом на ${date}; пропозиції в різних країнах відрізняються й часто змінюються, тож діють умови, які після реєстрації показано у вашому акаунті.`,

    /* How to use the code */
    useCodeTitle: (e) => `Як використати реферальний код ${e.name} ${e.referralCode}`,
    whereToEnter: (e) => `Де ввести реферальний код ${e.name}`,
    forgotCode: "Забули код? Як додати його після реєстрації",
    asInvited: "Що ви отримуєте як запрошений користувач",
    interfaceNote: (e) => (
      <>
        Назви полів і кнопок у лапках “…” наведено з англійського інтерфейсу {e.name}, який ми перевіряли; в українському інтерфейсі вони можуть звучати
        інакше.
      </>
    ),

    /* Registration */
    howToTitle: (e) => `Як зареєструватися на ${e.name}: покрокова інструкція`,
    howToIntro: (e) => (
      <>
        Способи реєстрації на {e.name}: {list(e.signup.methods)}. Нижче – кроки так, як їх описує {e.name}, з позначкою, де саме потрібен реферальний код{" "}
        <strong>{e.referralCode}</strong>.
      </>
    ),
    startRegistration: (e) => `Почати реєстрацію на ${e.name}`,

    /* Verification */
    kycTitle: (e) => `Верифікація особи на ${e.name} (KYC)`,
    verification: "Верифікація",
    minAge: "Мінімальний вік",
    documents: "Прийнятні документи",

    /* Key facts */
    factsTitle: (e) => `${e.name}: основні факти`,
    founded: "Рік заснування",
    headquarters: "Штаб-квартира",
    futuresFees: "Комісії на ф'ючерсах (мейкер / тейкер)",
    spotFees: "Комісії на споті (мейкер / тейкер)",
    maxLeverage: "Максимальне кредитне плече",
    assets: "Активи",
    openInterest: "Відкритий інтерес",
    volume24h: "Обсяг деривативів за 24 години",
    users: "Користувачі",
    regulation: "Регулювання",
    factsNote: (date) =>
      `Відкритий інтерес, обсяг і кількість ринків: рейтинг деривативних бірж CoinMarketCap (${date}). Комісії: стандартний рівень на дату перевірки.`,

    /* Fees */
    feesTitle: (e) => `Комісії ${e.name}: як вони працюють`,
    feesIntro: (e) =>
      `${e.name} використовує модель мейкер / тейкер: ордери, які додають ліквідність у книгу ордерів (лімітні), сплачують комісію мейкера, а ордери, які забирають ліквідність (ринкові), – комісію тейкера. Ставки знижуються, коли зростає ваш 30-денний обсяг торгівлі або сума активів на балансі.`,
    market: "Ринок",
    maker: "Мейкер",
    taker: "Тейкер",
    futuresRow: "Ф'ючерси / безстрокові контракти",
    spotRow: "Спот",
    /** Row labels of the fee table when the spot rate depends on the account type. */
    spotRowFor: { spot_and_derivatives: "Спот – акаунт із підключеними деривативами", spot_only: "Спот – акаунт лише для споту" },
    feesNote: (e, date) => `Перевірено ${date}: стандартні ставки (без VIP) за даними ${e.name}.`,
    funding: "Ставку фінансування за безстроковими контрактами трейдери сплачують одне одному, а не біржі.",
    liveSchedule: (e) => `Актуальна таблиця комісій ${e.name}`,
    feesCompare: (e, others, links) => (
      <>
        Як ці ставки виглядають на тлі інших бірж? Наше <Link href={`${links.alternatives}#fees`}>порівняння альтернатив {e.name}</Link> показує комісії{" "}
        {e.name} поруч із комісіями таких бірж: {list(others)}.
      </>
    ),

    /* About, pros and cons, best for */
    aboutTitle: (e) => `Про біржу ${e.name}`,
    products: "Продукти",
    prosConsTitle: (e) => `Переваги та недоліки ${e.name}`,
    pros: "Переваги",
    cons: "Недоліки",
    bestForTitle: (e) => `Кому підходить ${e.name}?`,
    openAccount: (e) => `Відкрити акаунт на ${e.name}`,
    notAMatch: (e, count, links, pairs) => (
      <>
        Не підходить? Ось{" "}
        <Link href={links.alternatives}>
          {slavicCount(count, ["найкраща альтернатива", "найкращі альтернативи", "найкращих альтернатив"])} {e.name}
        </Link>{" "}
        і в чому сильна кожна з них. Або порівняйте {e.name} з іншою біржею напряму: <Link href={pairs[0].href}>{pairs[0].label}</Link> та{" "}
        <Link href={pairs[1].href}>{pairs[1].label}</Link>.
      </>
    ),

    /* Safety */
    safetyTitle: (e) => `Чи безпечна біржа ${e.name}?`,
    availability: "Доступність:",
    closedWhereYouLive: (e, links) => (
      <>
        {e.name} недоступна там, де ви живете? <Link href={`${links.alternatives}#countries`}>Таблиця країн на нашій сторінці альтернатив {e.name}</Link>{" "}
        показує, які з інших бірж приймають користувачів з вашої країни.
      </>
    ),

    /* FAQ */
    faqTitle: (e) => `Реферальний код ${e.name} та реєстрація: поширені запитання`,
    faqIntro: (e, count) =>
      `${slavicCount(count, ["запитання", "запитання", "запитань"])} про реферальний код ${e.name} ${e.referralCode}, створення й верифікацію акаунта, вітальну пропозицію та комісії.`,

    /* The English language names of the data are left out; the link shows the language as its readers write it. */
    guideLink: (label, _name, language) => (
      <>
        {label} – {language}
      </>
    ),

    /* Sources */
    sourcesTitle: "Джерела: звідки ці факти",
    sourcesIntro: (e, date) =>
      `Усе, що на цій сторінці сказано про реферальний код, реєстрацію, верифікацію, вітальну пропозицію та комісії, ми ${date} прочитали на сайті та в довідковому центрі самої ${e.name}. Біржі змінюють пропозиції й комісії без попередження та показують різні умови в різних країнах, тож остаточне слово – за сторінками нижче.`,

    /* Alternatives */
    alternativesTitle: (e) => `Альтернативи ${e.name}`,
    alternativesIntro: (e, count, links) => (
      <>
        Не впевнені, що {e.name} вам підходить? Ось найближчі альтернативи – кожна з власною реєстрацією за реферальним кодом.{" "}
        <Link href={links.alternatives}>Повне порівняння альтернатив {e.name}</Link> зіставляє з {e.name} кожну з них за комісіями, кредитним плечем,
        продуктами, верифікацією та доступністю в різних країнах – усього {slavicCount(count, ["альтернатива", "альтернативи", "альтернатив"])}.
      </>
    ),
    headToHeadTitle: (e) => `${e.name}: прямі порівняння`,
    headToHeadIntro: (e) =>
      `Обираєте між біржею ${e.name} та іншою? Для кожної пари є окреме порівняння комісій, кредитного плеча, продуктів, країн і реферальних пропозицій:`,
    compareAll: (e, count) => `Порівняти всі ${slavicCount(count, ["альтернативу", "альтернативи", "альтернатив"])} ${e.name}`,
    allComparisons: "Усі порівняння бірж →",

    /* Risk notice and closing call to action */
    riskNotice: (disclosureHref) => (
      <>
        <strong>Попередження про ризики:</strong> криптодеривативи – складні інструменти. Кредитне плече збільшує і прибутки, і збитки, тож ви можете
        втратити всю маржу за лічені хвилини. Ця сторінка має лише інформаційний характер і не містить фінансових порад. Якщо ви зареєструєтеся за нашими
        посиланнями, ми можемо отримати комісійну винагороду – докладніше: <Link href={disclosureHref}>Про партнерські посилання</Link>.
      </>
    ),
    joinTitle: (e) => `Реєстрація на ${e.name} за 3 хвилини`,
    joinText: (e) => `${benefit(e)}. Один реферальний код для споту та ф'ючерсів.`,
  },

  /* ---------------------------- Questions every exchange page answers ---------------------------- */
  faq: {
    topics: {
      referral: (name) => `Реферальний код ${name}`,
      signup: (name) => `Реєстрація та верифікація на ${name}`,
      bonus: (name) => `Вітальний бонус ${name} та винагороди`,
      fees: (name) => `Комісії та торгівля на ${name}`,
      safety: () => "Безпека та доступність",
    },
    common: (e) => {
      const r = e.referral;
      const s = e.signup;
      return [
        {
          topic: "referral",
          q: `Який реферальний код ${e.name}?`,
          a: `Реферальний код ${e.name} – ${e.referralCode}. ${r.apply} ${ownName(e)}`,
        },
        { topic: "referral", q: `Де ввести реферальний код ${e.name}?`, a: r.whereToEnter },
        { topic: "referral", q: `Чи можна додати реферальний код ${e.name} після реєстрації?`, a: r.afterSignup },
        { topic: "referral", q: `Що дає реферальний код ${e.name} ${e.referralCode}?`, a: r.inviteeReward },
        {
          topic: "referral",
          q: `Чи діє реферальний код ${e.name} і для споту, і для ф'ючерсів?`,
          a: `Так. Реферальна прив'язка стосується всього вашого акаунта на ${e.name}, а не одного продукту, тож одна реєстрація з кодом ${e.referralCode} охоплює всі продукти: ${list(e.referralCovers)}.`,
        },
        {
          topic: "referral",
          q: `Чи потрібно платити за реферальний код ${e.name}?`,
          a: `Ні. Код ${e.referralCode} вводять безкоштовно, і ваші торгові комісії від нього не зростають. ${e.name} фінансує реферальну програму з власних доходів від комісій.`,
        },
        {
          topic: "signup",
          q: `Як зареєструватися на ${e.name}?`,
          a: `${s.steps.map((st, i) => `${i + 1}. ${asSentence(st.title)}`).join(" ")} Способи реєстрації: ${list(s.methods)}.`,
        },
        { topic: "signup", q: `Чи потрібна верифікація особи (KYC) на ${e.name}?`, a: s.kyc },
        { topic: "signup", q: `Які документи ${e.name} приймає для верифікації?`, a: s.documents },
        { topic: "signup", q: `З якого віку можна відкрити акаунт на ${e.name}?`, a: s.minAge },
        {
          topic: "fees",
          q: `Які торгові комісії на ${e.name}?`,
          a: `На стандартному рівні ${e.name} бере ${spotFee(e).maker} мейкер / ${spotFee(e).taker} тейкер на споті та ${e.futuresFees.maker} мейкер / ${e.futuresFees.taker} тейкер на безстрокових ф'ючерсах.${e.tokenDiscount ? ` ${e.tokenDiscount}` : ""} ${e.feeNote}`,
        },
        { topic: "safety", q: `У яких країнах ${e.name} недоступна?`, a: e.restricted },
      ];
    },
  },
};
