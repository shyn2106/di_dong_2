// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
// } from 'react-native';

// export interface User {
//   id: string;
//   name: string;
//   email: string;
// }

// interface Props {
//   onRegisterSuccess: (user: User) => void;
//   onBack: () => void;
// }

// export function RegisterScreen({ onRegisterSuccess, onBack }: Props) {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirm, setConfirm] = useState('');

//   const handleRegister = () => {
//     if (!name || !email || !password || !confirm) {
//       Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
//       return;
//     }

//     if (password !== confirm) {
//       Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp');
//       return;
//     }

//     // ✅ giả lập user đăng ký thành công
//     const user: User = {
//       id: Date.now().toString(),
//       name,
//       email,
//     };

//     onRegisterSuccess(user); // 👉 đăng ký xong → login luôn
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Đăng ký</Text>

//       <TextInput
//         placeholder="Họ tên"
//         style={styles.input}
//         value={name}
//         onChangeText={setName}
//       />

//       <TextInput
//         placeholder="Email"
//         style={styles.input}
//         value={email}
//         onChangeText={setEmail}
//         autoCapitalize="none"
//       />

//       <TextInput
//         placeholder="Mật khẩu"
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       <TextInput
//         placeholder="Xác nhận mật khẩu"
//         style={styles.input}
//         secureTextEntry
//         value={confirm}
//         onChangeText={setConfirm}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleRegister}>
//         <Text style={styles.buttonText}>Đăng ký</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={onBack}>
//         <Text style={styles.backText}>Quay lại</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 24,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     marginBottom: 24,
//     textAlign: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 12,
//   },
//   button: {
//     backgroundColor: '#16a34a',
//     padding: 14,
//     borderRadius: 12,
//     marginTop: 8,
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: '600',
//   },
//   backText: {
//     marginTop: 16,
//     color: '#2563eb',
//     textAlign: 'center',
//   },
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig'; // 👈 chỉnh path nếu khác

/* ===== TYPE USER ===== */
export interface User {
  id: string;
  name: string;
  email: string;
}

/* ===== PROPS ===== */
interface Props {
  onRegisterSuccess: (user: User) => void;
  onBack: () => void;
}

export function RegisterScreen({ onRegisterSuccess, onBack }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password || !confirm) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (password !== confirm) {
      Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp');
      return;
    }

    try {
      // 🔥 ĐĂNG KÝ FIREBASE
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const firebaseUser = res.user;

      // ✅ USER TRẢ VỀ CHO APP
      const user: User = {
        id: firebaseUser.uid,
        name, // lấy từ input
        email: firebaseUser.email ?? email,
      };

      onRegisterSuccess(user);
    } catch (error: any) {
      Alert.alert('Đăng ký thất bại', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng ký</Text>

      <TextInput
        placeholder="Họ tên"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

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

      <TextInput
        placeholder="Xác nhận mật khẩu"
        style={styles.input}
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Đăng ký</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack}>
        <Text style={styles.backText}>Quay lại</Text>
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
  button: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  backText: {
    marginTop: 16,
    color: '#2563eb',
    textAlign: 'center',
  },
});
