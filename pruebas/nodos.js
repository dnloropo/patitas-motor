// pruebas/nodos.js — MiniReto 1: La consulta cero
// Crear nodos, enlazarlos y recorrerlos manualmente

const Nodo = require("../src/estructuras/Nodo");

// Tres atenciones de Lola, una gata de 4 años
const nodo1 = new Nodo({
  fecha: "2026-02-02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const nodo2 = new Nodo({
  fecha: "2026-03-15",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const nodo3 = new Nodo({
  fecha: "2026-05-20",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// Enlazar manualmente en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

// Recorrer e imprimir cada atención
console.log("=== Historial de Lola (gata, 4 años) ===\n");
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString()}`);
  actual = actual.siguiente;
}

// Calcular costo total con otro recorrido
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`\nCosto total del historial: $${total.toLocaleString()}`);

// --- Demostración del enlace perdido ---
console.log("\n=== Enlace perdido (demostración) ===");
nodo1.siguiente = null; // "Perdemos" el enlace al segundo nodo
console.log("Se asignó null al siguiente del primer nodo.");
console.log("Intentando recorrer de nuevo:");
actual = cabeza;
let count = 0;
while (actual !== null) {
  count++;
  actual = actual.siguiente;
}
console.log(`Solo se visitaron ${count} nodo(s) de 3.`);
console.log("Los nodos 2 y 3 siguen en memoria pero son inalcanzables desde cabeza.");
