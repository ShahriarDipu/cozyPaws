// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-XNHqlnp7uhVkio-pdm--hJK1fInOXf8",
  authDomain: "cozypaws-babaf.firebaseapp.com",
  projectId: "cozypaws-babaf",
  storageBucket: "cozypaws-babaf.firebasestorage.app",
  messagingSenderId: "455124817476",
  appId: "1:455124817476:web:869d471dbe901e3e888e11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);