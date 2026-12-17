import type { PaymentContent } from "./types";

const en: PaymentContent = {
  eyebrow: "PAYMENT METHODS",
  title: "Payment Options",
  description: "We offer a range of convenient cashless payment options.",
  groups: [
    {
      title: "Credit Cards",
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
      title: "Electronic Money & Transit IC",
      subtitle: "ELECTRONIC MONEY",
      methods: [
        "Suica",
        "PASMO",
        "Transit IC",
        "iD",
        "QUICPay",
        "Rakuten Edy",
        "WAON",
        "nanaco",
      ],
    },
    {
      title: "QR Code Payments",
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
  note: "※ Available payment methods may vary by location.",
};

export default en;