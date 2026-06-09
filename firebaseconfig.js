// Import the functions you need from the SDKs you need
//import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBt2Rb-91gSwxUHMs6hUxRd1QBJsWLhr00",
  authDomain: "lapalmaclick-app.firebaseapp.com",
  projectId: "lapalmaclick-app",
  storageBucket: "lapalmaclick-app.firebasestorage.app",
  messagingSenderId: "645110328938",
  appId: "1:645110328938:web:b3b66dc2776429d0b42413",
  measurementId: "G-5ZZXC2YRP0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
const db= getFirestore(app);

export { db };

