// import React, { useState, useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
// } from "react-native";

// type ChatBotScreenProps = {
//   onBack: () => void;
// };

// type Message = {
//   id: string;
//   text: string;
//   sender: "user" | "bot";
// };

// export default function ChatBotScreen({ onBack }: ChatBotScreenProps) {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: "1",
//       text:
//         "👋 Chào bạn!\nMình là bot tư vấn điện thoại 📱\n\nBạn cần điện thoại để:\n• Chơi game 🎮\n• Chụp ảnh 📸\n• Pin trâu 🔋\n• Giá rẻ 💰",
//       sender: "bot",
//     },
//   ]);

//   const [input, setInput] = useState("");
//   const listRef = useRef<FlatList>(null);

//   useEffect(() => {
//     listRef.current?.scrollToEnd({ animated: true });
//   }, [messages]);

//  const botReply = (userText: string) => {
//   const text = userText.toLowerCase();

//   // ====== NHU CẦU ======
//   if (text.includes("game") || text.includes("chơi"))
//     return "🎮 Máy chơi game tốt nhất:\n• iPhone 15 (chip A16 mạnh)\n• Samsung Galaxy S24\n• Xiaomi 13 (giá tốt, hiệu năng cao)";

//   if (text.includes("chụp") || text.includes("ảnh"))
//     return "📸 Máy chụp ảnh đẹp:\n• iPhone 14 Pro (camera rất ổn định)\n• iPhone 15\n• Samsung Galaxy S24";

//   if (text.includes("quay"))
//     return "🎥 Máy quay video tốt:\n• iPhone 14 Pro\n• iPhone 15";

//   if (text.includes("pin"))
//     return "🔋 Pin tốt – dùng lâu:\n• Samsung Galaxy S24\n• Samsung S23";

//   if (text.includes("màn hình"))
//     return "🖥️ Màn hình đẹp:\n• Samsung Galaxy S24\n• Samsung S23";

//   if (text.includes("hiệu năng") || text.includes("mạnh"))
//     return "⚡ Hiệu năng mạnh:\n• iPhone 15\n• Samsung Galaxy S24\n• Xiaomi 13";

//   // ====== SO SÁNH ======
//   if (text.includes("iphone") && text.includes("samsung"))
//     return "📱 iPhone vs Samsung:\n• iPhone: mượt, quay video tốt\n• Samsung: màn hình đẹp, pin ổn\n👉 Tùy nhu cầu bạn nhé";

//   if (text.includes("14") && text.includes("15"))
//     return "📊 iPhone 14 Pro vs iPhone 15:\n• 15: chip mới hơn, nhẹ hơn\n• 14 Pro: camera xịn, màn 120Hz";

//   if (text.includes("s23") && text.includes("s24"))
//     return "📊 Samsung S23 vs S24:\n• S24: chip mới hơn\n• S23: giá mềm hơn";

//   if (text.includes("xiaomi"))
//     return "📱 Xiaomi 13:\n• Hiệu năng mạnh\n• Giá tốt\n• Phù hợp game + giải trí";

//   // ====== THEO HÃNG ======
//   if (text.includes("iphone"))
//     return "🍎 iPhone nên mua:\n• iPhone 15 (mới nhất)\n• iPhone 14 Pro (camera tốt)";

//   if (text.includes("samsung"))
//     return "📱 Samsung nên mua:\n• Galaxy S24\n• Samsung S23";

//   // ====== GỢI Ý CHUNG ======
//   if (
//     text.includes("nên mua") ||
//     text.includes("tư vấn") ||
//     text.includes("gợi ý") ||
//     text.includes("recommend")
//   )
//     return "🤖 Gợi ý nhanh:\n• Muốn mạnh → iPhone 15\n• Chụp ảnh → iPhone 14 Pro\n• Màn hình đẹp → Galaxy S24\n• Giá tốt → Xiaomi 13";

//   return "❓ Bạn có thể hỏi:\n• chơi game\n• chụp ảnh\n• so sánh iphone 15 với 14 pro\n• nên mua máy nào";
// };


//   const sendMessage = () => {
//     if (!input.trim()) return;

//     setMessages((prev) => [
//       ...prev,
//       { id: Date.now().toString(), text: input, sender: "user" },
//       {
//         id: (Date.now() + 1).toString(),
//         text: botReply(input),
//         sender: "bot",
//       },
//     ]);

//     setInput("");
//   };

//   const renderItem = ({ item }: { item: Message }) => (
//     <View
//       style={[
//         styles.messageRow,
//         item.sender === "user" ? styles.rowRight : styles.rowLeft,
//       ]}
//     >
//       {item.sender === "bot" && <Text style={styles.avatar}>🤖</Text>}

//       <View
//         style={[
//           styles.bubble,
//           item.sender === "user" ? styles.userBubble : styles.botBubble,
//         ]}
//       >
//         <Text
//           style={[
//             styles.text,
//             item.sender === "user" && styles.userText,
//           ]}
//         >
//           {item.text}
//         </Text>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={onBack}>
//           <Text style={styles.back}>⬅</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Chat tư vấn AI</Text>
//       </View>

