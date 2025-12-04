// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD4eCKEhyDYEUTSc3903r1W_Ox_uu3ZRkY",
  authDomain: "test-313ca.firebaseapp.com",
  projectId: "test-313ca",
  storageBucket: "test-313ca.firebasestorage.app",
  messagingSenderId: "889901613951",
  appId: "1:889901613951:web:59b120de76271957d6904a",
  measurementId: "G-W420BYD59E"
};

// Initialisation Firebase
const app = initializeApp(firebaseConfig);

// Firestore
const db = getFirestore(app);

export { db }; // ← seulement db
