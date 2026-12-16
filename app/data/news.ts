
import type { Locale } from "../i18n";

type LocalizedText = Record<Locale, string>;
type LocalizedContent = Record<Locale, string>;

export type NewsItem = {
  date: string;
  slug: string;
  image?: string;
  title: LocalizedText;
  category: LocalizedText;
  content: LocalizedContent;
};

const categoryMenu: LocalizedText = {
  ja: "おすすめ",
  en: "Recommended",
  vi: "Đề xuất",
  zh: "推荐",
  ko: "추천",
};

const categoryNotice: LocalizedText = {
  ja: "お知らせ",
  en: "News",
  vi: "Thông báo",
  zh: "资讯",
  ko: "소식",
};

export const news: NewsItem[] = [
  // ==========================================
  // 2026.12.16 - Shinjuku Kabukicho Lunch
  // ==========================================
  {
    date: "2026.12.16",
    slug: "shinjuku-kabukicho-december-lunch",
    image: "/images/news/image5.webp",
    title: {
      ja: "新宿　歌舞伎町　ランチをお探しの方へ",
      en: "Looking for Lunch in Shinjuku Kabukicho?",
      vi: "Bạn đang tìm địa điểm ăn trưa tại Kabukicho, Shinjuku?",
      zh: "正在寻找新宿歌舞伎町的午餐好去处？",
      ko: "신주쿠 가부키초에서 점심 식사를 찾고 계신가요?",
    },
    category: categoryMenu,
    content: {
      ja: `新宿・歌舞伎町でランチをお探しなら、とんかつ にいむら 本店へ。

寒い12月は、揚げたてのジューシーなとんかつで元気をチャージしませんか。

サクサクの衣と、旨みが詰まったお肉のバランスをお楽しみいただけます。

鹿児島産黒豚のとんかつやカツカレー、またいろいろなメニューもご用意しています。

黒豚ならではの歯切れの良さやほどよい柔らかさ、甘みも魅力です。

12月のランチに、ぜひお立ち寄りください。`,

      en: `If you are looking for lunch in Shinjuku or Kabukicho, visit Tonkatsu Niimura Main Restaurant.

During the chilly month of December, why not recharge with freshly fried, juicy tonkatsu?

Enjoy the perfect balance of crispy golden breadcrumbs and flavorful, tender pork.

We offer a variety of dishes, including tonkatsu made with premium Kagoshima Kurobuta black pork and our delicious katsu curry.

Kagoshima Kurobuta is especially loved for its pleasant texture, tender bite, and naturally sweet flavor.

When you are in Shinjuku this December, please stop by and enjoy lunch with us.`,

      vi: `Nếu bạn đang tìm địa điểm ăn trưa tại Shinjuku hoặc Kabukicho, hãy ghé thăm nhà hàng Tonkatsu Niimura Main Store.

Trong những ngày tháng 12 se lạnh, còn gì tuyệt vời hơn việc nạp lại năng lượng với món Tonkatsu vừa chiên nóng hổi, giòn rụm và mọng nước?

Hãy thưởng thức sự kết hợp hài hòa giữa lớp vỏ chiên vàng giòn và phần thịt heo mềm ngọt, đậm đà hương vị.

Nhà hàng phục vụ nhiều món hấp dẫn như Tonkatsu từ thịt heo đen Kurobuta nổi tiếng của Kagoshima, cà ri thịt heo chiên cùng nhiều lựa chọn khác.

Thịt heo Kurobuta đặc biệt được yêu thích nhờ kết cấu thịt săn chắc vừa phải, độ mềm dễ ăn và vị ngọt tự nhiên đặc trưng.

Nếu có dịp đến Shinjuku trong tháng 12, hãy ghé Niimura và thưởng thức bữa trưa cùng chúng tôi nhé.`,

      zh: `如果您正在新宿或歌舞伎町寻找午餐好去处，欢迎光临炸猪排新村总店。

在寒冷的12月，不妨来一份刚刚炸好的多汁炸猪排，为身体补充满满活力。

酥脆金黄的外衣与鲜嫩多汁、香味浓郁的猪肉完美融合，带来丰富的味觉享受。

本店提供多种美味料理，包括采用鹿儿岛产黑猪肉制作的炸猪排、炸猪排咖喱饭以及其他丰富菜品。

鹿儿岛黑猪肉以口感细腻、软嫩适中以及天然甘甜的风味而深受喜爱。

12月来到新宿时，欢迎来新村总店享用一顿美味的午餐。`,

      ko: `신주쿠 또는 가부키초에서 점심 식사 장소를 찾고 계신다면 돈카츠 니이무라 본점에 방문해 주세요.

쌀쌀한 12월, 갓 튀겨낸 촉촉하고 육즙 가득한 돈카츠로 활력을 충전해 보시는 건 어떨까요?

바삭한 튀김옷과 깊은 풍미가 살아 있는 부드러운 돼지고기의 완벽한 조화를 즐기실 수 있습니다.

가고시마산 흑돼지 돈카츠와 카츠카레를 비롯해 다양한 메뉴를 준비하고 있습니다.

가고시마 흑돼지는 특유의 좋은 식감과 적당한 부드러움, 자연스러운 단맛이 매력입니다.

12월 신주쿠에 방문하신다면 꼭 니이무라 본점에 들러 맛있는 점심을 즐겨 보세요.`,
    },
  },

  // ==========================================
  // 2026.11.29 - Signature Katsudon
  // ==========================================
  {
    date: "2026.11.29",
    slug: "niimura-special-katsudon",
    image: "/images/news/image1.webp",
    title: {
      ja: "秘伝の甘辛ダレが決め手！とんかつ にいむら本店の絶品かつ丼",
      en: "Discover Niimura's Signature Katsudon",
      vi: "Thưởng thức Katsudon đặc biệt với nước sốt bí truyền của Niimura",
      zh: "秘制甘甜酱汁的绝妙搭配！品尝新村本店特色炸猪排盖饭",
      ko: "비법 달콤짭짤 소스가 매력적인 니이무라 본점의 가츠동",
    },
    category: categoryMenu,
    content: {
      ja: `新宿・歌舞伎町でランチをお探しなら、とんかつ にいむら 本店へ！

おすすめは、お店自慢の「かつ丼」。

揚げたてサクサクのとんかつに、秘伝の甘辛いタレとふんわり卵が絶妙に絡みます。

出汁の旨みがしっかり染み込んだご飯と一緒に頬張れば、満足感もたっぷり。

とんかつ専門店ならではのこだわりが詰まった一杯です。

初めてご来店の方にもぜひ味わっていただきたいおすすめメニュー。

新宿でおいしいランチを楽しみたい方は、ぜひ一度ご賞味ください！`,

      en: `If you are looking for lunch in Shinjuku or Kabukicho, come and visit Tonkatsu Niimura Main Restaurant!

Our recommendation is our popular signature dish, Katsudon.

Freshly fried, crispy tonkatsu is beautifully coated with our secret sweet-and-savory sauce and topped with soft, fluffy egg.

Served over rice infused with the rich flavor of Japanese dashi broth, every bite is satisfying and full of flavor.

This is a special dish that reflects the dedication and craftsmanship of a restaurant specializing in tonkatsu.

It is one of our recommended dishes, especially for first-time visitors.

If you would like to enjoy a delicious lunch in Shinjuku, please come and give it a try!`,

      vi: `Nếu bạn đang tìm địa điểm ăn trưa tại Shinjuku hoặc Kabukicho, hãy ghé thăm nhà hàng Tonkatsu Niimura Main Store!

Món ăn chúng tôi đặc biệt muốn giới thiệu chính là Katsudon – cơm phủ thịt heo chiên trứng nổi tiếng của nhà hàng.

Miếng Tonkatsu vừa chiên nóng giòn được kết hợp hoàn hảo với nước sốt bí truyền có vị ngọt mặn hài hòa và lớp trứng mềm mịn.

Khi thưởng thức cùng cơm thấm đẫm vị ngọt đậm đà của nước dùng Dashi Nhật Bản, bạn sẽ cảm nhận được hương vị trọn vẹn và đầy thỏa mãn.

Đây là món ăn thể hiện sự tỉ mỉ và tâm huyết của một nhà hàng chuyên về Tonkatsu.

Chúng tôi đặc biệt khuyến khích những khách lần đầu ghé thăm hãy thử món ăn đặc trưng này.

Nếu muốn thưởng thức bữa trưa ngon miệng tại Shinjuku, đừng bỏ lỡ Katsudon của Niimura nhé!`,

      zh: `如果您正在新宿或歌舞伎町寻找午餐，欢迎光临炸猪排新村总店！

本店特别推荐招牌料理——炸猪排盖饭（Katsudon）。

刚刚炸好的酥脆猪排，搭配秘制甘甜咸香酱汁，再铺上柔软蓬松的鸡蛋，味道层次丰富。

与充分吸收日式高汤鲜味的米饭一起享用，每一口都令人满足。

这道料理凝聚了专业炸猪排餐厅对食材与制作工艺的用心。

即使是第一次光临的客人，也非常值得一试。

如果您想在新宿享受美味的午餐，欢迎来品尝新村的招牌炸猪排盖饭！`,

      ko: `신주쿠 또는 가부키초에서 점심 식사를 찾고 계신다면 돈카츠 니이무라 본점에 방문해 주세요!

저희가 추천하는 메뉴는 자랑스러운 대표 요리인 가츠동입니다.

갓 튀겨 바삭한 돈카츠에 비법 달콤짭짤 소스와 부드럽고 폭신한 달걀이 어우러져 환상적인 맛을 선사합니다.

일본식 다시 육수의 깊은 풍미가 배어든 밥과 함께 먹으면 더욱 풍성하고 만족스러운 한 끼를 즐기실 수 있습니다.

돈카츠 전문점만의 정성과 노하우가 담긴 특별한 메뉴입니다.

처음 방문하시는 고객님께도 꼭 추천해 드리고 싶은 요리입니다.

신주쿠에서 맛있는 점심을 즐기고 싶으시다면 꼭 한 번 맛보세요!`,
    },
  },

  // ==========================================
  // 2026.11.03 - Ginger Pork Lunch
  // ==========================================
  {
    date: "2026.11.03",
    slug: "ginger-pork-lunch-set",
    image: "/images/news/image2.webp",
    title: {
      ja: "今日のランチはこれ！ボリューム満点の生姜焼き定食",
      en: "Today's Lunch: Hearty Ginger Pork Set",
      vi: "Gợi ý bữa trưa: Set thịt heo gừng đầy đặn",
      zh: "今天午餐就选它！分量十足的姜汁烧肉套餐",
      ko: "오늘의 점심 추천! 푸짐한 생강구이 정식",
    },
    category: categoryMenu,
    content: {
      ja: `新宿歌舞伎町のとんかつ にいむら 本店では、11月も皆さまのお越しを心よりお待ちしております。

60年以上の歴史を誇る当店では、数量限定の鹿児島産黒豚のとんかつや、サクサクの衣と旨みのある肉が自慢です。

特に、黒豚のとんかつは、その軽やかな脂肪と甘み、歯切れの良い食感がやみつきになること間違いなし！

他にも、ジュワッと焼き上げた豚肉に、秘伝のタレが絡む「生姜焼き定食」も大変人気です。

ひと口食べれば、ご飯との相性の良さに思わず箸が進みます。

ランチにぴったりな一品を、この機会にぜひご賞味ください。

新宿で美味しいとんかつを楽しむなら、ぜひとんかつ にいむら 本店へ！`,

      en: `At Tonkatsu Niimura Main Restaurant in Shinjuku Kabukicho, we warmly welcome you throughout November.

With a history of more than 60 years, our restaurant takes pride in its carefully prepared tonkatsu, including our limited-quantity Kagoshima Kurobuta black pork, featuring crispy breadcrumbs and richly flavored meat.

Our Kurobuta tonkatsu is especially popular for its light, delicate fat, natural sweetness, and pleasantly firm texture that keeps you coming back for more.

Another popular choice is our Ginger Pork Set Meal, featuring juicy grilled pork coated in our special house sauce.

One bite is all it takes to appreciate how wonderfully the savory pork pairs with freshly cooked rice.

Please take this opportunity to enjoy one of our satisfying lunch recommendations.

If you are craving delicious tonkatsu in Shinjuku, we look forward to welcoming you to Tonkatsu Niimura Main Restaurant!`,

      vi: `Nhà hàng Tonkatsu Niimura Main Store tại Kabukicho, Shinjuku luôn hân hạnh chào đón quý khách trong suốt tháng 11.

Với hơn 60 năm lịch sử, chúng tôi tự hào phục vụ những món Tonkatsu được chế biến tỉ mỉ, đặc biệt là Tonkatsu từ thịt heo đen Kurobuta Kagoshima với số lượng giới hạn. Lớp vỏ chiên giòn kết hợp cùng phần thịt đậm đà tạo nên hương vị đặc trưng.

Tonkatsu Kurobuta đặc biệt hấp dẫn nhờ lớp mỡ thanh nhẹ, vị ngọt tự nhiên và kết cấu thịt săn chắc vừa phải, khiến thực khách khó quên.

Ngoài ra, Set thịt heo gừng cũng là một trong những món rất được yêu thích. Thịt heo được áp chảo nóng hổi và phủ đều nước sốt bí truyền của nhà hàng.

Chỉ cần thưởng thức một miếng, bạn sẽ cảm nhận được sự kết hợp tuyệt vời giữa thịt heo đậm vị và cơm nóng.

Đừng bỏ lỡ cơ hội thưởng thức món ăn hấp dẫn này trong bữa trưa của bạn.

Nếu muốn thưởng thức Tonkatsu ngon tại Shinjuku, hãy ghé thăm Tonkatsu Niimura Main Store nhé!`,

      zh: `位于新宿歌舞伎町的炸猪排新村总店，在11月也诚挚期待您的光临。

本店拥有60多年的历史，以用心制作的炸猪排而自豪，其中包括数量限定的鹿儿岛黑猪肉炸猪排。酥脆的外衣与鲜美多汁的肉质相得益彰。

特别是黑猪肉炸猪排，其脂肪口感清爽，带有自然甘甜，肉质富有弹性，令人回味无穷。

此外，淋上本店秘制酱汁、香气四溢的姜汁烧肉套餐也是非常受欢迎的选择。

只需品尝一口，就能感受到鲜香猪肉与热腾腾米饭之间的绝妙搭配。

欢迎趁此机会品尝这道非常适合午餐的美味料理。

如果您想在新宿享受美味的炸猪排，欢迎光临炸猪排新村总店！`,

      ko: `신주쿠 가부키초에 위치한 돈카츠 니이무라 본점은 11월에도 고객 여러분의 방문을 진심으로 기다리고 있습니다.

60년이 넘는 역사를 자랑하는 저희 매장은 바삭한 튀김옷과 깊은 풍미의 고기가 어우러진 돈카츠를 정성껏 준비합니다. 특히 수량 한정으로 제공되는 가고시마산 흑돼지 돈카츠가 자랑입니다.

흑돼지 돈카츠는 담백한 지방과 자연스러운 단맛, 씹는 맛이 좋은 식감으로 많은 사랑을 받고 있습니다.

또한 육즙 가득하게 구운 돼지고기에 비법 소스를 더한 생강구이 정식도 매우 인기 있는 메뉴입니다.

한입 맛보시면 고소하고 풍미 깊은 고기와 따뜻한 밥의 훌륭한 조화를 느끼실 수 있습니다.

이번 기회에 점심 메뉴로 딱 좋은 요리를 꼭 즐겨 보세요.

신주쿠에서 맛있는 돈카츠를 찾으신다면 돈카츠 니이무라 본점에 방문해 주세요!`,
    },
  },

  // ==========================================
  // 2026.10.02 - 60 Years of Tradition
  // ==========================================
  {
    date: "2026.10.02",
    slug: "over-60-years-tonkatsu-tradition",
    image: "/images/news/image3.webp",
    title: {
      ja: "新宿歌舞伎町で60年以上、とんかつ一筋",
      en: "Over 60 Years of Tonkatsu Tradition in Shinjuku",
      vi: "Hơn 60 năm gìn giữ nghệ thuật Tonkatsu tại Shinjuku",
      zh: "扎根新宿歌舞伎町60余年，专注日式炸猪排",
      ko: "신주쿠 가부키초에서 60년 넘게 이어온 돈카츠의 전통",
    },
    category: categoryNotice,
    content: {
      ja: `新宿歌舞伎町で60年以上、とんかつ一筋にお店を続けてきました。

数量限定の鹿児島産黒豚のとんかつは、脂がさっぱりとしていて、歯切れのよい食感と程よい甘みをお楽しみいただけます。

秘伝のタレとふんわり卵が絡むかつ丼もおすすめです。

サクサクの衣と肉の旨みのバランスを、ぜひ店内でお確かめください。`,

      en: `For more than 60 years, we have devoted ourselves to serving authentic tonkatsu in Shinjuku Kabukicho.

Our limited-quantity Kagoshima Kurobuta black pork tonkatsu features light, delicate fat, a pleasantly firm texture, and a naturally sweet flavor.

We also recommend our Katsudon, topped with soft, fluffy egg and our special secret sauce.

Come and experience the perfect balance of crispy breadcrumbs and the rich flavor of carefully selected pork at our restaurant.`,

      vi: `Trong hơn 60 năm qua, Tonkatsu Niimura đã luôn chuyên tâm gìn giữ và phục vụ món Tonkatsu truyền thống tại Kabukicho, Shinjuku.

Tonkatsu từ thịt heo đen Kurobuta Kagoshima được phục vụ với số lượng giới hạn. Thịt có lớp mỡ thanh nhẹ, kết cấu săn chắc dễ ăn và vị ngọt tự nhiên vừa phải.

Chúng tôi cũng đặc biệt giới thiệu món Katsudon với lớp trứng mềm mịn hòa quyện cùng nước sốt bí truyền.

Hãy ghé thăm nhà hàng và tự mình thưởng thức sự cân bằng tuyệt vời giữa lớp vỏ chiên giòn và vị ngọt đậm đà của thịt heo được tuyển chọn kỹ lưỡng.`,

      zh: `60多年来，我们始终专注于日式炸猪排，在新宿歌舞伎町坚持为顾客提供地道美味。

本店数量限定供应鹿儿岛黑猪肉炸猪排，其脂肪口感清爽，肉质富有弹性，并带有恰到好处的自然甘甜。

我们也特别推荐搭配秘制酱汁和柔软蓬松鸡蛋的炸猪排盖饭。

欢迎来到本店，亲自品尝酥脆外衣与精选猪肉浓郁鲜味之间的完美平衡。`,

      ko: `저희 돈카츠 니이무라는 60년이 넘는 시간 동안 신주쿠 가부키초에서 정통 돈카츠 한길을 걸어왔습니다.

수량 한정으로 제공되는 가고시마산 흑돼지 돈카츠는 담백한 지방과 씹는 맛이 좋은 식감, 적당한 자연스러운 단맛이 특징입니다.

비법 소스와 부드럽고 폭신한 달걀이 어우러진 가츠동도 추천해 드립니다.

바삭한 튀김옷과 엄선된 돼지고기의 깊은 풍미가 만들어 내는 완벽한 조화를 매장에서 직접 경험해 보세요.`,
    },
  },

  // ==========================================
  // 2026.09.09 - Traditional Tonkatsu Lunch
  // ==========================================
  {
    date: "2026.09.09",
    slug: "traditional-tonkatsu-lunch-shinjuku",
    image: "/images/news/image4.webp",
    title: {
      ja: "新宿・歌舞伎町で楽しむ、老舗とんかつランチ",
      en: "Enjoy Traditional Tonkatsu Lunch in Shinjuku",
      vi: "Thưởng thức bữa trưa Tonkatsu tại Kabukicho, Shinjuku",
      zh: "在新宿歌舞伎町享受老字号炸猪排午餐",
      ko: "신주쿠 가부키초에서 즐기는 전통 돈카츠 점심",
    },
    category: categoryMenu,
    content: {
      ja: `東京都新宿区歌舞伎町で昭和36年（1961年）に創業した「とんかつ にいむら 本店」です。

長年にわたり、新宿・歌舞伎町でこだわりのとんかつを提供しています。

黒豚は脂肪がさっぱりとしており、やわらかな食感と豚肉本来の甘みを楽しめるのが魅力です。

サクッと揚げたとんかつはもちろん、秘伝のタレとふんわり卵が絡むかつ丼も人気の一品です。

シルバーウィークのお出かけや、新宿・歌舞伎町でのランチをお探しの方は、ぜひ「とんかつ にいむら 本店」へ。

美味しいとんかつをゆっくりとお楽しみください。`,

      en: `Tonkatsu Niimura Main Restaurant was established in 1961 in Kabukicho, Shinjuku, Tokyo.

For many years, we have been serving carefully prepared tonkatsu to our guests in Shinjuku Kabukicho.

Our Kurobuta black pork is known for its light, delicate fat, tender texture, and the natural sweetness of the pork.

In addition to our crispy freshly fried tonkatsu, our Katsudon topped with fluffy egg and our special secret sauce is another popular choice.

If you are planning an outing during Silver Week or looking for lunch in Shinjuku Kabukicho, we warmly invite you to visit Tonkatsu Niimura Main Restaurant.

Take your time and enjoy our delicious tonkatsu.`,

      vi: `Nhà hàng Tonkatsu Niimura Main Store được thành lập vào năm 1961 tại Kabukicho, quận Shinjuku, Tokyo.

Trong suốt nhiều năm qua, chúng tôi luôn tận tâm phục vụ những món Tonkatsu được chế biến kỹ lưỡng đến thực khách tại Shinjuku và Kabukicho.

Thịt heo đen Kurobuta nổi bật với lớp mỡ thanh nhẹ, kết cấu mềm mại và vị ngọt tự nhiên đặc trưng của thịt heo.

Bên cạnh món Tonkatsu vừa chiên giòn nóng hổi, Katsudon với trứng mềm mịn và nước sốt bí truyền cũng là một trong những món được yêu thích nhất.

Nếu bạn đang lên kế hoạch đi chơi trong kỳ nghỉ Silver Week hoặc tìm địa điểm ăn trưa tại Shinjuku và Kabukicho, chúng tôi rất hân hạnh được đón tiếp bạn tại Tonkatsu Niimura Main Store.

Hãy dành thời gian thưởng thức những món Tonkatsu thơm ngon của chúng tôi.`,

      zh: `炸猪排新村总店于1961年创立于东京新宿区歌舞伎町。

多年来，我们始终坚持在新宿歌舞伎町为顾客提供用心制作的美味日式炸猪排。

本店的黑猪肉以脂肪口感清爽、肉质柔嫩以及猪肉本身天然的甘甜而闻名。

除了刚刚炸好的酥脆炸猪排之外，搭配秘制酱汁和蓬松鸡蛋的炸猪排盖饭也是深受顾客喜爱的料理。

如果您计划在日本的Silver Week假期外出，或正在新宿歌舞伎町寻找午餐地点，欢迎光临炸猪排新村总店。

请放慢脚步，尽情享受美味的日式炸猪排。`,

      ko: `돈카츠 니이무라 본점은 1961년 도쿄 신주쿠구 가부키초에서 창업했습니다.

오랜 세월 동안 신주쿠와 가부키초에서 정성을 담아 만든 돈카츠를 고객 여러분께 제공해 왔습니다.

흑돼지는 담백한 지방과 부드러운 식감, 돼지고기 본연의 자연스러운 단맛이 매력입니다.

바삭하게 튀겨낸 돈카츠는 물론, 비법 소스와 폭신한 달걀이 어우러진 가츠동도 인기 메뉴입니다.

실버 위크에 외출을 계획하고 계시거나 신주쿠 및 가부키초에서 점심 식사 장소를 찾고 계신다면 돈카츠 니이무라 본점에 꼭 방문해 주세요.

여유롭게 맛있는 돈카츠를 즐겨 보시기 바랍니다.`,
    },
  },

  // ==========================================
  // 2026.08.19 - Summer Tonkatsu
  // ==========================================
  {
    date: "2026.08.19",
    slug: "summer-tonkatsu-reward",
    image: "/images/news/image6.webp",
    title: {
      ja: "夏の疲れに、サクサク＆ジューシーなご褒美とんかつ！",
      en: "A Crispy and Juicy Tonkatsu Treat for Your Summer",
      vi: "Thưởng thức Tonkatsu giòn rụm, mọng nước trong mùa hè",
      zh: "用酥脆多汁的炸猪排，为疲惫的夏日增添一份美味",
      ko: "여름 피로를 날려줄 바삭하고 촉촉한 돈카츠 한 끼!",
    },
    category: categoryMenu,
    content: {
      ja: `とんかつ にいむら 本店では、サクサクの衣とジューシーな肉の旨味が詰まったとんかつを心ゆくまで楽しめます。

和食ならではの繊細さを大切にしながら、ボリューム満点な一品をご用意しています。

和風の落ち着いた雰囲気の店内は席数が多く、友人やご家族、お一人様でも気軽にご利用いただけるスペースを確保しています。

8月の連休明けには、疲れた体を癒すためのランチや、友人と語らうディナーにぴったりです。

ぜひ、当店自慢のとんかつを味わいにお越しください。

スタッフ一同、お待ちしております。`,

      en: `At Tonkatsu Niimura Main Restaurant, you can fully enjoy tonkatsu featuring crispy golden breadcrumbs and juicy, flavorful pork.

We carefully prepare generous portions while preserving the delicate flavors and attention to detail that are characteristic of Japanese cuisine.

Our restaurant offers a relaxing, traditional Japanese atmosphere with plenty of seating. Whether you are visiting with friends, family, or dining alone, you can enjoy a comfortable meal.

After the summer holidays in August, our tonkatsu is perfect for a refreshing lunch or a relaxing dinner while catching up with friends.

We warmly invite you to visit and experience our signature tonkatsu.

Our entire team looks forward to welcoming you.`,

      vi: `Tại nhà hàng Tonkatsu Niimura Main Store, bạn có thể thưởng thức trọn vẹn món Tonkatsu với lớp vỏ chiên vàng giòn và phần thịt heo mọng nước, đậm đà hương vị.

Chúng tôi luôn chú trọng sự tinh tế trong ẩm thực Nhật Bản, đồng thời mang đến những phần ăn đầy đặn và hấp dẫn.

Không gian nhà hàng mang phong cách Nhật Bản truyền thống, yên tĩnh và thoải mái, với nhiều chỗ ngồi phù hợp cho bạn bè, gia đình hoặc khách đi một mình.

Sau kỳ nghỉ hè tháng 8, đây là địa điểm lý tưởng để thưởng thức bữa trưa giúp bạn lấy lại năng lượng hoặc một bữa tối thư giãn cùng bạn bè.

Chúng tôi rất mong được đón tiếp bạn đến thưởng thức món Tonkatsu đặc trưng của nhà hàng.

Toàn thể nhân viên luôn sẵn sàng chào đón quý khách.`,

      zh: `在炸猪排新村总店，您可以尽情享用外皮酥脆、肉质鲜嫩多汁的美味日式炸猪排。

我们在注重日本料理细腻风味的同时，也为顾客准备了分量十足、令人满足的料理。

店内采用沉稳舒适的日式风格，座位充足。无论是与朋友、家人一同用餐，还是独自前来，都能享受轻松自在的用餐环境。

8月假期结束后，无论是想通过午餐恢复活力，还是与朋友相聚享用一顿轻松的晚餐，这里都是不错的选择。

诚挚邀请您前来品尝本店引以为傲的炸猪排。

全体员工期待您的光临。`,

      ko: `돈카츠 니이무라 본점에서는 바삭한 튀김옷과 육즙 가득한 돼지고기의 깊은 풍미가 살아 있는 돈카츠를 마음껏 즐기실 수 있습니다.

일본 요리 특유의 섬세함을 소중히 여기면서도 푸짐하고 만족스러운 메뉴를 준비하고 있습니다.

매장은 차분하고 편안한 일본식 분위기로 꾸며져 있으며 좌석도 넉넉합니다. 친구, 가족과 함께 방문하시거나 혼자 식사하시는 고객님도 편안하게 이용하실 수 있습니다.

8월 여름휴가가 끝난 후 지친 몸에 활력을 더하는 점심 식사나 친구들과 이야기를 나누는 여유로운 저녁 식사에도 잘 어울립니다.

저희 매장의 자랑인 돈카츠를 맛보러 꼭 방문해 주세요.

모든 직원이 고객 여러분을 기다리고 있겠습니다.`,
    },
  },
];
