import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useECommerceState } from "@/src/hooks/useECommerceState";
import { phones } from "@/src/data/dummyData";

export default function CompareScreen() {
  const { compareList } = useECommerceState();
console.log('COMPARE LIST', compareList);

 const compareItems = phones.filter(phone =>
  compareList.includes(String(phone.id))
);


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="git-compare" size={26} color="#14b8a6" />
        <Text style={styles.title}>So sánh sản phẩm</Text>
      </View>

      {compareItems.length < 2 ? (
        <View style={styles.compareBox}>
          <Ionicons name="swap-horizontal-outline" size={70} color="#d1d5db" />
          <Text style={styles.emptyTitle}>Chưa có sản phẩm để so sánh</Text>
          <Text style={styles.emptyText}>
            Thêm ít nhất 2 sản phẩm để bắt đầu so sánh
          </Text>
        </View>
      ) : (
        <ScrollView>
          {compareItems.map(item => (
            <View key={item.id} style={styles.compareItem}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  compareBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 12,
    color: "#374151",
    textAlign: "center",
  },

  emptyText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 6,
  },
  compareItem: {
  backgroundColor: "#fff",
  borderRadius: 12,
  padding: 16,
  marginBottom: 12,
  elevation: 3,
},

itemName: {
  fontSize: 16,
  fontWeight: "600",
  color: "#111827",
},

itemPrice: {
  marginTop: 4,
  fontSize: 14,
  color: "#10b981",
},

});
