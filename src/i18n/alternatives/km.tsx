import Link from "next/link";
import type { AlternativesTexts } from "./en";
import { readingOf, withReading } from "../name-readings";
import { DESC_MAX, TITLE_MAX, fit, variant } from "@/lib/fit";

/**
 * Texts of the "[Exchange] alternatives" pages in Khmer. Same keys as `./en.tsx`.
 * Wording: "ជម្រើសជំនួស Binance" (head noun first, the name after it), "វេទិកាជួញដូរ" / "វេទិកា", "កម្រៃជួញដូរ",
 * "កូដណែនាំ"; the reader is "អ្នក" (mostly dropped), the site is "យើង". Sentences end with "។", clauses are separated
 * by one space, "," only in lists. Title, H1 and keywords add the Khmer spelling of the name (`withReading` /
 * `readingOf`). Country names come unchanged from `../compare/km.ts` ("នៅ" + name without a space).
 * Generated dates: `prettyDate` gives "16 វិច្ឆិកា 2026" (written after "ថ្ងៃទី "), the month "វិច្ឆិកា 2026" (after "ខែ").
 */

/** "Binance (បាយណាន់)" for the texts that receive only the Latin name (H1). */
const read = (name: string) => withReading({ slug: name.toLowerCase(), name }, "km");

/** Second spellings people also type: keywords only, never in text. */
const keywordVariants: Record<string, string[]> = {
  binance: ["ប៊ីណាន់"],
  okx: ["អូខេអិច"],
};

