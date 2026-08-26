
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth} from 'firebase/auth';
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyDHCL4JTEM7eP-sismyVcB8MnFoEu4N-yI",
  authDomain: "olx-web-app-1df96.firebaseapp.com",
  projectId: "olx-web-app-1df96",
  storageBucket: "olx-web-app-1df96.firebasestorage.app",
  messagingSenderId: "64306924919",
  appId: "1:64306924919:web:7b1d8f6dc926bfd8b4a572"
};


export const Firebase = initializeApp(firebaseConfig);

export const auth = getAuth(Firebase);
export const db = getFirestore(Firebase);
export const storage = getStorage(Firebase);

console.log("firebase connected successfully",Firebase);