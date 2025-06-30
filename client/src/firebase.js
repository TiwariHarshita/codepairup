// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ Add this

// Replace this config with yours from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCMJ2RTFbpqMTzH0-ZeNXRRa9uSrtPQswk",
  authDomain: "codepairup.firebaseapp.com",
  projectId: "codepairup",
  storageBucket: "codepairup.firebasestorage.app",
  messagingSenderId: "818818814190",
  appId: "1:818818814190:web:1e74ac5b06c65cf1a2e3ff",
  measurementId: "G-7JSE23EDMM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // ✅ Export this
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();