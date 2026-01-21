import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { User, Mail, LogOut } from 'lucide-react-native';
import { useECommerceState } from '@/src/hooks/useECommerceState';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';



interface ProfileScreenProps {
  onLogout: () => void;
}

export default function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { currentUser } = useECommerceState();
    const router = useRouter(); // ✅ ĐÚNG VỊ TRÍ
  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.notLogin}>Bạn chưa đăng nhập</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <User size={40} color="#fff" />
        </View>

        <Text style={styles.name}>
          {currentUser.email.split('@')[0]}
        </Text>

        <View style={styles.infoRow}>
          <Mail size={16} color="#6b7280" />
          <Text style={styles.email}>{currentUser.email}</Text>
        </View>

      <TouchableOpacity
  style={styles.backBtn}
  onPress={() => router.replace('/')}
>
  <ArrowLeft size={18} color="#111827" />
  <Text style={styles.backText}>Quay lại Home</Text>
</TouchableOpacity>


<TouchableOpacity
  style={styles.editBtn}
  onPress={() => router.push('/edit-profile')}
>
  <Text style={styles.editText}>Chỉnh sửa hồ sơ</Text>
</TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <LogOut size={18} color="#fff" />
          <Text style={styles.logoutText}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    elevation: 8,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 28,
  },

  email: {
    fontSize: 15,
    color: '#4b5563',
  },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ef4444',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 999,
    gap: 8,
  },

  logoutText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },

  notLogin: {
    fontSize: 16,
    color: '#6b7280',
  },
  backBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#e5e7eb',
  paddingHorizontal: 28,
  paddingVertical: 12,
  borderRadius: 999,
  gap: 8,
  marginBottom: 12,
},

backText: {
  fontSize: 15,
  fontWeight: '600',
  color: '#111827',
},
editBtn: {
  borderWidth: 1,
  borderColor: '#e5e7eb',
  paddingVertical: 12,
  borderRadius: 999,
  marginBottom: 12,
},

editText: {
  fontSize: 15,
  fontWeight: '600',
  color: '#111827',
},


});
