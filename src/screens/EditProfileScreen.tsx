import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Save } from 'lucide-react-native';
import { useECommerceState } from '@/src/hooks/useECommerceState';

export default function EditProfileScreen() {
  const router = useRouter();
  const { currentUser, updateProfile } = useECommerceState();

  const [name, setName] = useState(
    currentUser?.email.split('@')[0] || ''
  );

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text>Bạn chưa đăng nhập</Text>
      </View>
    );
  }

  const handleSave = () => {
    updateProfile({ name });
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Form */}
      <View style={styles.card}>
        <Text style={styles.label}>Tên hiển thị</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholder="Nhập tên"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={currentUser.email}
          editable={false}
          style={[styles.input, styles.disabled]}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Save size={18} color="#fff" />
          <Text style={styles.saveText}>Lưu thay đổi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },

  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  disabled: {
    backgroundColor: '#e5e7eb',
    color: '#6b7280',
  },

  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4f46e5',
    paddingVertical: 14,
    borderRadius: 999,
    gap: 8,
    marginTop: 24,
  },

  saveText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
