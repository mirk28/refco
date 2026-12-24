import type { AlternativesText } from "../../../types";

export const kucoin: AlternativesText = {
  role: "Bot giao dịch miễn phí",
  pick: "KuCoin có bot giao dịch miễn phí, nhưng luật EU cấm giao dịch với sàn này",
  pitch:
    "KuCoin niêm yết hơn 1.000 token và giúp giao dịch tự động trở nên dễ dàng: bot giao dịch của sàn không tốn thêm gì ngoài phí giao dịch. Phí Futures là 0,02% maker / 0,06% taker với đòn bẩy tối đa 125x trên hợp đồng vĩnh cửu BTCUSDT, và quan hệ giới thiệu kéo dài 365 ngày. Người cư trú tại EU không thể dùng sàn: từ ngày 18 tháng 12 năm 2026, luật EU cấm giao dịch với KuCoin Global.",
  chooseIf: [
    "Bạn muốn tự động hóa giao dịch – bot của KuCoin miễn phí sử dụng",
    "Bạn tìm altcoin: hơn 1.000 token niêm yết và hơn 1.300 cặp giao dịch",
    "Bạn có thể đã quên nhập mã giới thiệu – trung tâm trợ giúp của KuCoin có yêu cầu “Link Referrer” (liên kết người giới thiệu)",
  ],
  thinkTwiceIf: [
    "Bạn sống tại EU, nơi giao dịch với KuCoin Global bị cấm từ ngày 18 tháng 12 năm 2026, hoặc tại Mỹ, Singapore, Hồng Kông hay các tỉnh Ontario và British Columbia của Canada",
    "Bạn giao dịch token nhỏ – phí Spot tăng lên 0,20% và 0,30% với token loại B và loại C",
    "Bạn muốn giao dịch quyền chọn (Options) – KuCoin đã đóng mảng giao dịch quyền chọn ngày 15 tháng 1 năm 2026",
  ],
  intro:
    "Nhắc đến KuCoin là nhắc đến bot giao dịch miễn phí và một danh sách altcoin dài. Người dùng tìm sàn thay thế KuCoin chủ yếu vì luật EU cấm giao dịch với KuCoin Global từ ngày 18 tháng 12 năm 2026, vì sàn đã đóng tài khoản của người dùng tại Mỹ vào tháng 1 năm 2025, vì Singapore, Hồng Kông và một phần Canada bị hạn chế, hoặc vì họ muốn thị trường hợp đồng tương lai (Futures) lớn hơn so với KuCoin. Trang này so sánh sáu sàn thay thế gần nhất với KuCoin, dựa trên số liệu từ trang web của chính các sàn.",
  reasons: [
    {
      title: "EU cấm giao dịch với KuCoin",
      text: "Quy định (EU) 2026/2846 của Hội đồng Liên minh châu Âu đưa KuCoin (Peken Global Limited) vào danh sách của EU thuộc các biện pháp trừng phạt Nga, kể từ ngày 18 tháng 12 năm 2026. Theo KuCoin, người dùng tại EU không còn được giao dịch với KuCoin Global, kể cả nạp và rút tiền; các giao dịch cần thiết để chấm dứt quan hệ được phép đến ngày 7 tháng 1 năm 2027. KuCoin bác bỏ cáo buộc và sẽ khiếu nại quyết định này.",
    },
    {
      title: "KuCoin rút khỏi Mỹ",
      text: "Ngày 27 tháng 1 năm 2025, KuCoin công bố thỏa thuận dàn xếp với Bộ Tư pháp Mỹ; trước đó sàn đã đóng tài khoản của người dùng tại Mỹ, có hiệu lực từ ngày 23 tháng 1 năm 2025. Điều khoản sử dụng của KuCoin xếp Mỹ, kể cả các vùng lãnh thổ của Mỹ, vào danh sách khu vực bị hạn chế.",
    },
    {
      title: "Thêm nhiều quốc gia bị hạn chế",
      text: "Điều khoản sử dụng (cập nhật ngày 29 tháng 10 năm 2026) còn liệt kê Singapore, Trung Quốc đại lục và Hồng Kông, Malaysia, Kazakhstan, Uzbekistan, Nga, Belarus, Pháp, Hà Lan và các tỉnh Ontario và British Columbia của Canada.",
    },
    {
      title: "Thị trường Futures nhỏ hơn",
      text: "Khối lượng Futures của KuCoin thấp hơn năm sàn dẫn đầu trên bảng xếp hạng phái sinh của CoinMarketCap. Chúng tôi không đo chênh lệch giá (spread) hay độ sâu sổ lệnh.",
    },
    {
      title: "Phí cao hơn với token nhỏ",
      text: "Mức phí Spot tiêu chuẩn 0,10% chỉ áp dụng cho token loại A. Token loại B có phí 0,20%, token loại C 0,30%, và taker Futures trả 0,06%.",
    },
    {
      title: "Không còn quyền chọn",
      text: "Ngày 24 tháng 12 năm 2025, KuCoin thông báo sẽ ngừng dịch vụ giao dịch quyền chọn (Options); điểm truy cập trên web và ứng dụng đóng ngày 15 tháng 1 năm 2026.",
    },
    {
      title: "Vụ hack năm 2020",
      text: "Năm 2020, một vụ hack ảnh hưởng đến khoảng 285 triệu USD. KuCoin cho biết sàn và quỹ bảo hiểm của sàn đã bù đắp khoảng 45,55 triệu USD không thu hồi được và không người dùng nào bị thiệt hại.",
    },
  ],
  stayIf: [
    "Bạn dùng bot giao dịch miễn phí của KuCoin và bot đáp ứng đúng nhu cầu",
    "Bạn nắm giữ KCS – trả phí bằng KCS được giảm 20% phí Spot và Margin",
    "Bạn sống ngoài EU, tại một quốc gia mà KuCoin không hạn chế – theo KuCoin, không có gì thay đổi với bạn",
  ],
  faqs: [
    {
      q: "Người dùng ở Mỹ còn giao dịch được trên KuCoin không?",
      a: "Không. Điều khoản sử dụng của KuCoin xếp Mỹ, kể cả các vùng lãnh thổ của Mỹ, vào danh sách khu vực bị hạn chế, và KuCoin đã đóng tài khoản của người dùng tại Mỹ, có hiệu lực từ ngày 23 tháng 1 năm 2025. Bảng quốc gia trên trang này cho biết từng sàn thay thế áp dụng gì với Mỹ.",
    },
    {
      q: "KuCoin còn giao dịch quyền chọn không?",
      a: "Không. Ngày 24 tháng 12 năm 2025, KuCoin thông báo sẽ ngừng dịch vụ giao dịch quyền chọn, và điểm truy cập trên web và ứng dụng đã đóng ngày 15 tháng 1 năm 2026.",
    },
    {
      q: "KuCoin EU có phải là KuCoin không?",
      a: "Không. KuCoin EU Exchange GmbH tại Vienna là một công ty riêng, có giấy phép MiCAR và trang web riêng là kucoin.eu. Từ ngày 4 tháng 2 năm 2026, công ty không còn cung cấp dịch vụ giao dịch và không nhận khách hàng mới, và Cơ quan Giám sát Thị trường Tài chính Áo đã cấm công ty tiếp tục kinh doanh. Khách hàng vẫn có thể rút tài sản. Lệnh cấm giao dịch của EU nhắm vào KuCoin Global, không phải KuCoin EU.",
    },
    {
      q: "Lệnh cấm KuCoin của EU áp dụng tại những quốc gia nào?",
      a: "Tất cả các nước thành viên EU. Lệnh cấm có hiệu lực từ ngày 18 tháng 12 năm 2026 và áp dụng cả với công dân EU và công ty EU ở nơi khác. Theo KuCoin, không có gì thay đổi với người dùng ngoài EU, nhưng Singapore, Hồng Kông, Mỹ và một số quốc gia khác vẫn bị hạn chế theo Điều khoản sử dụng của sàn.",
    },
  ],
  reserves: "BTC 118%, ETH 117%, USDT 108%, USDC 136% (dữ liệu ngày 30 tháng 11 năm 2026)",
  fund: "",
  featureNotes: {
    copyTrading: "Copy trading Futures trên hợp đồng vĩnh cửu USDT",
    tradingBots: "Bot miễn phí, gồm Spot Grid và DCA",
    options: "Giao dịch quyền chọn đã đóng ngày 15 tháng 1 năm 2026",
    demoTrading: "",
    margin: "Margin Spot, 10x với BTC/USDT",
    p2p: "Chợ P2P để mua USDT bằng đồng tiền địa phương",
    fiat: "Thẻ Visa và Mastercard, Apple Pay và chuyển khoản ngân hàng",
    earn: "KuCoin Earn, gồm tiết kiệm linh hoạt và đầu tư kép",
    launchpad: "Đợt bán token Spotlight và GemPool",
    web3Wallet: "KuCoin Web3 Wallet, đa chuỗi và tự lưu ký",
    card: "KuCard: Mastercard tại Úc; thẻ Visa cho EEA thuộc KuCoin EU, công ty đã tạm ngừng dịch vụ giao dịch",
  },
  countryNotes: {
    ca: "bị hạn chế tại Ontario và British Columbia",
    de: "EU cấm giao dịch từ ngày 18 tháng 12 năm 2026",
    fr: "EU cấm giao dịch từ ngày 18 tháng 12 năm 2026",
    nl: "EU cấm giao dịch từ ngày 18 tháng 12 năm 2026",
    es: "EU cấm giao dịch từ ngày 18 tháng 12 năm 2026",
    it: "EU cấm giao dịch từ ngày 18 tháng 12 năm 2026",
    au: "KuCoin AU",
    ae: "cơ quan quản lý của Dubai phạt KuCoin vào tháng 6 năm 2026 vì hoạt động không có giấy phép",
  },
  regional:
    "KuCoin EU Exchange GmbH tại Vienna (kucoin.eu) có giấy phép MiCAR, nhưng không còn cung cấp dịch vụ giao dịch từ ngày 4 tháng 2 năm 2026, và FMA của Áo đã cấm công ty tiếp tục kinh doanh. KuCoin AU (Axis One Markets Pty Ltd, đăng ký với AUSTRAC) phục vụ Úc, KuCoin Thailand hoạt động trên kucoin.th, còn người cư trú tại Brazil chịu điều khoản riêng của KuCoin Brasil.",
  mica: "KuCoin EU Exchange GmbH, Vienna – có giấy phép, nhưng FMA của Áo đã cấm công ty kinh doanh (tháng 12 năm 2026)",
  sourceLabels: [
    "KuCoin: Copy trading Futures",
    "KuCoin: Bot giao dịch (giao dịch chiến lược)",
    "KuCoin: Thông báo ngừng giao dịch quyền chọn",
    "KuCoin: Giao dịch Margin",
    "KuCoin: Giao dịch P2P",
    "KuCoin: Mua tiền mã hóa bằng thẻ hoặc chuyển khoản ngân hàng",
    "KuCoin: Earn",
    "KuCoin: Launchpad Spotlight",
    "KuCoin: Ví Web3",
    "KuCoin: KuCard",
    "KuCoin EU: Điều khoản chung",
    "VARA: Thông báo xử phạt Peken Global Limited (KuCoin)",
    "KuCoin AU",
  ],
};
