import type { Locale } from "@/app/i18n";

export const UBER_EATS_URL =
  "https://www.ubereats.com/jp/store/%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E3%81%AB%E3%81%84%E3%82%80%E3%82%89%E6%9C%AC%E5%BA%97-tonkatsu-niimura-honten/ZbTMpqvuTa2ox_kYJZ9XKQ?srsltid=AY6E963gTW-PLhSROxa9jPxgTNQtahVM3NsYlcJIpKXVEYXaXXq8FqFv";

export const DEMAE_CAN_URL = "https://demae-can.com/shop/menu/3050807";

export type WayItem = readonly [code: string, title: string, text: string];
export type ReheatStepItem = readonly [title: string, text: string];

export type DeliveryContent = {
  eyebrow: string;
  title: string;
  lead: string;
  nav: readonly [string, string];
  enjoyTag: string;
  enjoyTitle: string;
  enjoyLead: string;
  pigEnjoyBubble: string;
  ways: readonly WayItem[];
  reheatTag: string;
  reheatTitle: string;
  reheatLead: string;
  pigReheatBubble: string;
  reheatSteps: readonly ReheatStepItem[];
  timerTitle: string;
  timerText: string;
  presets: readonly { label: string; seconds: number }[];
  start: string;
  pause: string;
  reset: string;
  finished: string;
  note: string;
  orderTag: string;
  orderTitle: string;
  orderText: string;
  uber: string;
  demae: string;
  home: string;
  min: string;
  sec: string;
};

