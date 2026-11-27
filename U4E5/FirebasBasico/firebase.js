// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyATNFId-U_A6rocPM7IQ6FWJpsbUOcv6vA",
  authDomain: "agenda-escolar-42775.firebaseapp.com",
  projectId: "agenda-escolar-42775",
  storageBucket: "agenda-escolar-42775.firebasestorage.app",
  messagingSenderId: "524176854926",
  appId: "1:524176854926:web:a26630e4350b91bcf29edf",
  measurementId: "G-9SLLVNLPB4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);