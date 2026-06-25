// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnp8TuXOj0LgV9FwR1YYLuWaYkbs0Cf5g",
  authDomain: "auth-03-04-2006.firebaseapp.com",
  projectId: "auth-03-04-2006",
  storageBucket: "auth-03-04-2006.firebasestorage.app",
  messagingSenderId: "731525219705",
  appId: "1:731525219705:web:a81c37b5a3449b70d0dba8",
  measurementId: "G-7PT1T0L7P1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;