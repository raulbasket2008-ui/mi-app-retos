let historialVicios = [];
// 1. Configuración (Usa la tuya de la captura)
const firebaseConfig = {
  apiKey: "AIzaSyAU2LoPDp1bal2UWfJNAcSeCWMRAaDK0Yo",
  authDomain: "habit-ex-cloud.firebaseapp.com",
  projectId: "habit-ex-cloud",
  storageBucket: "habit-ex-cloud.firebasestorage.app",
  messagingSenderId: "181338399208",
  appId: "1:181338399208:web:e99675d333c4857fe0045d",
  measurementId: "G-87R94Z416R"
};

// 2. Importaciones
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let puntosActuales = 0;
let gastosTotales = 0;

// Asegúrate de que esta función existe en tu script.js
// 1. La escala de niveles
const obtenerRango = (pts) => {
    if (pts >= 600) return "👑 LEYENDA";
    if (pts >= 300) return "🛡️ PALADÍN";
    if (pts >= 100) return "⚔️ GUERRERO";
    return "🌱 NOVATO";
};

// 2. La función que fuerza el cambio en pantalla
// SUSTITUYE TU FUNCIÓN POR ESTA:
function actualizarInterfaz() {
    document.getElementById('pts-display').innerText = puntosActuales;
    document.getElementById('gastos-display').innerText = gastosTotales;

    const elNivel = document.getElementById('nivel-usuario');
    if (elNivel) {
        const nuevoRango = obtenerRango(puntosActuales);
        elNivel.innerText = "NIVEL: " + nuevoRango;
        
        // AÑADE ESTO PARA QUE SE VEA EL ESTILO DORADO
        if (puntosActuales >= 600) {
            elNivel.className = "rango-estilo subida-nivel";
        } else {
            elNivel.className = ""; // O la clase que uses para niveles normales
        }
    }
}
// 5. Guardar y Cargar (Firebase)
async function guardarProgreso() {
    await setDoc(doc(db, "usuarios", "raul_user"), {
        puntos: puntosActuales,
        gastos: gastosTotales
    });
}

async function cargarDatos() {
    const docSnap = await getDoc(doc(db, "usuarios", "raul_user"));
    if (docSnap.exists()) {
        const d = docSnap.data();
        puntosActuales = d.puntos || 0;
        gastosTotales = d.gastos || 0;
        historialVicios = d.historial || []; // <--- AÑADE ESTA LÍNEA
        actualizarInterfaz();
        actualizarHistorialUI(); // <--- Y ESTA
    }
}

// 6. Funciones de botones
window.ganarPuntos = function(cantidad) {
    puntosActuales += cantidad;
    actualizarInterfaz();
    guardarProgreso();
};

function actualizarHistorialUI() {
    const lista = document.getElementById('lista-historial');
    if (!lista) return;
    lista.innerHTML = historialVicios.map(v => `
        <li class="flex justify-between bg-slate-700/50 p-2 rounded-lg text-xs border-l-2 border-red-500">
            ${v}
        </li>`).join('') || '<li class="text-gray-500 text-xs italic">Sin vicios aún...</li>';
}

cargarDatos();

