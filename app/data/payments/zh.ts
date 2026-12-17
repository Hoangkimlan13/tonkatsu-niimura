import type { PaymentContent } from "./types";

const zh: PaymentContent = {
  eyebrow: "PAYMENT METHODS",
  title: "支付方式",
  description: "我们支持多种便捷的无现金支付方式。",
  groups: [
    {
      title: "信用卡",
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
      title: "电子钱包及交通 IC 卡",
      subtitle: "ELECTRONIC MONEY",
      methods: [
        "Suica",
        "PASMO",
        "交通 IC 卡",
        "iD",
        "QUICPay",
        "Rakuten Edy",
        "WAON",
        "nanaco",
      ],
    },
    {
      title: "二维码支付",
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
  note: "※ 各门店支持的支付方式可能有所不同。",
};

export default zh;