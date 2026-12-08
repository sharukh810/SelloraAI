
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"



const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "selloraai-3b7ad.firebaseapp.com",
  projectId: "selloraai-3b7ad",
  storageBucket: "selloraai-3b7ad.firebasestorage.app",
  messagingSenderId: "577745386379",
  appId: "1:577745386379:web:f800a40fc00f6fb2038d8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth= getAuth(app)

const provider = new GoogleAuthProvider()

export {auth, provider}