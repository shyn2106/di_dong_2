// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

// export interface User {
//   id: string;
//   name: string;
//   email: string;
// }

// interface Props {
//   onLoginSuccess: (user: User) => void; // ✅ NHẬN USER
//   onBack: () => void;
// }

// // export function LoginScreen({ onLoginSuccess, onBack }: Props) {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');

// //   const handleLogin = () => {
// //     if (!email || !password) {
// //       Alert.alert('Lỗi', 'Vui lòng nhập email và mật khẩu');
// //       return;
// //     }

// //     // ✅ giả lập user đăng nhập thành công
// //     const user: User = {
// //       id: 'u1',
// //       name: email.split('@')[0],
// //       email,
// //     };

// //     onLoginSuccess(user); // ✅ TRUYỀN USER LÊN MAINAPP
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Đăng nhập</Text>

// //       <TextInput
// //         placeholder="Email"
// //         style={styles.input}
// //         value={email}
// //         onChangeText={setEmail}
// //         autoCapitalize="none"
// //       />

// //       <TextInput
// //         placeholder="Mật khẩu"
// //         style={styles.input}
// //         secureTextEntry
// //         value={password}
// //         onChangeText={setPassword}
// //       />

// //       <TouchableOpacity style={styles.button} onPress={handleLogin}>
// //         <Text style={styles.buttonText}>Đăng nhập</Text>
// //       </TouchableOpacity>
      

// //       <TouchableOpacity onPress={onBack}>
// //         <Text style={styles.backText}>Quay lại</Text>
// //       </TouchableOpacity>
// //     </View>
// //   );
// // }
// export function LoginScreen({ onLoginSuccess, onBack, onGoRegister }: Props) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = () => {
//     if (!email || !password) return;

//     const user = { email };
//     onLoginSuccess(user);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Đăng nhập</Text>

//       <TextInput
//         placeholder="Email"
//         style={styles.input}
//         value={email}
//         onChangeText={setEmail}
//       />

//       <TextInput
//         placeholder="Mật khẩu"
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       {/* 🔹 NÚT ĐĂNG NHẬP */}
//       <TouchableOpacity style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>Đăng nhập</Text>
//       </TouchableOpacity>

//       {/* 🔹 ĐĂNG KÝ – ĐẶT Ở ĐÂY */}
//       <TouchableOpacity onPress={onGoRegister}>
//         <Text style={styles.backText}>Chưa có tài khoản? Đăng ký</Text>
//       </TouchableOpacity>

//       {/* 🔹 QUAY LẠI */}
//       <TouchableOpacity onPress={onBack}>
//         <Text style={[styles.backText, { marginTop: 12 }]}>Quay lại</Text>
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
//     backgroundColor: '#2563eb',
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
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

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

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập email và mật khẩu');
      return;
    }

    // ✅ GIẢ LẬP USER ĐẦY ĐỦ
    const user: User = {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
    };

    onLoginSuccess(user); // ✅ KHÔNG CÒN LỖI TYPE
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

      {/* 🔹 ĐĂNG NHẬP */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Đăng nhập</Text>
      </TouchableOpacity>

      {/* 🔹 ĐĂNG KÝ */}
      <TouchableOpacity onPress={onGoRegister}>
        <Text style={styles.backText}>Chưa có tài khoản? Đăng ký</Text>
      </TouchableOpacity>

      {/* 🔹 QUAY LẠI */}
      <TouchableOpacity onPress={onBack}>
        <Text style={[styles.backText, { marginTop: 12 }]}>Quay lại</Text>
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
  backText: {
    marginTop: 16,
    color: '#2563eb',
    textAlign: 'center',
  },
});

