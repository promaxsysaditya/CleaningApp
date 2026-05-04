import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage'; // <-- ADD THIS LINE

const firebaseConfig = {
  // Your existing API keys stay exactly the same here
  apiKey: "AIzaSyCZWxuFXJ939X_C5mbY9coRVFjK7PwfONs",
  authDomain: "cleaning-app-5c915.firebaseapp.com",
  projectId: "cleaning-app-5c915",
  storageBucket: "cleaning-app-5c915.firebasestorage.app",
  messagingSenderId: "288890932629",
  appId: "1:288890932629:web:4157de7babede987d03a9c",
  measurementId: "G-5Q5CP7X9EC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app); // <-- ADD THIS LINE