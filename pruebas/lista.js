// pruebas/lista.js — MiniReto 2: Pruebas de ListaEnlazada

const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

let errores = 0;

function verificar(nombre, condicion) {
  if (condicion) {
    console.log(`  ✓ ${nombre}`);
  } else {
    console.log(`  ✗ ${nombre}`);
    errores++;
  }
}

console.log("=== Pruebas de ListaEnlazada ===\n");

// Caso 1: Lista vacía
console.log("Caso 1: Lista vacía");
const lista1 = new ListaEnlazada();
verificar("estaVacia() → true", lista1.estaVacia() === true);
verificar("cabeza → null", lista1.cabeza === null);
verificar("cola → null", lista1.cola === null);
verificar("tamanio → 0", lista1.tamanio === 0);

// Caso 2: Agregar al final en lista vacía
console.log("\nCaso 2: agregarAlFinal en lista vacía");
lista1.agregarAlFinal("A");
verificar("cabeza y cola apuntan al mismo nodo", lista1.cabeza === lista1.cola);
verificar("cabeza.dato → A", lista1.cabeza.dato === "A");
verificar("tamanio → 1", lista1.tamanio === 1);

// Caso 3: Agregar al final con varios nodos
console.log("\nCaso 3: agregarAlFinal con varios nodos");
lista1.agregarAlFinal("B");
lista1.agregarAlFinal("C");
verificar("cabeza.dato → A", lista1.cabeza.dato === "A");
verificar("cola.dato → C", lista1.cola.dato === "C");
verificar("tamanio → 3", lista1.tamanio === 3);
const arr1 = lista1.aArreglo();
verificar("orden: [A, B, C]", arr1.join(",") === "A,B,C");

// Caso 4: Agregar al inicio en lista vacía
console.log("\nCaso 4: agregarAlInicio en lista vacía");
const lista2 = new ListaEnlazada();
lista2.agregarAlInicio("X");
verificar("cabeza y cola apuntan al mismo nodo", lista2.cabeza === lista2.cola);
verificar("cabeza.dato → X", lista2.cabeza.dato === "X");
verificar("tamanio → 1", lista2.tamanio === 1);

// Caso 5: Agregar al inicio con un nodo
console.log("\nCaso 5: agregarAlInicio con un nodo existente");
lista2.agregarAlInicio("W");
verificar("cabeza.dato → W", lista2.cabeza.dato === "W");
verificar("cola.dato → X", lista2.cola.dato === "X");
verificar("tamanio → 2", lista2.tamanio === 2);

// Caso 6: Agregar al inicio con varios nodos
console.log("\nCaso 6: agregarAlInicio con varios nodos");
lista2.agregarAlInicio("V");
verificar("cabeza.dato → V", lista2.cabeza.dato === "V");
verificar("cola.dato → X", lista2.cola.dato === "X");
verificar("tamanio → 3", lista2.tamanio === 3);
const arr2 = lista2.aArreglo();
verificar("orden: [V, W, X]", arr2.join(",") === "V,W,X");
verificar("cola.siguiente → null", lista2.cola.siguiente === null);

console.log(`\n${errores === 0 ? "Todas las pruebas pasaron ✓" : `${errores} prueba(s) fallaron`}`);
