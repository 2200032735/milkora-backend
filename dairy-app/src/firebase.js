import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC5YWAJ_Njh4ue5Ze2DWkel8IwcBG7cfsc",
  authDomain: "milkora-d7e22.firebaseapp.com",
  projectId: "milkora-d7e22",
  storageBucket: "milkora-d7e22.firebasestorage.app",
  messagingSenderId: "362448650297",
  appId: "1:362448650297:web:8bba045dddf5de9d170de8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;