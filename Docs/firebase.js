import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// La clé Web Firebase est publique par conception : la sécurité vient des règles Firestore.
const firebaseConfig = {
  apiKey: "AIzaSyDibycG6QxQPjXYBk3M4dGGpmCjVKOGDhE",
  authDomain: "lumin-347f2.firebaseapp.com",
  projectId: "lumin-347f2",
  storageBucket: "lumin-347f2.firebasestorage.app",
  messagingSenderId: "101456329043",
  appId: "1:101456329043:web:81ed33bde4c8237a9c09a6",
  measurementId: "G-NM6QN5DRFH"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
isSupported().then(ok => { if (ok) getAnalytics(app); }).catch(() => {});
