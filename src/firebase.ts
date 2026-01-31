// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7frIXL8NXJE6f9GdI_Xyv7fgRYMoR6vY",
  authDomain: "netflix-clone-ff62c.firebaseapp.com",
  projectId: "netflix-clone-ff62c",
  storageBucket: "netflix-clone-ff62c.firebasestorage.app",
  messagingSenderId: "367304770345",
  appId: "1:367304770345:web:651c73a680c3105e556d38",
  measurementId: "G-Q0VPZ1M0ZR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth =getAuth(app)