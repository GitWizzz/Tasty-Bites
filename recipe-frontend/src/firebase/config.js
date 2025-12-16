import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCTI1VWEitxzUVuda35Gt8-0B2RErrJMWY",
  authDomain: "recipe-7791c.firebaseapp.com",
  databaseURL: "https://recipe-7791c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "recipe-7791c",
  storageBucket: "recipe-7791c.firebasestorage.app",
  messagingSenderId: "179456873206",
  appId: "1:179456873206:web:53041a91fe0011c76b52d7",
  measurementId: "G-7PT2DGLM3N"
};

// ✅ initialize ONCE
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// services
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

// analytics only in browser
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export { auth, googleProvider, analytics };
export default app;
