// const firebaseConfig = {
//   apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
//   storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
//   projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
//   authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
// };

import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAquUZm9nIuW6vIkFgrKQeiN-Vug1Ygs-I",
  authDomain: "qaya-a252a.firebaseapp.com",
  projectId: "qaya-a252a",
  storageBucket: "qaya-a252a.appspot.com",
  messagingSenderId: "654730279692",
  appId: "1:654730279692:web:6ac35cb5912ed01a0b6729",
  measurementId: "G-QCPPBX1EPV"
};

console.log(firebaseConfig);

const app = initializeApp(firebaseConfig);


export const storage = getStorage(app);

// export default firebaseConfig;