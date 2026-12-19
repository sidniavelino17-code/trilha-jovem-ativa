import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase web configuration is public client configuration.
 * This public web-app configuration is safe to include in browser code.
 * Never put service-account credentials or Admin SDK secrets here.
 */
const firebaseConfig = {
  apiKey: "AIzaSyAh1ZPmblCwf9RgPA1nG8D49hlRNQCnpD0",
  authDomain: "brincadeiras-a3d5a.firebaseapp.com",
  projectId: "brincadeiras-a3d5a",
  storageBucket: "brincadeiras-a3d5a.firebasestorage.app",
  messagingSenderId: "523793339098",
  appId: "1:523793339098:web:b86fbf717cb0b9f1b58be3",
  measurementId: "G-2VK1S742NG",
};

const hasFirebaseConfig = true;

// Do not initialize browser Auth/Firestore during server-side rendering.
const canInitializeInBrowser = typeof window !== "undefined" && hasFirebaseConfig;

export const firebaseApp: FirebaseApp | null = canInitializeInBrowser
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

export const auth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;
export const db: Firestore | null = firebaseApp ? getFirestore(firebaseApp) : null;
export const googleProvider = new GoogleAuthProvider();

export const isFirebaseConfigured = hasFirebaseConfig;

// Firebase SDK initialization is browser-only to keep SSR requests isolated.
