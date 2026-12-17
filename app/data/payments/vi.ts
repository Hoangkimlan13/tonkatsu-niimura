import type { PaymentContent } from "./types";

const vi: PaymentContent = {
  eyebrow: "PAYMENT METHODS",
  title: "Phương thức thanh toán",
  description:
    "Nhà hàng hỗ trợ nhiều hình thức thanh toán không tiền mặt tiện lợi.",
  groups: [
    {
      title: "Thẻ tín dụng",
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
      title: "Ví điện tử & thẻ giao thông",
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
      title: "Thanh toán QR",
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
  note: "※ Phương thức thanh toán có thể khác nhau tùy từng chi nhánh.",
};

export default vi;