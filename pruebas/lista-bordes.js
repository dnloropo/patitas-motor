// pruebas/lista-bordes.js — MiniReto 3: Casos borde de buscar, insertarDespuesDe, eliminar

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

console.log("=== Pruebas de casos borde ===\n");

// Caso 1: Eliminar en lista vacía
console.log("Caso 1: Eliminar en lista vacía");
const l1 = new ListaEnlazada();
const r1 = l1.eliminar((d) => d === "A");
verificar("devuelve null", r1 === null);
verificar("tamanio sigue 0", l1.tamanio === 0);

// Caso 2: Eliminar el único nodo
console.log("\nCaso 2: Eliminar el único nodo");
const l2 = new ListaEnlazada();
l2.agregarAlFinal("A");
const r2 = l2.eliminar((d) => d === "A");
verificar("devuelve 'A'", r2 === "A");
verificar("cabeza → null", l2.cabeza === null);
verificar("cola → null", l2.cola === null);
verificar("tamanio → 0", l2.tamanio === 0);

// Caso 3: Eliminar la cabeza (con más nodos)
console.log("\nCaso 3: Eliminar la cabeza");
const l3 = new ListaEnlazada();
l3.agregarAlFinal("A");
l3.agregarAlFinal("B");
l3.agregarAlFinal("C");
const r3 = l3.eliminar((d) => d === "A");
verificar("devuelve 'A'", r3 === "A");
verificar("nueva cabeza.dato → B", l3.cabeza.dato === "B");
verificar("cola.dato → C", l3.cola.dato === "C");
verificar("tamanio → 2", l3.tamanio === 2);

// Caso 4: Eliminar la cola
console.log("\nCaso 4: Eliminar la cola");
const l4 = new ListaEnlazada();
l4.agregarAlFinal("A");
l4.agregarAlFinal("B");
l4.agregarAlFinal("C");
const r4 = l4.eliminar((d) => d === "C");
verificar("devuelve 'C'", r4 === "C");
verificar("nueva cola.dato → B", l4.cola.dato === "B");
verificar("cola.siguiente → null", l4.cola.siguiente === null);
verificar("tamanio → 2", l4.tamanio === 2);

// Caso 5: Eliminar algo que no existe
console.log("\nCaso 5: Eliminar dato inexistente");
const l5 = new ListaEnlazada();
l5.agregarAlFinal("A");
l5.agregarAlFinal("B");
const r5 = l5.eliminar((d) => d === "Z");
verificar("devuelve null", r5 === null);
verificar("tamanio no cambia → 2", l5.tamanio === 2);
verificar("lista intacta: [A,B]", l5.aArreglo().join(",") === "A,B");

// Caso 6: Insertar después de la cola
console.log("\nCaso 6: Insertar después de la cola");
const l6 = new ListaEnlazada();
l6.agregarAlFinal("A");
l6.agregarAlFinal("B");
l6.insertarDespuesDe((d) => d === "B", "C");
verificar("cola.dato → C", l6.cola.dato === "C");
verificar("cola.siguiente → null", l6.cola.siguiente === null);
verificar("tamanio → 3", l6.tamanio === 3);
verificar("orden: [A,B,C]", l6.aArreglo().join(",") === "A,B,C");

// Buscar
console.log("\nCaso extra: Buscar");
const l7 = new ListaEnlazada();
l7.agregarAlFinal({ nombre: "Lola", tipo: "gata" });
l7.agregarAlFinal({ nombre: "Toby", tipo: "perro" });
const encontrado = l7.buscar((d) => d.nombre === "Toby");
verificar("buscar Toby lo encuentra", encontrado && encontrado.nombre === "Toby");
const noExiste = l7.buscar((d) => d.nombre === "Rex");
verificar("buscar Rex devuelve null", noExiste === null);

console.log(`\n${errores === 0 ? "Todas las pruebas pasaron ✓" : `${errores} prueba(s) fallaron`}`);
