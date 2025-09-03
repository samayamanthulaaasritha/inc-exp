import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyCluM0yb_Fk5QD9w1kXXfo6Ep_L41hkhK4",
  authDomain: "inc-exp-8754d.firebaseapp.com",
  projectId: "inc-exp-8754d",
  storageBucket: "inc-exp-8754d.firebasestorage.app",
  messagingSenderId: "1048017599210",
  appId: "1:1048017599210:web:3ff37c9132da967ac3f593",
  measurementId: "G-ZLKNYPEW74"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;