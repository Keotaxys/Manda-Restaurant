import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCdnQE3RSSS-escM5kZHCY6iNvDJ39GAE4",
  authDomain: "manda-restaurant.firebaseapp.com",
  projectId: "manda-restaurant",
  storageBucket: "manda-restaurant.firebasestorage.app",
  messagingSenderId: "8129605121",
  appId: "1:8129605121:web:e78a36095b40984af01a00"
};

// Initialize Firebase (prevent multiple initializations in Next.js dev mode)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});
const storage = getStorage(app);

export { app, db, storage };