//       {/* Chat */}
//       <FlatList
//         ref={listRef}
//         data={messages}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         contentContainerStyle={{ padding: 12 }}
//         showsVerticalScrollIndicator={false}
//       />

//       {/* Input */}
//       <View style={styles.inputRow}>
//         <TextInput
//           value={input}
//           onChangeText={setInput}
//           placeholder="Nhập câu hỏi..."
//           style={styles.input}
//           placeholderTextColor="#9ca3af"
//         />
//         <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
//           <Text style={styles.sendText}>➤</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f3f4f6" },

//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 14,
//     backgroundColor: "#2563eb",
//   },
//   back: { color: "#fff", fontSize: 18, marginRight: 12 },
//   headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },

//   messageRow: {
//     flexDirection: "row",
//     marginVertical: 6,
//     alignItems: "flex-end",
//   },
//   rowLeft: { justifyContent: "flex-start" },
//   rowRight: { justifyContent: "flex-end" },

//   avatar: { fontSize: 20, marginRight: 6 },

//   bubble: {
//     padding: 12,
//     borderRadius: 14,
//     maxWidth: "78%",
//   },
//   botBubble: {
//     backgroundColor: "#e5e7eb",
//     borderTopLeftRadius: 0,
//   },
//   userBubble: {
//     backgroundColor: "#2563eb",
//     borderTopRightRadius: 0,
//   },

//   text: { fontSize: 14, color: "#111827", lineHeight: 20 },
//   userText: { color: "#fff" },

//   inputRow: {
//     flexDirection: "row",
//     padding: 10,
//     backgroundColor: "#fff",
//     alignItems: "center",
//   },
//   input: {
//     flex: 1,
//     backgroundColor: "#f3f4f6",
//     borderRadius: 999,
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     fontSize: 14,
//   },
//   sendBtn: {
//     marginLeft: 8,
//     backgroundColor: "#2563eb",
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   sendText: { color: "#fff", fontSize: 18 },
// });
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { sendToGemini } from "../services/gemini";

type ChatBotScreenProps = {
  onBack: () => void;
};

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
};

export default function ChatBotScreen({ onBack }: ChatBotScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text:
        "👋 Chào bạn!\nMình là bot tư vấn điện thoại 📱\n\nBạn cần điện thoại để:\n• Chơi game 🎮\n• Chụp ảnh 📸\n• Pin trâu 🔋\n• Giá rẻ 💰",
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };

    const loadingMessage: Message = {
      id: "loading",
      text: "🤖 Đang trả lời...",
      sender: "bot",
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInput("");
    setLoading(true);

    try {
      const reply = await sendToGemini(input);

      setMessages((prev) =>
        prev
          .filter((m) => m.id !== "loading")
          .concat({
            id: Date.now().toString(),
            text: reply,
            sender: "bot",
          })
      );
    } catch (err) {
      setMessages((prev) =>
        prev
          .filter((m) => m.id !== "loading")
          .concat({
            id: Date.now().toString(),
            text: "❌ Không kết nối được AI, thử lại sau",
            sender: "bot",
          })
      );
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageRow,
        item.sender === "user" ? styles.rowRight : styles.rowLeft,
      ]}
    >
      {item.sender === "bot" && <Text style={styles.avatar}>🤖</Text>}

      <View
        style={[
          styles.bubble,
          item.sender === "user" ? styles.userBubble : styles.botBubble,
        ]}
      >
        <Text
          style={[
            styles.text,
            item.sender === "user" && styles.userText,
          ]}
        >
          {item.text}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>⬅</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat tư vấn AI</Text>
      </View>

      {/* Chat */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
        showsVerticalScrollIndicator={false}
      />

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Nhập câu hỏi..."
          style={styles.input}
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={styles.sendBtn}
          disabled={loading}
        >
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#2563eb",
  },
  back: { color: "#fff", fontSize: 18, marginRight: 12 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  messageRow: {
    flexDirection: "row",
    marginVertical: 6,
    alignItems: "flex-end",
  },
  rowLeft: { justifyContent: "flex-start" },
  rowRight: { justifyContent: "flex-end" },

  avatar: { fontSize: 20, marginRight: 6 },

  bubble: {
    padding: 12,
    borderRadius: 14,
    maxWidth: "78%",
  },
  botBubble: {
    backgroundColor: "#e5e7eb",
    borderTopLeftRadius: 0,
  },
  userBubble: {
    backgroundColor: "#2563eb",
    borderTopRightRadius: 0,
  },

  text: { fontSize: 14, color: "#111827", lineHeight: 20 },
  userText: { color: "#fff" },

  inputRow: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
  },
  sendBtn: {
    marginLeft: 8,
    backgroundColor: "#2563eb",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    opacity: 1,
  },
  sendText: { color: "#fff", fontSize: 18 },
});
