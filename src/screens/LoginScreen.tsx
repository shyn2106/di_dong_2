import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { login, resetPassword } from '../services/authService';

/* ===== TYPE USER ===== */
export interface User {
  id: string;
  name: string;
  email: string;
}

/* ===== PROPS ===== */
interface Props {
  onLoginSuccess: (user: User) => void;
  onBack: () => void;
  onGoRegister: () => void;
}

export function LoginScreen({ onLoginSuccess, onBack, onGoRegister }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // ===== LOGIN =====
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập email và mật khẩu');
      return;
    }

    try {
      setLoading(true);
      const firebaseUser = await login(email, password);

      const user: User = {
        id: firebaseUser.uid,
        name: email.split('@')[0],
        email: firebaseUser.email ?? email,
      };

      onLoginSuccess(user);
    } catch (err: any) {
      Alert.alert('Đăng nhập thất bại', err.message);
    } finally {
      setLoading(false);
    }
  };

  // ===== FORGOT PASSWORD =====
  const handleForgotPassword = async () => {
  console.log('CLICK QUÊN MẬT KHẨU', email);

  if (!email) {
    Alert.alert('Lỗi', 'Vui lòng nhập email trước');
    return;
  }

  try {
    console.log('GỬI EMAIL RESET...');
    await resetPassword(email);
    console.log('GỬI THÀNH CÔNG');

    Alert.alert(
      'Thành công',
      'Email đặt lại mật khẩu đã được gửi'
    );
  } catch (err: any) {
    console.log('LỖI RESET:', err);
    Alert.alert('Lỗi', err.message);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Mật khẩu"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* 🔹 QUÊN MẬT KHẨU */}
      <TouchableOpacity onPress={handleForgotPassword}>
        <Text style={styles.forgotText}>Quên mật khẩu?</Text>
      </TouchableOpacity>

      {/* 🔹 LOGIN */}
      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </Text>
      </TouchableOpacity>

      {/* 🔹 REGISTER */}
      <TouchableOpacity onPress={onGoRegister}>
        <Text style={styles.linkText}>Chưa có tài khoản? Đăng ký</Text>
      </TouchableOpacity>

      {/* 🔹 BACK */}
      <TouchableOpacity onPress={onBack}>
        <Text style={[styles.linkText, { marginTop: 12 }]}>Quay lại</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ===== STYLE ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  forgotText: {
    color: '#ef4444',
    textAlign: 'right',
    marginBottom: 12,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  linkText: {
    marginTop: 16,
    color: '#2563eb',
    textAlign: 'center',
  },
});
