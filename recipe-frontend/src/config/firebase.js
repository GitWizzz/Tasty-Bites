import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig={
apiKey:"AIzaSyCTI1VWEitxzUVuda35Gt8-0B2RErrJMWY",
authDomain:"recipe-7791c.firebaseapp.com",
databaseURL:"https://recipe-7791c-default-rtdb.asia-southeast1.firebasedatabase.app",
projectId:"recipe-7791c",
storageBucket:"recipe-7791c.firebasestorage.app",
messagingSenderId:"179456873206",
appId:"1:179456873206:web:53041a91fe0011c76b52d7",
measurementId:"G-7PT2DGLM3N"
};



// ✅ Initialize only once
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// analytics only runs in browser
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

provider.setCustomParameters({ prompt: "select_account" });

export { auth, provider, analytics };
export default app;
