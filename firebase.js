// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyCVb5cISvZQYrp4bFvMxyNsZ54f08VIPYc",

  authDomain: "kal-b084.firebaseapp.com",

  projectId: "kal-b084",

  storageBucket: "kal-b084.firebasestorage.app",

  messagingSenderId: "21288147930",

  appId: "1:21288147930:web:e63b22c15bd47d3cf53ee3"

};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };