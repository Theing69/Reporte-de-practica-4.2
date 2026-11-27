// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyDdxV5LfiXzrTGWmRaLtq8A_1DkCKIcM2M",
  authDomain: "prueba-55491.firebaseapp.com",
  projectId: "prueba-55491",
  storageBucket: "prueba-55491.firebasestorage.app",
  messagingSenderId: "991277293600",
  appId: "1:991277293600:web:60ad7a7f8e3f4df7549c45",
  measurementId: "G-LHTXFVVK6L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);