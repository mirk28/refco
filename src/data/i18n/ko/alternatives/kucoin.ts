import type { AlternativesText } from "../../../types";

export const kucoin: AlternativesText = {
  role: "무료 트레이딩 봇",
  pick: "KuCoin은 무료 트레이딩 봇을 제공하지만, EU 법은 KuCoin과의 거래를 금지합니다",
  pitch:
    "KuCoin은 1,000개가 넘는 토큰을 상장하고 있으며 자동 매매를 쉽게 할 수 있습니다. 트레이딩 봇은 거래 수수료 외에는 비용이 들지 않습니다. 선물 수수료는 메이커 0.02% / 테이커 0.06%이고 레버리지는 BTCUSDT 무기한 선물에서 최대 125배이며, 레퍼럴은 365일 동안 유지됩니다. EU 거주자는 KuCoin을 이용할 수 없습니다. 2026년 12월 18일부터 EU 법이 KuCoin Global과의 거래를 금지하고 있기 때문입니다.",
  chooseIf: [
    "무료로 쓸 수 있는 봇으로 거래를 자동화하려는 경우",
    "1,000개가 넘는 상장 토큰과 1,300개 이상의 거래쌍에서 알트코인을 찾는 경우",
    "레퍼럴 코드를 빠뜨렸을 수 있어 KuCoin 고객센터의 “Link Referrer” 요청이 필요할 수 있는 경우",
  ],
  thinkTwiceIf: [
    "2026년 12월 18일부터 KuCoin Global과의 거래가 금지된 EU, 또는 미국, 싱가포르, 홍콩, 캐나다 온타리오주·브리티시컬럼비아주에 거주하는 경우",
    "Class B 토큰은 0.20%, Class C 토큰은 0.30%로 현물 수수료가 오르는 소형 토큰을 거래하는 경우",
    "KuCoin이 2026년 1월 15일에 종료한 옵션 거래를 원하는 경우",
  ],
  intro:
    "KuCoin(쿠코인)은 무료 트레이딩 봇과 많은 상장 알트코인으로 대표되는 거래소입니다. KuCoin 대안 거래소를 찾는 주된 이유는 2026년 12월 18일부터 EU 법이 KuCoin Global과의 거래를 금지하고 있거나, 2025년 1월에 미국 사용자 계정이 폐쇄되었거나, 싱가포르·홍콩과 캐나다 일부 지역이 제한 지역이거나, KuCoin보다 큰 선물 시장을 원하기 때문입니다. 이 페이지에서는 KuCoin과 가장 가까운 대안 거래소 여섯 곳을 각 거래소 공식 사이트의 수치로 비교합니다.",
  reasons: [
    {
      title: "EU의 KuCoin 거래 금지",
      text: "EU 이사회 규정 (EU) 2026/2846에 따라 KuCoin(Peken Global Limited)은 2026년 12월 18일부로 대러시아 제재에 따른 EU 목록에 올랐습니다. KuCoin에 따르면 EU 사용자는 입금과 출금을 포함해 더 이상 KuCoin Global과 거래할 수 없으며, 관계를 종료하는 데 필요한 거래는 2027년 1월 7일까지 허용됩니다. KuCoin은 제기된 주장을 부인하며 이번 결정에 이의를 제기할 예정입니다.",
    },
    {
      title: "KuCoin의 미국 철수",
      text: "KuCoin은 2025년 1월 27일 미국 법무부(US Department of Justice)와의 합의를 발표했으며, 미국 사용자의 계정은 그에 앞서 2025년 1월 23일부로 이미 폐쇄했습니다. 미국은 속령을 포함해 KuCoin 이용약관상 제한 지역입니다.",
    },
    {
      title: "그 밖의 제한 국가",
      text: "이용약관(2026년 10월 29일 업데이트)에는 싱가포르, 중국 본토와 홍콩, 말레이시아, 카자흐스탄, 우즈베키스탄, 러시아, 벨라루스, 프랑스, 네덜란드, 캐나다 온타리오주와 브리티시컬럼비아주도 제한 지역으로 올라 있습니다.",
    },
    {
      title: "더 작은 선물 시장",
      text: "CoinMarketCap 파생상품 순위에서 KuCoin의 선물 거래량은 상위 다섯 개 거래소보다 적습니다. 저희는 스프레드나 호가창 깊이를 측정하지 않았습니다.",
    },
    {
      title: "소형 토큰의 높은 수수료",
      text: "현물 기본 수수료율 0.10%는 Class A 토큰에만 적용됩니다. Class B 토큰은 0.20%, Class C 토큰은 0.30%이며, 선물 테이커 수수료는 0.06%입니다.",
    },
    {
      title: "옵션 거래 종료",
      text: "KuCoin은 2025년 12월 24일 옵션 거래 서비스를 종료한다고 공지했고, 웹과 앱의 진입 경로는 2026년 1월 15일에 닫혔습니다.",
    },
    {
      title: "2020년 해킹",
      text: "2020년 해킹으로 약 2억 8,500만 달러 규모의 피해가 발생했습니다. KuCoin은 회수하지 못한 약 4,555만 달러를 자사와 보험 기금이 보전했으며 손실을 본 사용자는 없다고 밝히고 있습니다.",
    },
  ],
  stayIf: [
    "KuCoin의 무료 트레이딩 봇을 쓰고 있고 필요한 기능이 충족되는 경우",
    "KCS를 보유하고 있어 수수료를 KCS로 내고 현물·마진 수수료를 20% 할인받는 경우",
    "KuCoin이 제한하지 않는 EU 외 국가에 거주하며, KuCoin의 설명대로라면 달라지는 것이 없는 경우",
  ],
  faqs: [
    {
      q: "미국 사용자는 아직 KuCoin에서 거래할 수 있나요?",
      a: "아니요. 미국은 속령을 포함해 KuCoin 이용약관상 제한 지역이며, KuCoin은 2025년 1월 23일부로 미국 사용자의 계정을 폐쇄했습니다. 대안 거래소들이 미국을 어떻게 다루는지는 이 페이지의 국가별 표에서 확인할 수 있습니다.",
    },
    {
      q: "KuCoin에서 아직 옵션 거래를 할 수 있나요?",
      a: "아니요. KuCoin은 2025년 12월 24일 옵션 거래 서비스를 종료한다고 공지했고, 웹과 앱의 진입 경로는 2026년 1월 15일에 닫혔습니다.",
    },
    {
      q: "KuCoin EU는 KuCoin과 같은 곳인가요?",
      a: "아니요. 빈에 있는 KuCoin EU Exchange GmbH는 MiCAR 라이선스와 자체 사이트 kucoin.eu를 갖춘 별도 회사입니다. 2026년 2월 4일부터 거래 서비스를 제공하지 않고 신규 고객도 받지 않고 있으며, 오스트리아 금융시장감독청(FMA)은 이 회사가 영업을 계속하는 것을 금지했습니다. 자산은 여전히 출금할 수 있습니다. EU의 거래 금지는 KuCoin EU가 아니라 KuCoin Global을 대상으로 합니다.",
    },
    {
      q: "EU의 KuCoin 거래 금지는 어느 국가에 적용되나요?",
      a: "모든 EU 회원국입니다. 이 금지는 2026년 12월 18일부터 적용되고 있으며, 다른 곳에 있는 EU 시민과 EU 기업에도 적용됩니다. KuCoin에 따르면 EU 외 사용자에게는 달라지는 것이 없지만, 싱가포르, 홍콩, 미국과 그 밖의 일부 국가는 이용약관상 여전히 제한 지역입니다.",
    },
  ],
  reserves: "BTC 118%, ETH 117%, USDT 108%, USDC 136% (2026년 11월 30일 기준 데이터)",
  fund: "",
  featureNotes: {
    copyTrading: "USDT 무기한 선물 카피 트레이딩",
    tradingBots: "현물 그리드, DCA 등 무료 봇",
    options: "옵션 거래는 2026년 1월 15일 종료",
    demoTrading: "",
    margin: "현물 마진, BTC/USDT 10배",
    p2p: "현지 통화로 USDT를 구매하는 P2P 마켓",
    fiat: "Visa·Mastercard 카드, Apple Pay, 은행 이체",
    earn: "KuCoin Earn, 자유 입출금식 저축과 듀얼 인베스트먼트 포함",
    launchpad: "Spotlight 토큰 세일, GemPool",
    web3Wallet: "KuCoin Web3 Wallet, 멀티체인·셀프 커스터디",
    card: "KuCard: 호주는 Mastercard, EEA용 Visa 카드는 거래 서비스가 중단된 KuCoin EU의 상품",
  },
  countryNotes: {
    ca: "온타리오주와 브리티시컬럼비아주 이용 제한",
    de: "2026년 12월 18일부터 EU 법에 따라 거래 금지",
    fr: "2026년 12월 18일부터 EU 법에 따라 거래 금지",
    nl: "2026년 12월 18일부터 EU 법에 따라 거래 금지",
    es: "2026년 12월 18일부터 EU 법에 따라 거래 금지",
    it: "2026년 12월 18일부터 EU 법에 따라 거래 금지",
    au: "KuCoin AU",
    ae: "두바이 규제 당국이 2026년 6월 라이선스 없는 영업을 이유로 KuCoin에 벌금 부과",
  },
  regional:
    "빈에 있는 KuCoin EU Exchange GmbH(kucoin.eu)는 MiCAR 라이선스를 보유하고 있지만 2026년 2월 4일부터 거래 서비스를 제공하지 않고 있으며, 오스트리아 FMA는 이 회사가 영업을 계속하는 것을 금지했습니다. 호주는 KuCoin AU(Axis One Markets Pty Ltd, AUSTRAC 등록)가 담당하고, KuCoin Thailand는 kucoin.th에서 운영되며, 브라질 거주자에게는 별도의 KuCoin Brasil 약관이 적용됩니다.",
  mica: "빈 소재 KuCoin EU Exchange GmbH – 라이선스는 있으나 오스트리아 FMA가 영업을 금지 (2026년 12월)",
  sourceLabels: [
    "KuCoin: 선물 카피 트레이딩",
    "KuCoin: 트레이딩 봇(전략 거래)",
    "KuCoin: 옵션 거래 종료 공지",
    "KuCoin: 마진 거래",
    "KuCoin: P2P 거래",
    "KuCoin: 카드 또는 은행 이체로 암호화폐 구매",
    "KuCoin: Earn",
    "KuCoin: Spotlight 런치패드",
    "KuCoin: Web3 Wallet",
    "KuCoin: KuCard",
    "KuCoin EU: 일반 약관(General Terms)",
    "VARA: Peken Global Limited(KuCoin)에 대한 벌금 부과 공지",
    "KuCoin AU",
  ],
};
