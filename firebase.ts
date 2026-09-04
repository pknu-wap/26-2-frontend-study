import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC0qbeBG5Tj7YLX59VBwjzJgKcVtJOUSJg",
  authDomain: "nwitter-reloaded-b61a9.firebaseapp.com",
  projectId: "nwitter-reloaded-b61a9",
  storageBucket: "nwitter-reloaded-b61a9.firebasestorage.app",
  messagingSenderId: "247532631267",
  appId: "1:247532631267:web:1b5da104b555fdc24501d6",
  measurementId: "G-5S6TDJWT52"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
