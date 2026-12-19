// pruebas/cola.js — MiniReto 5: Cola FIFO + comparación con Array

const Cola = require("../src/estructuras/Cola");

console.log("=== MiniReto 5: Cola (FIFO) ===\n");

// --- 5 turnos de sala de espera ---
const sala = new Cola();
const turnos = [
  { mascota: "Lola", motivo: "Vacunación" },
  { mascota: "Toby", motivo: "Control" },
  { mascota: "Max", motivo: "Desparasitación" },
  { mascota: "Luna", motivo: "Urgencia" },
  { mascota: "Rocky", motivo: "Revisión" },
];

for (const t of turnos) {
  sala.encolar(t);
  console.log(`  Encolado: ${t.mascota} (${t.motivo}) — tamaño: ${sala.tamanio()}`);
}

console.log(`\nFrente de la cola: ${sala.verFrente().mascota}`);
console.log(`Tamaño: ${sala.tamanio()}\n`);

console.log("Atendiendo pacientes:");
while (!sala.estaVacia()) {
  const atendido = sala.desencolar();
  console.log(`  Atendido: ${atendido.mascota} — quedan: ${sala.tamanio()}`);
}
console.log(`Cola vacía: ${sala.estaVacia()}`);

// --- Comparación Cola vs Array push/shift a 100k ---
console.log("\n=== Comparación de rendimiento: Cola vs Array (100.000 elementos) ===\n");

const N = 100000;

// Cola con nodos
let inicio = Date.now();
const colaTest = new Cola();
for (let i = 0; i < N; i++) colaTest.encolar(i);
for (let i = 0; i < N; i++) colaTest.desencolar();
let tiempoCola = Date.now() - inicio;

// Array push/shift
inicio = Date.now();
const arrTest = [];
for (let i = 0; i < N; i++) arrTest.push(i);
for (let i = 0; i < N; i++) arrTest.shift();
let tiempoArr = Date.now() - inicio;

console.log(`  Cola (nodos):    ${tiempoCola} ms`);
console.log(`  Array (push/shift): ${tiempoArr} ms`);
console.log(`  Diferencia: Array es ${(tiempoArr / Math.max(tiempoCola, 1)).toFixed(1)}x más lento`);
console.log(`\n  ¿Por qué? Array.shift() es O(n) — desplaza todos los elementos.`);
console.log(`  Cola.desencolar() es O(1) — solo cambia la referencia del frente.\n`);
