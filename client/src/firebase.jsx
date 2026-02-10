import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0Z0H8aSMA4MmmxJmoU5R8Mue-3uoQues",
  authDomain: "donatebridge-d5799.firebaseapp.com",
  projectId: "donatebridge-d5799",
  storageBucket: "donatebridge-d5799.firebasestorage.app",
  messagingSenderId: "599172681405",
  appId: "1:599172681405:web:421b5f28f9120d3d7eb1d4",
  measurementId: "G-0S4Z0MGQHV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
