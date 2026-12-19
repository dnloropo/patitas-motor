// pruebas/catalogo.js — MiniReto 9: Catálogo recursivo

const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require("../src/dominio/catalogo");

console.log("=== MiniReto 9: Catálogo anidado recursivo ===\n");

// contarServicios
const total = contarServicios(catalogo);
console.log(`Total de servicios (hojas): ${total}`);
console.log(`Esperado: 8 (sin Oftalmología)\n`);

// listarCatalogo
console.log("Catálogo completo:");
listarCatalogo(catalogo);

// profundidad
console.log(`\nProfundidad del árbol: ${profundidad(catalogo)}`);
console.log(`Esperado: 3 (Patitas > Cirugías > Esterilización > Gata)\n`);

// Agregar subcategoría "Oftalmología"
console.log("── Agregando Oftalmología ──\n");
catalogo.subcategorias[0].subcategorias.push({
  nombre: "Oftalmología",
  precio: 110000,
});

console.log(`Servicios después de agregar: ${contarServicios(catalogo)}`);
console.log(`Esperado: 9\n`);

console.log("Catálogo actualizado:");
listarCatalogo(catalogo);

// Traza de pila de llamadas
console.log("\n── Traza de pila: contarServicios ──\n");
console.log("contarServicios(Patitas)");
console.log("  → contarServicios(Consultas)");
console.log("    → contarServicios(General) → 1");
console.log("    → contarServicios(Especialista) → 1");
console.log("    → contarServicios(Urgencia) → 1");
console.log("    → contarServicios(Oftalmología) → 1");
console.log("  ← 4");
console.log("  → contarServicios(Cirugías)");
console.log("    → contarServicios(Esterilización)");
console.log("      → contarServicios(Gata) → 1");
console.log("      → contarServicios(Perra) → 1");
console.log("    ← 2");
console.log("    → contarServicios(Limpieza dental) → 1");
console.log("  ← 3");
console.log("  → contarServicios(Vacunas)");
console.log("    → contarServicios(Triple felina) → 1");
console.log("    → contarServicios(Rabia) → 1");
console.log("  ← 2");
console.log("← 8 (antes del Oftalmología: 7, después: 8)");
