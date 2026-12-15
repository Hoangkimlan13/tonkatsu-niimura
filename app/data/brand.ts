
import { type Locale } from "@/app/i18n";

const brandContent = {
  ja: {
    eyebrow: "OUR STORY",
    mainTitle: "とんかつ にいむらに\n込めた想い",
    philosophy:
      "厳選された素材と、職人の技。\nそして、食べる人の笑顔のために。\n私たち「にいむら」は、とんかつを通して、\n日本の食文化の素晴らしさを\n世界の皆様にお届けします。",
    buttonText: "私たちの想いを見る",
    storyImageAlt: "職人が丁寧にとんかつを仕上げる様子",
    storyImageCaption: "職人の手仕事",

    philosophyEyebrow: "OUR PHILOSOPHY",
    philosophyTitle: "美味しさの、その先へ",
    philosophyDesc:
      "とんかつ にいむらは、\n伝統の味を守りながら、\n常に新しい美味しさを追求します。",

    f1Title: "厳選素材",
    f1Desc: "素材本来の旨味を大切に、品質にこだわった食材を厳選しています。",
    f2Title: "職人の技",
    f2Desc: "一枚一枚に心を込め、絶妙な火入れと食感を追求します。",
    f3Title: "おもてなし",
    f3Desc: "お客様の笑顔のために、心を込めたおもてなしをお届けします。",

    philosophyImageAlt: "揚げたてのとんかつと彩り豊かな付け合わせ",
    footerMessage: "一皿に込めた、にいむらのおもてなし",
  },

  en: {
    eyebrow: "OUR STORY",
    mainTitle: "The Heart and Soul\nBehind Tonkatsu Niimura",
    philosophy:
      "Carefully selected ingredients. The skill of our artisans.\nAnd above all, the smiles of those who enjoy our food.\nThrough the art of tonkatsu, we share the beauty\nof Japanese food culture with the world.",
    buttonText: "Discover Our Story",
    storyImageAlt: "A chef carefully preparing freshly made tonkatsu",
    storyImageCaption: "Crafted by hand",

    philosophyEyebrow: "OUR PHILOSOPHY",
    philosophyTitle: "Beyond Great Taste",
    philosophyDesc:
      "At Tonkatsu Niimura, we honor the flavors of tradition\nwhile continuing to pursue new expressions\nof exceptional taste.",

    f1Title: "Premium Ingredients",
    f1Desc: "We carefully select quality ingredients to bring out their natural flavor.",
    f2Title: "Masterful Craftsmanship",
    f2Desc: "Every piece is prepared with care, precision and the perfect texture in mind.",
    f3Title: "Heartfelt Hospitality",
    f3Desc: "We welcome every guest with sincere warmth and thoughtful service.",

    philosophyImageAlt: "Freshly fried tonkatsu served with traditional sides",
    footerMessage: "A thoughtful experience in every dish",
  },

  vi: {
    eyebrow: "CÂU CHUYỆN NIIMURA",
    mainTitle: "Tâm huyết gửi trọn\ntrong từng miếng Tonkatsu",
    philosophy:
      "Nguyên liệu được tuyển chọn kỹ lưỡng. Tay nghề của người nghệ nhân.\nVà hơn hết là nụ cười của mỗi thực khách.\nThông qua nghệ thuật chế biến Tonkatsu,\nchúng tôi mong muốn lan tỏa nét đẹp\ncủa văn hóa ẩm thực Nhật Bản đến thế giới.",
    buttonText: "Khám phá câu chuyện",
    storyImageAlt: "Đầu bếp tỉ mỉ chế biến món Tonkatsu",
    storyImageCaption: "Tinh hoa từ bàn tay nghệ nhân",

    philosophyEyebrow: "TRIẾT LÝ CỦA CHÚNG TÔI",
    philosophyTitle: "Vượt xa một món ăn ngon",
    philosophyDesc:
      "Tonkatsu Niimura trân trọng hương vị truyền thống,\nđồng thời không ngừng tìm kiếm\nnhững trải nghiệm ẩm thực mới.",

    f1Title: "Nguyên liệu tuyển chọn",
    f1Desc: "Chắt lọc nguyên liệu chất lượng, trân trọng hương vị tự nhiên trong từng thành phần.",
    f2Title: "Tay nghề nghệ nhân",
    f2Desc: "Mỗi miếng Tonkatsu đều được chăm chút với kỹ thuật chiên và độ giòn hoàn hảo.",
    f3Title: "Tận tâm phục vụ",
    f3Desc: "Đón tiếp mỗi thực khách bằng sự chân thành và lòng hiếu khách kiểu Nhật.",

    philosophyImageAlt: "Món Tonkatsu vàng giòn cùng các món ăn kèm truyền thống",
    footerMessage: "Trọn tâm huyết trong từng món ăn",
  },

  zh: {
    eyebrow: "品牌故事",
    mainTitle: "倾注于新村炸猪排的\n每一份心意",
    philosophy:
      "严选优质食材，传承匠人技艺。\n更重要的是，为每一位顾客带来笑容。\n我们希望通过日式炸猪排，\n将日本饮食文化的独特魅力，\n传递给来自世界各地的朋友。",
    buttonText: "了解我们的故事",
    storyImageAlt: "厨师精心制作日式炸猪排",
    storyImageCaption: "匠心手作",

    philosophyEyebrow: "我们的理念",
    philosophyTitle: "美味，不止于此",
    philosophyDesc:
      "新村炸猪排珍视传统风味，\n同时不断探索新的美味体验，\n为每一位顾客带来满足与感动。",

    f1Title: "严选食材",
    f1Desc: "用心挑选优质食材，充分呈现每一种食材自然纯粹的风味。",
    f2Title: "匠心技艺",
    f2Desc: "每一份炸猪排都经过细致烹制，追求恰到好处的火候与酥脆口感。",
    f3Title: "真诚款待",
    f3Desc: "以真诚的心意和日式待客之道，迎接每一位顾客。",

    philosophyImageAlt: "刚炸好的日式炸猪排与传统配菜",
    footerMessage: "每一道料理，都倾注新村的心意",
  },

  ko: {
    eyebrow: "브랜드 스토리",
    mainTitle: "돈카츠 니이무라에\n담은 진심",
    philosophy:
      "엄선한 식재료와 장인의 기술.\n그리고 음식을 즐기는 모든 분들의 미소를 위해.\n돈카츠를 통해 일본 식문화의 아름다움을\n더 많은 분들과 나누고자 합니다.",
    buttonText: "브랜드 이야기 보기",
    storyImageAlt: "장인이 정성스럽게 돈카츠를 손질하는 모습",
    storyImageCaption: "장인의 정성",

    philosophyEyebrow: "OUR PHILOSOPHY",
    philosophyTitle: "맛 그 이상의 가치",
    philosophyDesc:
      "돈카츠 니이무라는 전통의 맛을 소중히 지키며,\n언제나 새로운 맛의 가능성을 추구합니다.",

    f1Title: "엄선한 식재료",
    f1Desc: "재료 본연의 풍미를 살리기 위해 품질을 꼼꼼하게 살펴 엄선합니다.",
    f2Title: "장인의 기술",
    f2Desc: "한 조각 한 조각 정성을 담아 완벽한 바삭함과 식감을 완성합니다.",
    f3Title: "진심 어린 환대",
    f3Desc: "모든 고객에게 따뜻하고 세심한 일본식 환대를 전합니다.",

    philosophyImageAlt: "갓 튀겨낸 돈카츠와 정갈한 곁들임 요리",
    footerMessage: "한 접시에 담은 니이무라의 정성",
  },
};