export const km: AlternativesTexts = {
  /* ------------------------------- metadata ------------------------------- */
  // Four wordings, chosen per exchange; the Khmer spelling of the name where it fits.
  title: (x, n, shortMonthYear) => {
    const r = withReading(x, "km");
    return fit(
      TITLE_MAX,
      ...[
        [`ជម្រើសជំនួស ${r} (${shortMonthYear})៖ ប្រៀបធៀបវេទិកា ${n}`],
        [`ជម្រើសជំនួស ${r} ទាំង ${n}៖ កម្រៃ និងប្រាក់រង្វាន់`, `ជម្រើសជំនួស ${x.name} ទាំង ${n}៖ កម្រៃ និងប្រាក់រង្វាន់ (${shortMonthYear})`],
        [`វេទិកាដូច ${r}៖ ជម្រើសជំនួស ${n} (${shortMonthYear})`, `វេទិកាដូច ${x.name}៖ ជម្រើសជំនួស ${n} (${shortMonthYear})`],
        [`ចង់ប្ដូរពី ${r}? ជម្រើសជំនួស ${n} (${shortMonthYear})`, `ចង់ប្ដូរពី ${x.name}? ជម្រើសជំនួស ${n} (${shortMonthYear})`],
      ][variant(4, x.slug)],
      `ជម្រើសជំនួស ${x.name} (${shortMonthYear})៖ ប្រៀបធៀបវេទិកា ${n}`,
      `ជម្រើសជំនួស ${x.name}៖ ប្រៀបធៀបវេទិកា ${n}`,
    );
  },
  description: (x, names, n, former, monthYear) =>
    fit(
      DESC_MAX,
      `${names}៖ ជម្រើសជំនួស ${x.name}${former ? ` (${former})` : ""} ទាំង ${n} ធៀបកម្រៃជួញដូរ, Leverage, KYC, ប្រទេស និងកូដណែនាំ – ពិនិត្យខែ${monthYear}។`,
      `${names}៖ ជម្រើសជំនួស ${x.name} ទាំង ${n} ធៀបកម្រៃជួញដូរ, Leverage, KYC, ប្រទេស និងកូដណែនាំ – ពិនិត្យខែ${monthYear}។`,
      `${names}៖ ជម្រើសជំនួស ${x.name} ទាំង ${n} ធៀបកម្រៃ, Leverage, KYC, ប្រទេស និងកូដណែនាំ។`,
    ),
  keywords: (x, alts, former) => {
    const reading = readingOf(x.slug, "km");
    return [
      `ជម្រើសជំនួស ${x.name}`,
      `${x.name} alternatives`,
      `${x.name} alternative`,
      ...(reading ? [`ជម្រើសជំនួស ${reading}`] : []),
      ...(keywordVariants[x.slug] ?? []).map((v) => `ជម្រើសជំនួស ${v}`),
      `វេទិកាដូច ${x.name}`,
      `exchanges like ${x.name}`,
      `ជម្រើសជំនួស ${x.name} ល្អបំផុត`,
      `គូប្រជែង ${x.name}`,
      `ជម្រើសជំនួស ${x.name} កម្រៃទាបជាង`,
      `ជម្រើសជំនួស ${x.name} គ្មាន KYC`,
      `វេទិកាត្រេតដូច ${x.name}`,
      ...(former ? [`ជម្រើសជំនួស ${former}`, `${former} alternatives`] : []),
      ...alts.map((a) => `${a.name} vs ${x.name}`),
    ];
  },
  crumbHome: "ទំព័រដើម",
  crumbReferral: (name) => `កូដណែនាំ ${name}`,
  crumbAlternatives: (name) => `ជម្រើសជំនួស ${name}`,
  listLdName: (name) => `ជម្រើសជំនួស ${name}`,
  listLdDescription: (name) => `វេទិកាជួញដូរដែលប្រៀបធៀបជាមួយ ${name} តាមលំដាប់ក្នុងចំណាត់ថ្នាក់ Derivatives របស់ CoinMarketCap។`,
  howToLdName: (name) => `របៀបប្តូរពី ${name} ទៅវេទិកាជួញដូរផ្សេង`,
  howToLdDescription: (name) => `អ្វីដែលត្រូវពិនិត្យ និងតាមលំដាប់ណា ពេលប្តូរពី ${name} ទៅវេទិកាជួញដូររូបិយប័ណ្ណគ្រីបតូផ្សេង។`,
  /** Share card. */
  ogTitle: (name) => `ជម្រើសជំនួស ${name}`,
  ogSubtitle: (names) => `${names} – ប្រៀបធៀបកម្រៃជួញដូរ, Leverage, KYC និងប្រទេស`,

  /* --------------------------------- words --------------------------------- */
  /** Joins the last two names of a list of links: " និង " (the others are joined with ", "). */
  and: () => " និង ",
  noneOfThem: "គ្មានវេទិកាណាមួយ",

  /* ---------------------------------- hero ---------------------------------- */
  updated: (checked, updated) =>
    checked === updated ? `បានពិនិត្យ និងធ្វើបច្ចុប្បន្នភាពថ្ងៃទី ${updated}` : `ពិនិត្យព័ត៌មានថ្ងៃទី ${checked} · ធ្វើបច្ចុប្បន្នភាពទំព័រថ្ងៃទី ${updated}`,
  h1: (name, n) => `ជម្រើសជំនួស ${read(name)}៖ ប្រៀបធៀបវេទិកាជួញដូរ ${n}`,
  quickAnswer: "ចម្លើយខ្លី",
  chipsLabel: "ចំណុចដែលប្រៀបធៀប",
  chips: (n, products, countries) => [`វេទិកាជួញដូរ ${n}`, "កម្រៃជួញដូរ និង Leverage", `ផលិតផល ${products}`, `${countries} ប្រទេស`, "KYC និងបទប្បញ្ញត្តិ", "កូដណែនាំ"],
  glanceTitle: (name) => `ជម្រើសជំនួស ${name} ជាសង្ខេប`,
  glanceIntro: "វេទិកានីមួយៗល្អបំផុតសម្រាប់អ្វី ព្រមទាំងកម្រៃ Futures ស្តង់ដារ (Maker / Taker)។",
  glanceOrder: (marketDate) => `លំដាប់៖ ចំណាត់ថ្នាក់ Derivatives របស់ CoinMarketCap គិតត្រឹមថ្ងៃទី ${marketDate}។ ការជួញដូរដោយប្រើ Leverage មានហានិភ័យខ្ពស់។`,
  onThisPage: "ក្នុងទំព័រនេះ",
  toc: (name, n) => [
    ["at-a-glance", "ទិដ្ឋភាពរួម"],
    ["why", `ហេតុអ្វីប្តូរពី ${name}?`],
    ["alternatives", `ជម្រើសជំនួសទាំង ${n}`],
    ["by-need", "ល្អបំផុតតាមតម្រូវការ"],
    ["fees", "កម្រៃជួញដូរ"],
    ["products", "ផលិតផល"],
    ["countries", "ប្រទេស"],
    ["kyc", "ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ (KYC)"],
    ["safety", "បទប្បញ្ញត្តិ និងទុនបម្រុង"],
    ["referral-codes", "កូដណែនាំ"],
    ["switch", "របៀបប្តូរវេទិកា"],
    ["faq", "សំណួរដែលសួរញឹកញាប់"],
    ["sources", "ប្រភព"],
  ],

  /* ------------------------------- at a glance ------------------------------ */
  comparedTitle: (name, monthYear) => `ប្រៀបធៀបជម្រើសជំនួស ${name} (${monthYear})`,
  comparedIntro: (name, n, date) =>
    `តារាងនេះដាក់ជម្រើសជំនួសទាំង ${n} ទន្ទឹមនឹង ${name} ផ្ទាល់។ កម្រៃជួញដូរជាអត្រាស្តង់ដារ (មិនមែនកម្រិត VIP) ដែលវេទិកានីមួយៗផ្សព្វផ្សាយ បង្ហាញជា Maker / Taker។ Leverage ជាកម្រិតខ្ពស់បំផុតដែលវេទិកាចែងទុក ហើយកូដណែនាំជាកូដដែលអ្នកអាចប្រើ ពេលចុះឈ្មោះ។ យើងអានតួលេខនីមួយៗ ពីគេហទំព័រផ្ទាល់របស់វេទិកា នៅថ្ងៃទី ${date}។`,
  comparedCaption: (name, n) => `${name} និងជម្រើសជំនួស ${n}៖ ល្អបំផុតសម្រាប់អ្វី, កម្រៃជួញដូរ, Leverage និងកូដណែនាំ`,
  colExchange: "វេទិកាជួញដូរ",
  colBestFor: "ល្អបំផុតសម្រាប់",
  colFuturesFees: "កម្រៃ Futures",
  colSpotFees: "កម្រៃ Spot",
  colMaxLeverage: "Leverage អតិបរមា",
  colReferralCode: "កូដណែនាំ",
  colAction: "សកម្មភាព",
  forComparison: "សម្រាប់ប្រៀបធៀប",
  signUp: "ចុះឈ្មោះ",
  comparedOrder: (marketDate) => `លំដាប់ជម្រើសជំនួស៖ ចំណាត់ថ្នាក់ Derivatives របស់ CoinMarketCap គិតត្រឹមថ្ងៃទី ${marketDate}។`,

  /* ----------------------------------- why ---------------------------------- */
  whyTitle: (name) => `ហេតុអ្វីត្រូវរកជម្រើសជំនួស ${name}?`,
  whyIntro: (name, sourcesHref) => (
    <>
      ខាងក្រោមជាចំណុចដែល {name} ខ្លួនឯងដាក់កម្រិត – ចំណុចនីមួយៗដកស្រង់ពីទំព័រផ្ទាល់របស់ {name} (មើល<Link href={sourcesHref}>បញ្ជីប្រភពលើទំព័រ {name} របស់យើង</Link>)។
      ប្រសិនបើគ្មានចំណុចណាមួយប៉ះពាល់អ្នកទេ ការបន្តប្រើ {name} ជាជម្រើសល្អណាស់។
    </>
  ),
  stayTitle: (name) => `បន្តប្រើ ${name} ប្រសិនបើ៖`,
  stayOutro: (name, code, href) => (
    <>
      សម្រេចចិត្តបន្តប្រើ {name}? <Link href={href}>ទំព័រកូដណែនាំ {name}</Link> របស់យើងមានកូដ {code}, ជំហានចុះឈ្មោះ និងប្រូម៉ូសិនបច្ចុប្បន្ន សម្រាប់អ្នកប្រើប្រាស់ថ្មី។
    </>
  ),

  /* ------------------------------ alternatives ------------------------------ */
  detailTitle: (name, n) => `ជម្រើសជំនួស ${name} ល្អបំផុតទាំង ${n}៖ ពិនិត្យលម្អិតម្តងមួយៗ`,
  detailIntro: (name) =>
    `យើងវាស់ជម្រើសនីមួយៗធៀបនឹង ${name} លើចំណុចដូចគ្នា៖ កម្រៃជួញដូរ, Leverage, ទំហំទីផ្សារ, ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ, លក្ខខណ្ឌកូដណែនាំ, ផលិតផល និងប្រទេសដែលវេទិកាទទួលយក។ ផ្នែក «នាំមុខ» រាយតែភាពខុសគ្នា ដែលអានបានពីតួលេខផ្ទាល់របស់វេទិកាប៉ុណ្ណោះ។`,
  rowFuturesFees: "កម្រៃ Futures (Maker / Taker)",
  rowSpotFees: "កម្រៃ Spot (Maker / Taker)",
  rowMaxLeverage: "Leverage អតិបរមា",
  rowAssets: "ទ្រព្យសកម្មដែលបានចុះបញ្ជី",
  rowOpenInterest: "Open Interest ទីផ្សារ Derivatives",
  rowUsers: "អ្នកប្រើប្រាស់",
  rowFounded: "ឆ្នាំបង្កើត",
  rowKyc: "ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ",
  rowAddLater: "ភ្ជាប់កូដណែនាំនៅពេលក្រោយបានទេ?",
  rowOffer: "ប្រូម៉ូសិនសម្រាប់អ្នកប្រើប្រាស់ថ្មី",
  bestFor: (role) => `ល្អបំផុតសម្រាប់៖ ${role}`,
  asAlternative: (name) => `ជាជម្រើសជំនួស ${name}`,
  chooseIf: (a, x) => `ជ្រើសរើស ${a} ជំនួស ${x} ប្រសិនបើ៖`,
  thinkTwiceIf: "គិតឱ្យបានច្បាស់សិន ប្រសិនបើ៖",
  whereAhead: (a, x) => `ចំណុចដែល ${a} នាំមុខ ${x}`,
  whereBehind: (x) => `ចំណុចដែល ${x} នាំមុខ`,
  noAdvantage: "គ្មានការនាំមុខដែលអាចវាស់បាន លើចំណុចដែលយើងប្រៀបធៀបទេ។",
  codeLabel: (name) => `កូដណែនាំ ${name}`,
  signUpOn: (name) => `ចុះឈ្មោះលើ ${name}`,
  linkReferral: (name, code) => `កូដណែនាំ ${name} ${code}៖ ប្រូម៉ូសិន, ជំហានចុះឈ្មោះ និង KYC`,
  linkVersus: (a, x) => `${a} vs ${x}៖ ប្រៀបធៀបមួយទល់មួយពេញលេញ`,
  linkAlternatives: (name) => `ជម្រើសជំនួស ${name}`,
  sideBySide: (a, x) => `${a} vs ${x}៖ តួលេខទាំងអស់ដាក់ទន្ទឹមគ្នា`,
  sideBySideCaption: (a, x) => `${a} vs ${x}៖ កម្រៃជួញដូរ, Leverage, ទ្រព្យសកម្ម, ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងលក្ខខណ្ឌកូដណែនាំ`,
  versusHead: (a, x) => `${a} vs ${x}`,

  /* --------------------------------- by need -------------------------------- */
  needTitle: (name) => `ជម្រើសជំនួស ${name} ល្អបំផុតតាមតម្រូវការនីមួយៗ`,
  needIntro: (n) =>
    `ក្នុងចំណោមវេទិកាទាំង ${n} មួយណាលេចធ្លោជាងគេ អាស្រ័យលើអ្វីដែលអ្នកកំពុងស្វែងរក។ តារាងនេះឆ្លើយតាមតម្រូវការនីមួយៗ – ផ្អែកលើតួលេខ ដោយគ្មានចំណាត់ថ្នាក់ផ្ទាល់ខ្លួនរបស់យើង។`,
  needCaption: (name) => `ជម្រើសជំនួស ${name} ល្អបំផុតតាមតម្រូវការ`,
  needColWant: "ប្រសិនបើអ្នកចង់បាន…",
  needColLook: "គួរមើល",
  needColWhy: "មូលហេតុ",
  needLowestFutures: "កម្រៃ Futures ទាបបំផុត",
  needLowestSpot: "កម្រៃ Spot ទាបបំផុត",
  needHighestLeverage: "Leverage ខ្ពស់បំផុត",
  needDeepest: "Open Interest លើទីផ្សារ Derivatives ធំបំផុត",
  needMostMarkets: "ចំនួនទីផ្សារ Derivatives ច្រើនបំផុត",
  needMica: "វេទិកាដែលមានការអនុញ្ញាតតាម MiCA សម្រាប់តំបន់សេដ្ឋកិច្ចអឺរ៉ុប (EEA)",
  needAddLater: "ភ្ជាប់កូដណែនាំបានក្រោយចុះឈ្មោះ",
  whyStandardTier: (fees) => `Maker / Taker ${fees} នៅកម្រិតស្តង់ដារ`,
  whyOpenInterest: (amount, marketDate) => `Open Interest ${amount} (CoinMarketCap គិតត្រឹមថ្ងៃទី ${marketDate})`,
  whyMarkets: (markets, marketDate) => `ទីផ្សារ ${markets} (CoinMarketCap គិតត្រឹមថ្ងៃទី ${marketDate})`,
  whyFeature: "វេទិកាបង្ហាញលើគេហទំព័រផ្ទាល់ – អ្វីដែលផ្តល់ជូនពិតប្រាកដ មានរាយក្នុងផ្នែក «ផលិតផល»",
  needNotFound: (n) => `រកមិនឃើញលើគេហទំព័ររបស់ជម្រើសជំនួសទាំង ${n} ពេលយើងពិនិត្យ។`,

  /* ---------------------------------- fees ---------------------------------- */
  feesTitle: (name) => `កម្រៃជួញដូរ ${name} ធៀបនឹងជម្រើសជំនួស`,
  feesIntro:
    "វេទិកាជួញដូរទាំងប្រាំពីរប្រើម៉ូដែល Maker / Taker៖ Limit Order ដែលបន្ថែម Liquidity បង់កម្រៃ Maker ហើយ Order ដែលដក Liquidity ចេញ បង់កម្រៃ Taker។ តារាងបង្ហាញកម្រិតស្តង់ដារ – អត្រាដែលគណនីថ្មីបង់ មុនពេលឡើងកម្រិត VIP ឬទទួលការបញ្ចុះកម្រៃដោយប្រើ Token។",
  feesCaption: (name) => `កម្រៃស្តង់ដារ Spot និង Futures របស់ ${name} និងជម្រើសជំនួស`,
  colFuturesMaker: "Futures Maker",
  colFuturesTaker: "Futures Taker",
  colSpotMaker: "Spot Maker",
  colSpotTaker: "Spot Taker",
  colOtherMarkets: "ទីផ្សារផ្សេងទៀត (Maker / Taker)",
  feesNote: (date) =>
    `អត្រាស្តង់ដារ (មិនមែនកម្រិត VIP) តាមដែលវេទិកានីមួយៗផ្សព្វផ្សាយ បានពិនិត្យថ្ងៃទី ${date}។ កម្រៃជួញដូរអាចប្រែប្រួល – ពិនិត្យម្តងទៀតលើវេទិកា មុនពេលជួញដូរ។`,
  cheaperTitle: (name) => `វេទិកាណាមានកម្រៃទាបជាង ${name}?`,
  tokenTitle: "ការបញ្ចុះកម្រៃដោយ Token និងលក្ខខណ្ឌលម្អិត",
  noTokenDiscount: "វេទិកាមិនបានផ្សព្វផ្សាយការបញ្ចុះកម្រៃ សម្រាប់ការបង់កម្រៃជា Token របស់ខ្លួនទេ។",

  /* -------------------------------- products -------------------------------- */
  productsTitle: "ផលិតផល៖ វេទិកានីមួយៗផ្តល់អ្វីខ្លះ",
  productsIntro: (date) =>
    `សញ្ញាធីកមានន័យថា វេទិកាបង្ហាញផលិតផលនោះលើគេហទំព័រផ្ទាល់។ សញ្ញាដាច់មានន័យថា យើងរកមិនឃើញទំព័រផលិតផលនោះនៅទីនោះ នៅថ្ងៃទី ${date} – នេះមិនបញ្ជាក់ថាផលិតផលនោះមិនមានទេ។ អ្វីដែលវេទិកាផ្តល់ជូនអាចខុសគ្នាតាមប្រទេស ជាពិសេសលើវេទិកាប្រចាំតំបន់។`,
  productsCaption: (name) => `ផលិតផលរបស់ ${name} និងជម្រើសជំនួស`,
  colProduct: "ផលិតផល",
  productDetailsTitle: "ព័ត៌មានលម្អិតអំពីផលិតផលតាមវេទិកានីមួយៗ",
  productDetails: (name) => `${name}៖ ព័ត៌មានលម្អិតអំពីផលិតផល`,
  offered: "មានផ្តល់ជូន",
  notOffered: "មិនមានផ្តល់ជូន",
  noPageFound: "រកមិនឃើញទំព័រលើគេហទំព័រផ្ទាល់របស់វេទិកា",

  /* -------------------------------- countries ------------------------------- */
  countriesTitle: (name) => `ភាពអាចប្រើបានតាមប្រទេស៖ ${name} និងជម្រើសជំនួស`,
  countriesIntro: (count) =>
    `ទីកន្លែងដែលអ្នករស់នៅ ជាមូលហេតុញឹកញាប់បំផុត ដែលធ្វើឱ្យត្រូវការជម្រើសជំនួស។ តារាងបង្ហាញ អ្វីដែលលក្ខខណ្ឌផ្ទាល់របស់វេទិកានីមួយៗចែង សម្រាប់ ${count} ប្រទេស។ «វេទិកាប្រចាំតំបន់» មានន័យថាវេទិកាផ្តល់សេវានៅប្រទេសនោះ តាមរយៈវេទិកាដាច់ដោយឡែកមួយ ដែលមានផលិតផល, កម្រៃជួញដូរ និងដែនកំណត់ផ្ទាល់ខ្លួន។`,
  countriesCaption: (name) => `ភាពអាចប្រើបានតាមប្រទេសរបស់ ${name} និងជម្រើសជំនួស`,
  colCountry: "ប្រទេស",
  legendRestricted: "បិទមិនឱ្យអ្នករស់នៅប្រទេសនោះប្រើ តាមលក្ខខណ្ឌ ឬសេចក្តីជូនដំណឹងផ្ទាល់របស់វេទិកា",
  legendRegional: "ផ្តល់សេវា តាមរយៈវេទិកាប្រចាំតំបន់ដាច់ដោយឡែក",
  legendPartial: "តែផលិតផល ឬតំបន់មួយចំនួនប៉ុណ្ណោះ",
  legendOpen: (date) => `មិនស្ថិតក្នុងបញ្ជីប្រទេសរឹតត្បិត នៅថ្ងៃទី ${date}`,
  countriesNote:
    "«មិនរឹតត្បិត» មិនធានាថា គ្រប់ផលិតផលមានផ្តល់ជូននៅប្រទេសនោះទេ។ លក្ខខណ្ឌដែលអនុវត្ត គឺលក្ខខណ្ឌរបស់វេទិកានៅពេលអ្នកចុះឈ្មោះ ហើយវេទិកាទាំងអស់នេះ ហាមឃាត់ការគេចពីការរឹតត្បិត ដោយប្រើ VPN ឬព័ត៌មានមិនពិត។",
  countryHeading: (name, country) => `ជម្រើសជំនួស ${name} នៅ${country}`,
  restrictedTitle: "ប្រទេសរឹតត្បិត និងវេទិកាប្រចាំតំបន់ របស់វេទិកាជួញដូរនីមួយៗ",
  whereNotAvailable: (name) => `${name} មិនអាចប្រើបាននៅប្រទេសណាខ្លះ?`,
  regionalPlatforms: "វេទិកាប្រចាំតំបន់៖",

  /* ----------------------------------- kyc ---------------------------------- */
  kycTitle: (name) => `ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ៖ មានជម្រើសជំនួស ${name} ដែលមិនតម្រូវ KYC ដែរឬទេ?`,
  kycIntro: (n) =>
    `មិនមានក្នុងចំណោមវេទិកាទាំង ${n} នេះទេ។ គ្រប់វេទិកាក្នុងការប្រៀបធៀបនេះ តម្រូវឱ្យអ្នកប្រើប្រាស់ថ្មី ផ្ទៀងផ្ទាត់អត្តសញ្ញាណ ហើយលើវេទិកាភាគច្រើន ការដាក់ប្រាក់ ឬការជួញដូរនៅតែបិទ រហូតដល់ផ្ទៀងផ្ទាត់រួច។ ភាពខុសគ្នានៅត្រង់ថា គណនីដែលមិនទាន់ផ្ទៀងផ្ទាត់ នៅអាចធ្វើអ្វីបានខ្លះ។`,
  kycCaption: (name) => `ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណលើ ${name} និងជម្រើសជំនួស`,
  colKyc: "ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ",
  kycDetailsTitle: "វេទិកានីមួយៗនិយាយអ្វីខ្លះ អំពីការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ",
  kycQuestion: (name) => `${name} តម្រូវឱ្យផ្ទៀងផ្ទាត់អត្តសញ្ញាណ (KYC) ដែរឬទេ?`,

  /* --------------------------------- safety --------------------------------- */
  safetyTitle: "បទប្បញ្ញត្តិ, ភស្តុតាងទុនបម្រុង (Proof of Reserves) និងមូលនិធិការពារ",
  safetyIntro:
    "គ្មានវេទិកាជួញដូរមជ្ឈការណាមួយ ដែលគ្មានហានិភ័យទេ។ អ្វីដែលអាចប្រៀបធៀបបាន គឺព័ត៌មានដែលវេទិកានីមួយៗផ្សព្វផ្សាយ អំពីខ្លួនឯង៖ មានអាជ្ញាប័ណ្ណនៅទីណា, បង្ហាញភស្តុតាងទុនបម្រុងដែរឬទេ និងរក្សាមូលនិធិសម្រាប់ករណីអាសន្នដែរឬទេ។",
  safetyCaption: (name) => `បទប្បញ្ញត្តិ, ភស្តុតាងទុនបម្រុង និងមូលនិធិការពាររបស់ ${name} និងជម្រើសជំនួស`,
  colLicences: "អាជ្ញាប័ណ្ណដែលវេទិកាបញ្ជាក់",
  colReserves: "ភស្តុតាងទុនបម្រុង",
  colFund: "មូលនិធិការពារ",
  noneNamed: "មិនបានបញ្ជាក់",
  safetyNote: "អនុបាតទុនបម្រុងជាតួលេខផ្ទាល់របស់វេទិកា តាមកាលបរិច្ឆេទទិន្នន័យដែលបានបញ្ជាក់។ ទុកទ្រព្យសកម្មតែលើវេទិកា ដែលអ្នកកំពុងជួញដូរសកម្មប៉ុណ្ណោះ។",

  /* ----------------------------- referral codes ----------------------------- */
  codesTitle: (name) => `កូដណែនាំសម្រាប់ជម្រើសជំនួស ${name}`,
  codesIntro:
    "ពេលបើកគណនីលើជម្រើសជំនួសណាមួយ ចុះឈ្មោះជាមួយកូដណែនាំ៖ កូដនេះមិនគិតថ្លៃ មិនធ្វើឱ្យកម្រៃជួញដូរកើនឡើងឡើយ ហើយបើកសិទ្ធិទទួលប្រូម៉ូសិន សម្រាប់អ្នកប្រើប្រាស់ថ្មីរបស់វេទិកានោះ។ ជួរឈរចុងក្រោយសំខាន់ជាងគេ – លើវេទិកាមួយចំនួន កូដដែលភ្លេចបញ្ចូល មិនអាចភ្ជាប់នៅពេលក្រោយបានទេ។",
  codesCaption: (name) => `កូដណែនាំ ${name} និងជម្រើសជំនួស`,
  colOffer: "ប្រូម៉ូសិនសម្រាប់អ្នកប្រើប្រាស់ថ្មី",
  colWhere: "កន្លែងបញ្ចូលកូដ",
  colLater: "ភ្ជាប់ពេលក្រោយបានទេ?",
  codesRow: (name) => `កូដណែនាំ ${name}`,
  codesNote: (date) => `ប្រូម៉ូសិន បានពិនិត្យថ្ងៃទី ${date}។ រង្វាន់ស្វាគមន៍ផ្អែកលើភារកិច្ច តម្រូវឱ្យផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងខុសគ្នាតាមប្រទេស។`,

  /* --------------------------------- switch --------------------------------- */
  switchTitle: (name) => `របៀបប្តូរពី ${name} ទៅវេទិកាជួញដូរផ្សេង`,
  switchIntro: "ការប្តូរវេទិកាមិនពិបាកដូចដែលស្តាប់ទៅទេ ឱ្យតែធ្វើតាមលំដាប់៖ បង្កើតគណនីមុន ផ្ទៀងផ្ទាត់អត្តសញ្ញាណទីពីរ ហើយផ្ទេរទ្រព្យសកម្មចុងក្រោយ។",

  /* ----------------------------------- faq ---------------------------------- */
  faqTitle: (name) => `ជម្រើសជំនួស ${name} – សំណួរដែលសួរញឹកញាប់`,
  faqIntro: (name, count) =>
    `សំណួរ ${count} អំពីការរកវេទិកាជំនួស ${name}៖ វេទិកាណាសមនឹងតម្រូវការណា, កម្រៃជួញដូរ, ប្រទេស, ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងរបៀបប្តូរ។`,

  /* --------------------------------- sources -------------------------------- */
  sourcesTitle: "ប្រភព៖ តួលេខទាំងនេះមកពីណា",
  sourcesIntro: (date, marketDate) =>
    `ព័ត៌មានទាំងអស់លើទំព័រនេះ អំពីកម្រៃជួញដូរ, Leverage, ផលិតផល, ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ, ប្រទេស, អាជ្ញាប័ណ្ណ, ទុនបម្រុង និងលក្ខខណ្ឌកូដណែនាំ យើងអានពីគេហទំព័រ និងមជ្ឈមណ្ឌលជំនួយផ្ទាល់របស់វេទិកា នៅថ្ងៃទី ${date}។ Open Interest និងចំនួនទីផ្សារ Derivatives មកពីចំណាត់ថ្នាក់ Derivatives របស់ CoinMarketCap (${marketDate})។ វេទិកាអាចប្តូរលក្ខខណ្ឌ ដោយមិនជូនដំណឹងជាមុន ដូច្នេះ ទំព័រខាងក្រោមជាប្រភពសម្រេចចុងក្រោយ។`,
  sourcesSummary: (name, count, focus) =>
    focus ? `${name}៖ ទំព័រផ្លូវការ ${count}` : `${name}៖ ទំព័រផ្លូវការ ${count} ដែលបានពិនិត្យសម្រាប់ការប្រៀបធៀបនេះ`,
  sourcesMore: (name, count, href) => (
    <>
      កម្រៃជួញដូរ, Leverage, ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ, លក្ខខណ្ឌកូដណែនាំ និងបញ្ជីប្រទេសរឹតត្បិតរបស់ {name}៖{" "}
      <Link href={href}>ប្រភពទាំង {count} លើទំព័រ {name} របស់យើង</Link>។
    </>
  ),

  /* ---------------------------------- more ---------------------------------- */
  moreTitle: "ការប្រៀបធៀបវេទិកាជួញដូរផ្សេងទៀត",
  headToHeadTitle: (name) => `${name}៖ ប្រៀបធៀបមួយទល់មួយ`,
  headToHeadIntro:
    "កំពុងពិចារណាជម្រើសជំនួសណាមួយ? ទំព័រប្រៀបធៀបមួយទល់មួយ ពិនិត្យកម្រៃជួញដូរ, ផលិតផល, ប្រទេស និងប្រូម៉ូសិនកូដណែនាំ បានលម្អិតជាងនេះ៖",
  otherAlternativesTitle: "ជម្រើសជំនួសវេទិកាជួញដូរផ្សេងទៀត",
  otherAlternativesIntro: "ការប្រៀបធៀបដូចគ្នា ពីទស្សនៈរបស់វេទិកាផ្សេងទៀតនីមួយៗ៖",
  referralLink: (name, code) => `កូដណែនាំ ${name} ${code}`,
  allComparisons: "ប្រៀបធៀបវេទិកាជួញដូរទាំងអស់",

  /* ------------------------------ notice and CTA ----------------------------- */
  risk: (disclosureHref) => (
    <>
      <strong>ការព្រមានអំពីហានិភ័យ៖</strong> Derivatives គ្រីបតូជាឧបករណ៍ហិរញ្ញវត្ថុស្មុគស្មាញ។ Leverage ពង្រីកទាំងប្រាក់ចំណេញ និងការខាតបង់
      ហើយអ្នកអាចបាត់បង់ Margin ទាំងអស់ក្នុងរយៈពេលតែប៉ុន្មាននាទី។ ទំព័រនេះសម្រាប់ផ្តល់ព័ត៌មានប៉ុណ្ណោះ មិនមែនជាដំបូន្មានហិរញ្ញវត្ថុទេ។
      យើងអាចទទួលបានកម្រៃជើងសារ ប្រសិនបើអ្នកចុះឈ្មោះតាមតំណភ្ជាប់របស់យើង – មើលទំព័រ «<Link href={disclosureHref}>ការបញ្ជាក់អំពីកម្រៃជើងសារ</Link>»។
      កម្រៃជើងសារនេះមិនប្តូរតួលេខទេ៖ តួលេខទាំងអស់ជាតួលេខផ្ទាល់របស់វេទិកា។
    </>
  ),
  ctaTitle: (name) => `រកឃើញជម្រើសជំនួស ${name} ហើយឬនៅ?`,
  ctaText: "ចុះឈ្មោះជាមួយកូដណែនាំដែលបានផ្ទៀងផ្ទាត់ – គណនីតែមួយសម្រាប់ Spot និង Futures ដោយមិនអស់ថ្លៃបន្ថែម។",
  ctaButton: "មើលកូដណែនាំទាំងអស់",
};
