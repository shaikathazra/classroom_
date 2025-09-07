import firebase from "firebase";
import "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmAL2ocQJtXZ-uTndnxu4qsyrHcwmKx1k",
  authDomain: "yt-classroom-clone-8d88a.firebaseapp.com",
  projectId: "yt-classroom-clone-8d88a",
  storageBucket: "yt-classroom-clone-8d88a.firebasestorage.app",
  messagingSenderId: "398004939242",
  appId: "1:398004939242:web:560e7125530fd65dc92a93"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
const storage = firebase.storage();

export { auth, provider, storage };
export default db;
