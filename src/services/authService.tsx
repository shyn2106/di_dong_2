import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

// Đăng ký
export const register = async (email: string, password: string) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  return {
    uid: res.user.uid,
    email: res.user.email,
  };
};

// Đăng nhập
export const login = async (email: string, password: string) => {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return {
    uid: res.user.uid,
    email: res.user.email,
  };
};

// Đăng xuất
export const logout = async () => {
  await signOut(auth);
};
export const resetPassword = (email: string) => {
  return sendPasswordResetEmail(auth, email);
};
