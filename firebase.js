// Importações do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCneAVybzDsDuWdasr3lElD57IGm61F6jE",
  authDomain: "crud-06-04-26.firebaseapp.com",
  projectId: "crud-06-04-26",
  storageBucket: "crud-06-04-26.firebasestorage.app",
  messagingSenderId: "942002954163",
  appId: "1:942002954163:web:a2e437e399cb4e3c2f35c6",
  measurementId: "G-1XXRCL7EVY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exporta banco
export { db };
