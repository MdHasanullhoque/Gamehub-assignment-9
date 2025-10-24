// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8RC-SMUxkQ6Kh-RXShHeNjpsjfW3cp2M",
  authDomain: "gamehub-3d155.firebaseapp.com",
  projectId: "gamehub-3d155",
  storageBucket: "gamehub-3d155.firebasestorage.app",
  messagingSenderId: "733982828397",
  appId: "1:733982828397:web:3e2223975c9991653e9c64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);