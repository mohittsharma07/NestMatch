import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB0-CzTOuU50ElAQpHXeQ9LfSOG6dvJiTM",
  authDomain: "nestmatch-d889c.firebaseapp.com",
  projectId: "nestmatch-d889c",
  storageBucket: "nestmatch-d889c.firebasestorage.app",
  messagingSenderId: "504701421869",
  appId: "1:504701421869:web:76dc5702ee0dae7f9e2ba4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
