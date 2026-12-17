import type { PaymentContent } from "./types";

const ko: PaymentContent = {
  eyebrow: "PAYMENT METHODS",
  title: "결제 방법",
  description:
    "다양하고 편리한 비현금 결제 수단을 이용하실 수 있습니다.",
  groups: [
    {
      title: "신용카드",
      subtitle: "CREDIT CARDS",
      methods: [
        "VISA",
        "Mastercard",
        "JCB",
        "American Express",
        "Diners Club",
        "Discover",
      ],
    },
    {
      title: "전자머니 및 교통 IC 카드",
      subtitle: "ELECTRONIC MONEY",
      methods: [
        "Suica",
        "PASMO",
        "교통 IC",
        "iD",
        "QUICPay",
        "Rakuten Edy",
        "WAON",
        "nanaco",
      ],
    },
    {
      title: "QR 코드 결제",
      subtitle: "QR CODE PAYMENT",
      methods: [
        "PayPay",
        "Rakuten Pay",
        "d払い",
        "au PAY",
        "Merpay",
        "Alipay",
        "WeChat Pay",
      ],
    },
  ],
  note: "※ 이용 가능한 결제 수단은 매장에 따라 다를 수 있습니다.",
};

export default ko;