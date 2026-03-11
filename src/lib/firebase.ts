import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBV0K7hQzJtvA_AIeaoc_LUDLL6VzUbGvs",
  authDomain: "jpaction-20a49.firebaseapp.com",
  projectId: "jpaction-20a49",
  storageBucket: "jpaction-20a49.firebasestorage.app",
  messagingSenderId: "691305767789",
  appId: "1:691305767789:web:8d3670dfecfdd1701b7064",
  measurementId: "G-DKKSBHKKD9",
};

let app: FirebaseApp;
let analytics: Analytics | null = null;

export function initFirebase(): Analytics | null {
  if (typeof window === "undefined") return null;
  if (analytics) return analytics;
  app = initializeApp(firebaseConfig);
  analytics = getAnalytics(app);
  return analytics;
}
