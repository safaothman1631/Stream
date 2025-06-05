
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// DEFINE ALL CONFIG VARIABLES FIRST from process.env
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;
const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;

// IMMEDIATELY THROW A CRITICAL ERROR IF API_KEY IS MISSING
// This check runs when the module is first loaded (server or client).
if (!apiKey) {
  throw new Error(
    "CRITICAL_ERROR: Firebase API Key (NEXT_PUBLIC_FIREBASE_API_KEY) is missing or undefined. " +
    "This is essential for Firebase to initialize. \n" +
    "1. Ensure NEXT_PUBLIC_FIREBASE_API_KEY is set in your .env.local file in the project root.\n" +
    "2. Ensure the variable name is exactly NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_KEY_VALUE.\n" +
    "3. IMPORTANT: You MUST restart your Next.js development server (e.g., stop and rerun `npm run dev`) after creating or modifying the .env.local file."
  );
}

// Client-side specific logging for further debugging
if (typeof window !== 'undefined') {
  console.log("Firebase Lib: Attempting to initialize Firebase on the client-side...");
  console.log("Firebase Lib: Client-side visible NEXT_PUBLIC_FIREBASE_API_KEY value is:", process.env.NEXT_PUBLIC_FIREBASE_API_KEY);
  
  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
    // This console.error will appear if the critical throw new Error above was somehow bypassed AND the key is missing on client.
    console.error("Firebase Lib CLIENT-SIDE_CHECK: NEXT_PUBLIC_FIREBASE_API_KEY is UNDEFINED in the browser's process.env. This confirms the key is not reaching client-side code.");
  }
  // You can uncomment these to check other keys on the client if needed
  // console.log("Firebase Lib: Client-side NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN:", process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN);
  // console.log("Firebase Lib: Client-side NEXT_PUBLIC_FIREBASE_PROJECT_ID:", process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
}

// Warnings for other potentially missing (but less immediately critical for init) keys
if (!authDomain) {
  console.warn(
    "Firebase Lib WARNING: Firebase Auth Domain (NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) is missing. Please check .env.local. This can lead to authentication issues."
  );
}
if (!projectId) {
  console.warn(
    "Firebase Lib WARNING: Firebase Project ID (NEXT_PUBLIC_FIREBASE_PROJECT_ID) is missing. Please check .env.local. This can lead to issues with other Firebase services."
  );
}
// Add more warnings here if other keys like storageBucket, messagingSenderId, appId are critical for your app.

const firebaseConfig = {
  apiKey: apiKey, // Use the validated apiKey
  authDomain: authDomain,
  projectId: projectId,
  storageBucket: storageBucket,
  messagingSenderId: messagingSenderId,
  appId: appId,
  measurementId: measurementId, // Optional, often used for Analytics
};

let app: FirebaseApp;
// Initialize Firebase
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0]; // Use the existing app if already initialized
}

const auth: Auth = getAuth(app);

export { app, auth };
