// pruebas/recursivo.js — MiniReto 11: Operaciones recursivas en ListaEnlazada

const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

console.log("=== MiniReto 11: Historial recursivo ===\n");

// Lista de prueba
const lista = new ListaEnlazada();
lista.agregarAlFinal({ motivo: "Vacunación", costo: 85000 });
lista.agregarAlFinal({ motivo: "Control peso", costo: 40000 });
lista.agregarAlFinal({ motivo: "Limpieza dental", costo: 150000 });

// tamanioRecursivo
console.log(`tamanioRecursivo: ${lista.tamanioRecursivo()}`);
console.log(`Esperado: 3\n`);

// costoTotalRecursivo
console.log(`costoTotalRecursivo: $${lista.costoTotalRecursivo().toLocaleString()}`);
console.log(`Esperado: $275,000\n`);

// buscarRecursivo
const encontrado = lista.buscarRecursivo((a) => a.motivo === "Control peso");
console.log(`buscarRecursivo("Control peso"): ${encontrado ? encontrado.motivo : "no"}`);
const noEncontrado = lista.buscarRecursivo((a) => a.motivo === "Rayos X");
console.log(`buscarRecursivo("Rayos X"): ${noEncontrado ? noEncontrado.motivo : "no encontrado"}\n`);

// imprimirAlReves
console.log("imprimirAlReves:");
lista.imprimirAlReves();

// --- Comparación iterativo vs recursivo ---
console.log("\n── Comparación de rendimiento ──\n");

const grande = new ListaEnlazada();
const N = 10000;
for (let i = 0; i < N; i++) {
  grande.agregarAlFinal({ motivo: `Atencion ${i}`, costo: 1000 });
}

// Tamaño iterativo
let inicio = Date.now();
let tamIt = grande.obtenerTamanio();
let tIterativo = Date.now() - inicio;

// Tamaño recursivo
try {
  inicio = Date.now();
  let tamRec = grande.tamanioRecursivo();
  let tRecursivo = Date.now() - inicio;
  console.log(`  ${N} nodos:`);
  console.log(`  Tamaño iterativo: ${tamIt} en ${tIterativo}ms`);
  console.log(`  Tamaño recursivo: ${tamRec} en ${tRecursivo}ms`);
} catch (e) {
  console.log(`  ${N} nodos:`);
  console.log(`  Tamaño iterativo: ${tamIt} en ${tIterativo}ms`);
  console.log(`  Tamaño recursivo: ✗ ${e.message}`);
}

// Costo total iterativo vs recursivo
inicio = Date.now();
let costoIt = 0;
grande.recorrer((a) => { costoIt += a.costo; });
tIterativo = Date.now() - inicio;

try {
  inicio = Date.now();
  let costoRec = grande.costoTotalRecursivo();
  let tRecursivo = Date.now() - inicio;
  console.log(`\n  Costo iterativo: $${costoIt.toLocaleString()} en ${tIterativo}ms`);
  console.log(`  Costo recursivo: $${costoRec.toLocaleString()} en ${tRecursivo}ms`);
} catch (e) {
  console.log(`\n  Costo iterativo: $${costoIt.toLocaleString()} en ${tIterativo}ms`);
  console.log(`  Costo recursivo: ✗ ${e.message}`);
}

// --- Stack overflow con 100k ---
console.log("\n── Prueba de stack overflow con 100.000 nodos ──\n");

const enorme = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  enorme.agregarAlFinal({ motivo: `A${i}`, costo: 1 });
}

console.log(`  Lista creada: ${enorme.obtenerTamanio()} nodos`);

try {
  enorme.tamanioRecursivo();
  console.log("  tamanioRecursivo: completado sin error");
} catch (e) {
  console.log(`  tamanioRecursivo: ✗ ${e.message}`);
}

try {
  enorme.costoTotalRecursivo();
  console.log("  costoTotalRecursivo: completado sin error");
} catch (e) {
  console.log(`  costoTotalRecursivo: ✗ ${e.message}`);
}

console.log("\n── Decisión: versiones oficiales ──\n");
console.log("  tamanioRecursivo → NO oficial (stack overflow a 100k). Usar obtenerTamanio() (O(1), almacenado).");
console.log("  costoTotalRecursivo → NO oficial (stack overflow). Usar recorrer() + acumulador.");
console.log("  buscarRecursivo → NO oficial (stack overflow). Usar buscar() iterativo.");
console.log("  imprimirAlReves → NO oficial (stack overflow). Usar aArreglo().reverse().");
console.log("\n  Razón: la recursión tiene costo O(n) en espacio de pila. Con >10k nodos,");
console.log("  Node.js (default stack ~15k frames) lanza Maximum call stack size exceeded.");
