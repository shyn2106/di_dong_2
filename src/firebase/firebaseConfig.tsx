import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyB5DKZm0bLDg7GWyRAiNEW5-V_OrIhgoZk",
  authDomain: "ishop-app-4505a.firebaseapp.com",
  projectId: "ishop-app-4505a",
  storageBucket: "ishop-app-4505a.firebasestorage.app",
  messagingSenderId: "803029795382",
  appId: "1:803029795382:web:a2709f22c1fa0ff57d8e97"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
