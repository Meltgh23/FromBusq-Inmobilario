// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhHjL2nwE2WDdAnu81fzbI5eBJXCc5VQA",
  authDomain: "panelagente-61c47.firebaseapp.com",
  projectId: "panelagente-61c47",
  storageBucket: "panelagente-61c47.firebasestorage.app",
  messagingSenderId: "832343407355",
  appId: "1:832343407355:web:4f2855e725b87733f60e5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };