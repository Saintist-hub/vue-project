// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore} from 'firebase/firestore';
import { getAuth } from 'firebase/auth'; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvT6ILDPrratip3roVXEgEAdTVnVVRTOg",
  authDomain: "shopopedia-a3b59.firebaseapp.com",
  projectId: "shopopedia-a3b59",
  storageBucket: "shopopedia-a3b59.firebasestorage.app",
  messagingSenderId: "383178440987",
  appId: "1:383178440987:web:42920b6e2afde290dd13be"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); 
const auth = getAuth(app);
export { app as firebaseApp, db, auth };