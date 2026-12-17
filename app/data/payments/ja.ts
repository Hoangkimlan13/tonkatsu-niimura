import type { PaymentContent } from "./types";

const ja: PaymentContent = {
  eyebrow: "PAYMENT METHODS",
  title: "お支払い方法",
  description: "各種キャッシュレス決済をご利用いただけます。",
  groups: [
    {
      title: "クレジットカード",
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
      title: "電子マネー・交通系IC",
      subtitle: "ELECTRONIC MONEY",
      methods: [
        "Suica",
        "PASMO",
        "交通系IC",
        "iD",
        "QUICPay",
        "楽天Edy",
        "WAON",
        "nanaco",
      ],
    },
    {
      title: "QRコード決済",
      subtitle: "QR CODE PAYMENT",
      methods: [
        "PayPay",
        "楽天ペイ",
        "d払い",
        "au PAY",
        "メルペイ",
        "Alipay",
        "WeChat Pay",
      ],
    },
  ],
  note: "※ ご利用いただける決済方法は店舗によって異なる場合がございます。",
};

export default ja;