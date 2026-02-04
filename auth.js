import { auth } from "./firebase.js";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const loginBtn = document.getElementById("login");
const appDiv = document.getElementById("app");

loginBtn.onclick = async () => {
  const provider = new GoogleAuthProvider();
  await signInWithPopup(auth, provider);
};

onAuthStateChanged(auth, user => {
  if (user) {
    loginBtn.classList.add("hidden");
    appDiv.classList.remove("hidden");
    localStorage.setItem("uid", user.uid);
  }
});
