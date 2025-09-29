// Import necessary Firebase SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6LMfmGJaUZoloxTryl-v12ru_fnOfCPk",
  authDomain: "collegigo-beb6b.firebaseapp.com",
  projectId: "collegigo-beb6b",
  storageBucket: "collegigo-beb6b.appspot.com", // Fixed storageBucket URL
  messagingSenderId: "998144541112",
  appId: "1:998144541112:web:1516da550a2c027d418f4d",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Firebase Authentication with persistent storage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
