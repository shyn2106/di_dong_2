export interface ChatbotRule {
  keywords: string[];
  answer: string;
}

export const chatbotRules: ChatbotRule[] = [
  {
    keywords: ["iphone", "giá"],
    answer: "📱 iPhone hiện có giá từ 15–30 triệu tuỳ phiên bản."
  },
  {
    keywords: ["samsung"],
    answer: "📱 Samsung Galaxy nổi bật với pin trâu, màn hình đẹp."
  },
  {
    keywords: ["bảo hành"],
    answer: "🛡️ Tất cả sản phẩm được bảo hành chính hãng 12 tháng."
  },
  {
    keywords: ["trả góp"],
    answer: "💳 Shop hỗ trợ trả góp 0% qua thẻ tín dụng."
  },
  {
    keywords: ["chào", "hello", "hi"],
    answer: "👋 Chào bạn, mình có thể hỗ trợ gì?"
  }
];