export const brandDictionary: Record<Locale, (typeof brandContent)[keyof typeof brandContent]> =
  brandContent;




export const brandStoryModalDictionary = {
  ja: {
    close: "閉じる",
    eyebrow: "THE NIIMURA STORY",
    title: "一枚のとんかつに、心を込めて。",
    heroDescription:
      "1961年、新宿から始まった「とんかつ にいむら」。\n受け継がれる味とおもてなしを、今日も一皿一皿に。",
    established: "SHINJUKU · EST. 1961",
    imageAlt: "とんかつを丁寧に仕上げる職人",
    introKicker: "OUR PROMISE",
    introTitle: "変わらない想いと、変わらないおいしさ。",
    introDescription:
      "私たちが大切にしているのは、素材を見極める目、料理に向き合う職人の心、そしてお客様をお迎えするおもてなしの心です。\n\n一枚のとんかつを通して、心まで満たされるひとときをお届けしたい。その想いを胸に、日々丁寧に料理をお作りしています。",
    value1Title: "素材へのこだわり",
    value1Description:
      "豚肉やパン粉など、一つひとつの素材を大切にし、おいしさを引き出します。",
    value2Title: "職人の技",
    value2Description:
      "揚げる温度や時間を見極め、外は香ばしく、中はジューシーに仕上げます。",
    value3Title: "心を込めたおもてなし",
    value3Description:
      "お食事の時間が心地よい思い出となるよう、温かなサービスを大切にしています。",
    closingMessage: "一皿から、笑顔と幸せを。",
    closingSub: "TONKATSU NIIMURA",
  },

  en: {
    close: "Close",
    eyebrow: "THE NIIMURA STORY",
    title: "Crafted with Heart, Served with Care.",
    heroDescription:
      "Since 1961, Tonkatsu Niimura has brought the spirit of Japanese hospitality to Shinjuku.\nOur tradition lives on in every carefully prepared dish.",
    established: "SHINJUKU · EST. 1961",
    imageAlt: "A chef carefully preparing tonkatsu",
    introKicker: "OUR PROMISE",
    introTitle: "A Tradition of Care. A Taste to Remember.",
    introDescription:
      "At Niimura, we believe an exceptional meal begins with thoughtful ingredients, skilled craftsmanship and genuine hospitality.\n\nEvery plate is prepared with the hope of bringing comfort and happiness to your dining experience. This is the promise we carry into our kitchen every day.",
    value1Title: "Carefully Selected Ingredients",
    value1Description:
      "We value every ingredient, from quality pork to fresh panko, to bring out its natural goodness.",
    value2Title: "Masterful Craftsmanship",
    value2Description:
      "Our chefs carefully control the frying temperature and timing for a crisp exterior and juicy center.",
    value3Title: "Heartfelt Hospitality",
    value3Description:
      "We treasure warm, thoughtful service so every visit becomes a pleasant memory.",
    closingMessage: "A little happiness in every plate.",
    closingSub: "TONKATSU NIIMURA",
  },

  vi: {
    close: "Đóng",
    eyebrow: "CÂU CHUYỆN NIIMURA",
    title: "Gửi trọn tâm huyết trong từng miếng Tonkatsu.",
    heroDescription:
      "Từ năm 1961 tại Shinjuku, Tonkatsu Niimura luôn gìn giữ tinh thần ẩm thực và lòng hiếu khách Nhật Bản.\nTruyền thống ấy được tiếp nối trong từng món ăn.",
    established: "SHINJUKU · TỪ NĂM 1961",
    imageAlt: "Người đầu bếp tỉ mỉ chế biến Tonkatsu",
    introKicker: "LỜI CAM KẾT CỦA CHÚNG TÔI",
    introTitle: "Tâm huyết vẹn nguyên, hương vị khó quên.",
    introDescription:
      "Tại Niimura, chúng tôi tin rằng một bữa ăn đáng nhớ bắt đầu từ nguyên liệu được lựa chọn kỹ lưỡng, tay nghề của người đầu bếp và sự chân thành trong cách phục vụ.\n\nMỗi món ăn được chuẩn bị với mong muốn mang đến cho thực khách không chỉ hương vị tuyệt vời mà còn là những phút giây thư thái và hạnh phúc.",
    value1Title: "Nguyên liệu tuyển chọn",
    value1Description:
      "Từ thịt heo chất lượng đến bột panko tươi, mỗi nguyên liệu đều được trân trọng để giữ trọn hương vị tự nhiên.",
    value2Title: "Tay nghề nghệ nhân",
    value2Description:
      "Người đầu bếp kiểm soát nhiệt độ và thời gian chiên để lớp vỏ vàng giòn, bên trong mềm mọng.",
    value3Title: "Tận tâm hiếu khách",
    value3Description:
      "Chúng tôi trân trọng sự phục vụ chu đáo, để mỗi lần ghé thăm đều trở thành một kỷ niệm đẹp.",
    closingMessage: "Một món ăn ngon, ngàn niềm vui.",
    closingSub: "TONKATSU NIIMURA",
  },

  zh: {
    close: "关闭",
    eyebrow: "新村品牌故事",
    title: "匠心融入每一份炸猪排。",
    heroDescription:
      "自1961年创立于新宿以来，新村炸猪排始终传承日本料理的匠心与待客之道。\n这份传统，延续在每一道精心制作的料理之中。",
    established: "新宿 · 创立于1961年",
    imageAlt: "厨师认真制作日式炸猪排",
    introKicker: "我们的承诺",
    introTitle: "不变的初心，令人难忘的美味。",
    introDescription:
      "在新村，我们相信，一顿美好的料理始于优质食材、娴熟技艺，以及真诚的待客之心。\n\n每一道料理都倾注着我们的心意，希望为每一位顾客带来美味、舒适与幸福。这份承诺，始终伴随着我们的每一天。",
    value1Title: "严选优质食材",
    value1Description:
      "从优质猪肉到新鲜面包糠，我们用心挑选每一种食材，呈现自然纯粹的美味。",
    value2Title: "匠心烹饪技艺",
    value2Description:
      "精准掌控油温与时间，让炸猪排外层金黄酥脆，内里鲜嫩多汁。",
    value3Title: "真诚用心款待",
    value3Description:
      "以温暖细致的服务，让每一次用餐都成为值得回味的美好体验。",
    closingMessage: "每一道料理，都承载着幸福。",
    closingSub: "TONKATSU NIIMURA",
  },

  ko: {
    close: "닫기",
    eyebrow: "니이무라 스토리",
    title: "한 조각의 돈카츠에 담은 정성.",
    heroDescription:
      "1961년 신주쿠에서 시작된 돈카츠 니이무라.\n일본의 전통과 따뜻한 환대의 마음을 한 접시 한 접시에 담아 전합니다.",
    established: "신주쿠 · 1961년 창업",
    imageAlt: "돈카츠를 정성스럽게 준비하는 장인",
    introKicker: "우리의 약속",
    introTitle: "변함없는 정성, 오래 기억될 맛.",
    introDescription:
      "니이무라는 좋은 식재료와 장인의 기술, 그리고 진심 어린 환대가 특별한 식사를 만든다고 믿습니다.\n\n한 접시의 돈카츠를 통해 마음까지 풍요로워지는 시간을 선사하고 싶습니다. 그 마음을 담아 오늘도 정성껏 요리합니다.",
    value1Title: "엄선한 식재료",
    value1Description:
      "좋은 돼지고기부터 신선한 빵가루까지, 재료 하나하나의 본연의 맛을 소중히 합니다.",
    value2Title: "장인의 기술",
    value2Description:
      "튀김 온도와 시간을 세심하게 조절해 겉은 바삭하고 속은 촉촉하게 완성합니다.",
    value3Title: "진심 어린 환대",
    value3Description:
      "따뜻하고 세심한 서비스로 방문하시는 모든 분께 기분 좋은 추억을 전합니다.",
    closingMessage: "한 접시에 담은 행복과 미소.",
    closingSub: "TONKATSU NIIMURA",
  },
} satisfies Record<Locale, {
  close: string;
  eyebrow: string;
  title: string;
  heroDescription: string;
  established: string;
  imageAlt: string;
  introKicker: string;
  introTitle: string;
  introDescription: string;
  value1Title: string;
  value1Description: string;
  value2Title: string;
  value2Description: string;
  value3Title: string;
  value3Description: string;
  closingMessage: string;
  closingSub: string;
}>;
