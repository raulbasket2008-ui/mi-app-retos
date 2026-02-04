

import { retosDiarios, tiendaVicios } from "./data.js";
import { db } from "./firebase.js";
import { doc, setDoc, getDoc } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const uid = localStorage.getItem("uid");
if (!uid) throw "No autenticado";

const puntosEl = document.getElementById("puntos");
const retosEl = document.getElementById("retos");
const tiendaEl = document.getElementById("tienda");

const hoy = new Date().toDateString();

let puntos = 0;
let completados = [];
let ultimaFecha = null;

/* ---------- CARGAR USUARIO ---------- */
const userRef = doc(db, "users", uid);
const snap = await getDoc(userRef);

if (snap.exists()) {
  const data = snap.data();
  puntos = data.puntos || 0;
  ultimaFecha = data.ultimaFecha;
}

/* ---------- RESET DIARIO ---------- */
if (ultimaFecha !== hoy) {
  if (completados.length < 5) {
    puntos = Math.max(0, puntos - 10);
  }
  completados = [];
}

/* ---------- RENDER ---------- */
puntosEl.textContent = puntos;

retosDiarios.forEach(r => {
  const btn = document.createElement("button");
  btn.className = "border p-2 rounded mb-1";
  btn.innerText = `${r.nombre} (+${r.puntos})`;
  btn.onclick = () => {
    if (completados.includes(r.id)) return;
    completados.push(r.id);
    puntos += r.puntos;
    puntosEl.textContent = puntos;
    btn.disabled = true;
    guardar();
  };
  retosEl.appendChild(btn);
});

tiendaVicios.forEach(v => {
  const btn = document.createElement("button");
  btn.className = "border p-2 rounded mb-1";
  btn.innerText = `${v.nombre} (${v.precio})`;
  btn.onclick = () => {
    if (puntos >= v.precio) {
      puntos -= v.precio;
      puntosEl.textContent = puntos;
      guardar();
    }
  };
  tiendaEl.appendChild(btn);
});

/* ---------- GUARDAR ---------- */
function guardar() {
  setDoc(userRef, {
    puntos,
    ultimaFecha: hoy
  }, { merge: true });
}
