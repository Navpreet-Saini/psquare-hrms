// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDzEWIJwiPOVxQCeCXZFVAYw9zIdv9AO-s",
  authDomain: "psquare-hrms.firebaseapp.com",
  projectId: "psquare-hrms",
  storageBucket: "psquare-hrms.firebasestorage.app",
  messagingSenderId: "989551861099",
  appId: "1:989551861099:web:b51fd23cdaea8979bc402e",
  measurementId: "G-E034K75MMR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
