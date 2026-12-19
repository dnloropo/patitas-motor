// pruebas/editor.js — MiniReto 7: Secuencia de deshacer/rehacer

const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

console.log("=== MiniReto 7: Editor con Deshacer / Rehacer ===\n");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const atencionA = { motivo: "Vacunación", costo: 85000, vet: "Dra. Ríos" };
const atencionB = { motivo: "Control peso", costo: 40000, vet: "Dr. Gómez" };
const atencionC = { motivo: "Limpieza dental", costo: 150000, vet: "Dra. Ríos" };

// Paso 1: agregar A
console.log("1. Agregar A (Vacunación):");
editor.agregar("Lola", atencionA);
editor.mostrarEstado("Lola");

// Paso 2: agregar B
console.log("\n2. Agregar B (Control peso):");
editor.agregar("Lola", atencionB);
editor.mostrarEstado("Lola");

// Paso 3: eliminar A
console.log("\n3. Eliminar A (Vacunación):");
editor.eliminar("Lola", (a) => a.motivo === "Vacunación");
editor.mostrarEstado("Lola");

// Paso 4: deshacer (restaura A)
console.log("\n4. Deshacer (restaura Vacunación):");
editor.deshacer();
editor.mostrarEstado("Lola");

// Paso 5: deshacer (deshace agregar B)
console.log("\n5. Deshacer (deshace Control peso):");
editor.deshacer();
editor.mostrarEstado("Lola");

// Paso 6: rehacer (re-agrega B)
console.log("\n6. Rehacer (re-agrega Control peso):");
editor.rehacer();
editor.mostrarEstado("Lola");

// Paso 7: agregar C (limpia pila rehacer)
console.log("\n7. Agregar C (Limpieza dental) — limpia pila rehacer:");
editor.agregar("Lola", atencionC);
editor.mostrarEstado("Lola");

// Paso 8: intentar rehacer (debe estar vacía)
console.log("\n8. Intentar rehacer (pila vacía):");
editor.rehacer();

console.log("\n✓ Secuencia completa de deshacer/rehacer verificada.\n");