export const DELIVERY_CONTENT: Record<Locale, DeliveryContent> = {
  ja: {
    eyebrow: "NIIMURA FOOD GUIDE",
    title: "冷めても美味しい、温め直しと楽しみ方。",
    lead: "お早めにお召し上がりください。冷めた時は軽くアルミホイルで巻き、電子レンジよりもトースターで5〜7分がおすすめです。",
    nav: ["食べ方", "温め直し"],
    enjoyTag: "OVEN METHOD & ENJOY",
    enjoyTitle: "にいむらのとんかつが美味しい理由",
    enjoyLead:
      "独自の【オーブン製法】とキャベツの組み合わせで、余分な油を抑えながら美味しく楽しめます。",
    pigEnjoyBubble: "まずは一口そのまま♪",
    ways: [
      [
        "01",
        "まず始めに、油で揚げ色がつくまで揚げます",
        "衣に香ばしい揚げ色がつくまで油で揚げます。",
      ],
      [
        "02",
        "次に、フライパンに移します",
        "揚げ色がついたらフライパンへ移します。",
      ],
      [
        "03",
        "そして、オーブンに入れ火を内側まで入れます",
        "オーブンで加熱し、中心・内側まで火を通します。",
      ],
      [
        "04",
        "すると、衣に染み込んだ油が切れます",
        "オーブン調理により、衣に染み込んだ余分な油が切れます。",
      ],
      [
        "05",
        "余分な油が切れ、キャベツとも相性抜群",
        "オーブンで焼くことで余分な油が切れ、健康が気になる方にも好評。付け合わせキャベツには油を分解する成分が含まれています。",
      ],
    ],
    reheatTag: "REHEAT GUIDE",
    reheatTitle: "冷めてしまった時の美味しい温め直し方",
    reheatLead:
      "お早めにお召し上がりください！もし冷めてしまったら、軽くアルミホイルで巻いて、電子レンジよりもトースターで5〜7分温めると美味しくお召し上がりいただけます。",
    pigReheatBubble: "トースターで5〜7分だよ！",
    reheatSteps: [
      [
        "お早めにお召し上がりください",
        "できたての風味と食感を楽しむため、できるだけ早めにお召し上がりください。",
      ],
      [
        "軽くアルミホイルで巻く",
        "冷めてしまった場合は、とんかつを軽くアルミホイルでふんわり巻きます。",
      ],
      [
        "トースターで5〜7分温める",
        "電子レンジよりも、トースターで5〜7分温めると美味しくお召し上がりいただけます。",
      ],
    ],
    timerTitle: "トースター温めタイマー",
    timerText:
      "電子レンジよりもトースターで5〜7分が目安です。途中で焼き加減を確認してください。",
    presets: [
      { label: "5分（短め）", seconds: 3 },
      { label: "6分（目安）", seconds: 360 },
      { label: "7分（しっかり）", seconds: 420 },
    ],
    start: "スタート",
    pause: "一時停止",
    reset: "リセット",
    finished: "5〜7分の温め時間が終了しました。熱々をお召し上がりください。",
    note: "お早めにお召し上がりください。冷めた際は軽くアルミホイルで巻き、電子レンジよりもトースターで5〜7分温めるのがおすすめです。",
    orderTag: "DELIVERY & TAKEOUT",
    orderTitle: "ご自宅でも、にいむらの味を。",
    orderText: "本店・大久保店・西新宿店のデリバリーはこちらから。",
    uber: "Uber Eats",
    demae: "出前館",
    home: "トップへ戻る",
    min: "分",
    sec: "秒",
  },
  en: {
    eyebrow: "NIIMURA FOOD GUIDE",
    title: "Best enjoyed fresh—or reheated right.",
    lead: "Please enjoy as soon as possible. If cooled, loosely wrap in aluminum foil and heat in a toaster oven for 5–7 minutes instead of a microwave.",
    nav: ["Oven method", "Reheat"],
    enjoyTag: "OVEN METHOD & ENJOY",
    enjoyTitle: "Why Niimura Tonkatsu tastes so good",
    enjoyLead:
      "Our 5-step Oven Method drains excess oil from the crust, and the side cabbage helps break down fats.",
    pigEnjoyBubble: "Light & crisp!",
    ways: [
      [
        "01",
        "Fry in oil until golden color forms",
        "Start by frying in oil until a crisp golden-brown color develops.",
      ],
      [
        "02",
        "Transfer to a frying pan",
        "Next, transfer the tonkatsu to a frying pan.",
      ],
      [
        "03",
        "Bake in the oven to cook through to the center",
        "Place in the oven to cook heat all the way through to the inside.",
      ],
      [
        "04",
        "Excess oil absorbed in the crust drains out",
        "Oven baking releases oil that soaked into the breading.",
      ],
      [
        "05",
        "Excess oil drained & paired with cabbage",
        "Baking drains excess oil to keep intake lighter even if you watch your health, while the side cabbage contains ingredients that help break down oil.",
      ],
    ],
    reheatTag: "REHEAT GUIDE",
    reheatTitle: "How to reheat cooled tonkatsu",
    reheatLead:
      "Please enjoy as soon as possible! If it has cooled down, loosely wrap in aluminum foil and heat in a toaster oven for 5–7 minutes rather than using a microwave.",
    pigReheatBubble: "5–7 mins in toaster!",
    reheatSteps: [
      [
        "Enjoy as soon as possible",
        "Best eaten right away while fresh and crisp.",
      ],
      [
        "Loosely wrap in aluminum foil",
        "If it has cooled down, wrap the tonkatsu lightly in aluminum foil.",
      ],
      [
        "Heat in a toaster oven for 5–7 minutes",
        "Using a toaster oven for 5–7 minutes is recommended over a microwave for delicious results.",
      ],
    ],
    timerTitle: "Toaster reheat timer",
    timerText:
      "5–7 minutes in a toaster oven is recommended over a microwave. Check progress along the way.",
    presets: [
      { label: "5m (Light)", seconds: 300 },
      { label: "6m (Guide)", seconds: 360 },
      { label: "7m (Thorough)", seconds: 420 },
    ],
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    finished: "5–7 minute heating complete. Enjoy while warm!",
    note: "Please enjoy soon. If cooled, loosely wrap in aluminum foil and heat in a toaster oven for 5–7 minutes instead of using a microwave.",
    orderTag: "DELIVERY & TAKEOUT",
    orderTitle: "Niimura tonkatsu at home.",
    orderText: "Order delivery for Honten, Okubo, or Nishi-Shinjuku.",
    uber: "Uber Eats",
    demae: "Demae-can",
    home: "Back to home",
    min: "m",
    sec: "s",
  },
  vi: {
    eyebrow: "NIIMURA FOOD GUIDE",
    title: "Thưởng thức ngon nhất — hoặc hâm nóng chuẩn quán.",
    lead: "Nên thưởng thức sớm! Nếu bị nguội, bọc nhẹ giấy bạc và hâm bằng lò toaster 5–7 phút sẽ ngon hơn dùng lò vi sóng.",
    nav: ["Bí quyết quán", "Hâm nóng"],
    enjoyTag: "PHƯƠNG PHÁP LÒ NƯỚNG",
    enjoyTitle: "Vì sao Tonkatsu Niimura ngon & ít dầu?",
    enjoyLead:
      "Quy trình 5 bước【Chế biến bằng lò nướng】giúp tách bớt dầu thừa, ăn kèm bắp cải hỗ trợ phân giải chất béo.",
    pigEnjoyBubble: "Ít ngấy, giòn ngon!",
    ways: [
      [
        "01",
        "Đầu tiên, chiên dầu đến khi lên màu vàng",
        "Chiên trong dầu cho đến khi lớp vỏ lên màu vàng đẹp.",
      ],
      [
        "02",
        "Tiếp theo, chuyển sang chảo",
        "Sau đó chuyển miếng thịt sang chảo.",
      ],
      [
        "03",
        "Cho vào lò nướng để làm chín tới bên trong",
        "Đưa vào lò nướng để nhiệt làm chín sâu đến tận phần bên trong.",
      ],
      [
        "04",
        "Dầu ngấm trong lớp vỏ được tách ra ngoài",
        "Nhờ vậy phần dầu ngấm trong lớp áo bột sẽ được tách thoát ra ngoài.",
      ],
      [
        "05",
        "Tách sạch dầu thừa & ăn kèm bắp cải",
        "Nướng bằng lò giúp loại bỏ dầu thừa để giảm lượng dầu nạp vào cơ thể ngay cả khi bạn quan tâm sức khỏe, thêm bắp cải ăn kèm chứa thành phần hỗ trợ phân giải dầu.",
      ],
    ],
    reheatTag: "HƯỚNG DẪN HÂM NÓNG",
    reheatTitle: "Cách hâm nóng khi tonkatsu bị nguội",
    reheatLead:
      "Hãy thưởng thức sớm nhé! Nếu lỡ bị nguội, bọc nhẹ bằng giấy bạc và hâm bằng lò toaster 5–7 phút sẽ ngon hơn lò vi sóng.",
    pigReheatBubble: "Toaster 5–7 phút nhé!",
    reheatSteps: [
      [
        "Thưởng thức càng sớm càng ngon",
        "Nên ăn ngay để cảm nhận trọn vẹn độ ngon lúc mới giao.",
      ],
      [
        "Bọc nhẹ bằng giấy bạc",
        "Nếu món bị nguội, hãy bọc nhẹ miếng tonkatsu bằng giấy bạc.",
      ],
      [
        "Hâm bằng lò toaster 5–7 phút",
        "Hâm bằng lò toaster trong 5–7 phút sẽ ngon hơn so với dùng lò vi sóng.",
      ],
    ],
    timerTitle: "Đồng hồ hâm nóng toaster",
    timerText:
      "Khuyên dùng lò toaster trong 5–7 phút thay vì lò vi sóng; kiểm tra thêm trong lúc hâm.",
    presets: [
      { label: "5 phút (Nhẹ)", seconds: 300 },
      { label: "6 phút (Mốc chuẩn)", seconds: 360 },
      { label: "7 phút (Kỹ)", seconds: 420 },
    ],
    start: "Bắt đầu",
    pause: "Tạm dừng",
    reset: "Đặt lại",
    finished: "Đã hết 5–7 phút hâm nóng. Mời bạn thưởng thức khi còn nóng!",
    note: "Nên thưởng thức sớm. Nếu nguội, bọc nhẹ giấy bạc và hâm bằng lò toaster 5–7 phút thay vì lò vi sóng.",
    orderTag: "DELIVERY & TAKEOUT",
    orderTitle: "Thưởng thức Niimura tại nhà.",
    orderText: "Đặt giao hàng qua ứng dụng đối tác của quán.",
    uber: "Uber Eats",
    demae: "Demae-can",
    home: "Về trang chủ",
    min: "ph",
    sec: "gi",
  },
  zh: {
    eyebrow: "NIIMURA FOOD GUIDE",
    title: "趁早享用最美味，变凉后也能轻松复热。",
    lead: "请尽早享用！若变凉，请用铝箔纸轻包，放入烤箱加热 5～7 分钟（比微波炉更美味）。",
    nav: ["烤箱制法", "复热方法"],
    enjoyTag: "OVEN METHOD & ENJOY",
    enjoyTitle: "新村炸猪排美味的秘密",
    enjoyLead:
      "独创【烤箱制法】5步沥出多余油脂，搭配卷心菜更有助于分解油脂。",
    pigEnjoyBubble: "清爽少油腻！",
    ways: [
      [
        "01",
        "首先，用油炸至出现炸色",
        "先在油中炸至表面呈现漂亮的炸色。",
      ],
      [
        "02",
        "接着，移至平底锅中",
        "上色后移入平底锅。",
      ],
      [
        "03",
        "然后，放入烤箱让热量传至内部",
        "放入烤箱烘烤，使热量渗透到内部。",
      ],
      [
        "04",
        "这样，渗入面衣的油脂就会沥出",
        "通过烤箱加热，渗入面衣中的多余油脂会被逼出。",
      ],
      [
        "05",
        "沥出多余油脂，搭配卷心菜更清爽",
        "烤箱烘烤可沥出多余油脂，注重健康的人也能减少油脂摄入；配菜卷心菜还含有分解油脂的成分。",
      ],
    ],
    reheatTag: "REHEAT GUIDE",
    reheatTitle: "炸猪排变凉后的美味加热法",
    reheatLead:
      "请尽早享用！如果变凉了，用铝箔纸轻轻包好，放入烤箱加热 5～7 分钟，比微波炉更美味。",
    pigReheatBubble: "烤箱加热 5～7 分钟！",
    reheatSteps: [
      [
        "请尽早享用",
        "建议尽快享用，品味现做般的口感。",
      ],
      [
        "用铝箔纸轻轻包裹",
        "若猪排变凉，请用铝箔纸轻轻包裹。",
      ],
      [
        "用烤箱加热 5～7 分钟",
        "比起微波炉，放入烤箱加热 5～7 分钟会更加美味。",
      ],
    ],
    timerTitle: "烤箱复热计时器",
    timerText:
      "推荐用烤箱加热 5～7 分钟（优于微波炉），加热途中请注意查看。",
    presets: [
      { label: "5分钟（较短）", seconds: 300 },
      { label: "6分钟（参考）", seconds: 360 },
      { label: "7分钟（较久）", seconds: 420 },
    ],
    start: "开始",
    pause: "暂停",
    reset: "重置",
    finished: "5～7 分钟加热完成，请趁热享用！",
    note: "请尽早享用。若变凉，请用铝箔纸轻包，放入烤箱加热 5～7 分钟（优于微波炉）。",
    orderTag: "DELIVERY & TAKEOUT",
    orderTitle: "在家也能品尝新村美味。",
    orderText: "支持本店、大久保店、西新宿店外卖配送。",
    uber: "Uber Eats",
    demae: "出前館",
    home: "返回首页",
    min: "分",
    sec: "秒",
  },
  ko: {
    eyebrow: "NIIMURA FOOD GUIDE",
    title: "빠르게 즐기거나, 식었을 땐 바삭하게 데워 드세요.",
    lead: "가급적 빨리 드세요! 식었다면 알루미늄 포일로 가볍게 감싸 전자레인지보다 토스터로 5~7분 데우면 맛있습니다.",
    nav: ["오븐 제법", "다시 데우기"],
    enjoyTag: "OVEN METHOD & ENJOY",
    enjoyTitle: "니이무라 돈카츠가 맛있는 이유",
    enjoyLead:
      "독자적인【오븐 제법】5단계로 기름기를 빼고, 곁들인 양배추로 기름기 분해까지 고려했습니다.",
    pigEnjoyBubble: "담백하고 바삭하게!",
    ways: [
      [
        "01",
        "먼저 기름에서 튀김색이 날 때까지 튀깁니다",
        "기름에서 노릇한 튀김색이 날 때까지 튀깁니다.",
      ],
      [
        "02",
        "다음으로 프라이팬으로 옮깁니다",
        "튀김색이 나면 프라이팬으로 옮깁니다.",
      ],
      [
        "03",
        "오븐에 넣어 속 안쪽까지 열을 가합니다",
        "오븐에 넣어 안쪽까지 열이 들어가게 합니다.",
      ],
      [
        "04",
        "그러면 튀김옷에 스며든 기름이 빠집니다",
        "오븐 조리 과정을 통해 튀김옷에 스며든 기름이 빠집니다.",
      ],
      [
        "05",
        "여분의 기름 제거 & 양배추와 함께",
        "오븐으로 구워 여분의 기름이 빠지므로 건강을 신경 쓰는 분들도 기름 섭취를 줄일 수 있으며, 곁들임 양배추에는 기름을 분해하는 성분이 들어 있습니다.",
      ],
    ],
    reheatTag: "REHEAT GUIDE",
    reheatTitle: "식었을 때 맛있게 다시 데우는 법",
    reheatLead:
      "가급적 빨리 드세요! 혹시 식었다면 알루미늄 포일로 가볍게 감싸 전자레인지보다 토스터로 5~7분 데우면 맛있게 드실 수 있습니다.",
    pigReheatBubble: "토스터로 5~7분!",
    reheatSteps: [
      [
        "가급적 빨리 드세요",
        "가장 맛있을 때 바로 드시는 것을 권해드립니다.",
      ],
      [
        "알루미늄 포일로 가볍게 감싸기",
        "식었다면 돈카츠를 알루미늄 포일로 가볍게 감싸주세요.",
      ],
      [
        "토스터로 5~7분 데우기",
        "전자레인지보다 토스터로 5~7분 데우면 더 맛있게 즐길 수 있습니다.",
      ],
    ],
    timerTitle: "토스터 재가열 타이머",
    timerText:
      "전자레인지보다 토스터로 5~7분이 권장 시간입니다. 중간에 상태를 확인해 주세요.",
    presets: [
      { label: "5분 (가볍게)", seconds: 300 },
      { label: "6분 (권장)", seconds: 360 },
      { label: "7분 (넉넉히)", seconds: 420 },
    ],
    start: "시작",
    pause: "일시정지",
    reset: "초기화",
    finished: "5~7분 데우기가 끝났습니다. 맛있게 드세요!",
    note: "가급적 빨리 드세요. 식었을 때는 알루미늄 포일로 가볍게 감싸 전자레인지보다 토스터로 5~7분 데우는 것이 좋습니다.",
    orderTag: "DELIVERY & TAKEOUT",
    orderTitle: "집에서도 니무라 돈카츠를.",
    orderText: "배달 앱에서 본점·오쿠보점·니시신주쿠점을 확인해 보세요.",
    uber: "Uber Eats",
    demae: "Demae-can",
    home: "홈으로",
    min: "분",
    sec: "초",
  },
};

