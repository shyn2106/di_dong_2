import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ArrowLeft, Smartphone } from 'lucide-react-native';

interface AboutScreenProps {
  onBack: () => void;
}

export default function AboutScreen({ onBack }: AboutScreenProps) {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Giới thiệu</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Logo / Icon */}
      <View style={styles.logoBox}>
        <Smartphone size={56} color="#2563eb" />
        <Text style={styles.appName}>Mobile Shop App</Text>
        <Text style={styles.tagline}>Ứng dụng mua sắm điện thoại thông minh</Text>
      </View>

      {/* Nội dung */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📱 Giới thiệu ứng dụng</Text>
        <Text style={styles.text}>
          Mobile Shop App là ứng dụng bán điện thoại giúp người dùng dễ dàng
          xem sản phẩm, so sánh, thêm vào giỏ hàng và đặt mua nhanh chóng.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>✨ Chức năng chính</Text>
        <Text style={styles.text}>• Xem danh sách và chi tiết sản phẩm</Text>
        <Text style={styles.text}>• Lọc, tìm kiếm, sắp xếp</Text>
        <Text style={styles.text}>• Thêm giỏ hàng, wishlist</Text>
        <Text style={styles.text}>• So sánh sản phẩm</Text>
        <Text style={styles.text}>• ChatBot hỗ trợ</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🛠 Công nghệ sử dụng</Text>
        <Text style={styles.text}>• React Native (Expo)</Text>
        <Text style={styles.text}>• TypeScript</Text>
        <Text style={styles.text}>• REST API</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>👤 Thông tin sinh viên</Text>
        <Text style={styles.text}>Tên: Phúc Phạm</Text>
        <Text style={styles.text}>Đề tài: Ứng dụng bán điện thoại</Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  logoBox: {
    alignItems: 'center',
    marginVertical: 24,
  },

  appName: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
    color: '#111827',
  },

  tagline: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 14,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },

  text: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
  },
});
