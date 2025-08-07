// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import type { FirebaseApp } from "firebase/app";
import type { Analytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLexIPOX9SdWtzs6e2Ww4tVFZ-3rfhIzE",
  authDomain: "typedetective.firebaseapp.com",
  projectId: "typedetective",
  storageBucket: "typedetective.firebasestorage.app",
  messagingSenderId: "613229468097",
  appId: "1:613229468097:web:e95475fda8bbd81c8ff740",
  measurementId: "G-4N8582DEK9"
};

// Initialize Firebase
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
let analytics: Analytics | undefined;

if (typeof window !== 'undefined') {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

const auth = getAuth(app);

export { app, auth, analytics };
