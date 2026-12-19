// src/integracion.js — MiniReto 8: Integración v0.2 (simulación + editor + corrección)

const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");

console.log("╔══════════════════════════════════════════════════════╗");
console.log("║          PATITAS MOTOR v0.2 — INTEGRACIÓN           ║");
console.log("╚══════════════════════════════════════════════════════╝\n");

// --- Paso 1: Cargar datos base ---
const registro = new RegistroClinico();
const editor = new Editor(registro);

const datosBase = [
  { mascota: "Lola",  fecha: "2026-02-02", motivo: "Vacunación anual",       veterinario: "Dra. Ríos",  costo: 85000  },
  { mascota: "Lola",  fecha: "2026-03-15", motivo: "Control de peso",        veterinario: "Dr. Gómez",  costo: 40000  },
  { mascota: "Lola",  fecha: "2026-05-20", motivo: "Limpieza dental",        veterinario: "Dra. Ríos",  costo: 150000 },
  { mascota: "Toby",  fecha: "2026-01-10", motivo: "Consulta por cojera",    veterinario: "Dr. Gómez",  costo: 60000  },
  { mascota: "Toby",  fecha: "2026-01-12", motivo: "Radiografía de pata",    veterinario: "Dr. Gómez",  costo: 120000 },
  { mascota: "Toby",  fecha: "2026-04-05", motivo: "Vacunación anual",       veterinario: "Dra. Ríos",  costo: 85000  },
  { mascota: "Mía",   fecha: "2026-02-18", motivo: "Esterilización",         veterinario: "Dra. Ríos",  costo: 280000 },
  { mascota: "Mía",   fecha: "2026-02-25", motivo: "Control posquirúrgico",  veterinario: "Dra. Ríos",  costo: 0      },
];

for (const d of datosBase) {
  editor.agregar(d.mascota, { fecha: d.fecha, motivo: d.motivo, veterinario: d.veterinario, costo: d.costo });
}

console.log("── 1. Datos base cargados ──\n");
for (const m of registro.mascotas()) {
  editor.mostrarEstado(m);
}

// --- Paso 2: Simulación de sala de espera ---
console.log("\n── 2. Simulación de recepción ──\n");

const recepcion = new Recepcion();
const llegadas = [
  { hora: "8:00",  mascota: "Toby",  tipo: "General",  motivo: "Control de vacunas" },
  { hora: "8:10",  mascota: "Luna",  tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:25",  mascota: "Kira",  tipo: "Urgencia", motivo: "Herida en pata" },
];

for (const ll of llegadas) {
  recepcion.registrar(ll);
  console.log(`  Registrado: ${ll.mascota} [${ll.tipo}]`);
}

console.log("\n  Atendiendo...");
while (recepcion.hayPacientes()) {
  const p = recepcion.siguiente();
  // Registrar la atención en el historial
  editor.agregar(p.mascota, { fecha: "2026-06-15", motivo: p.motivo, veterinario: "Dra. Ríos", costo: 50000 });
  console.log(`  ✓ ${p.mascota}: ${p.motivo}`);
}

// --- Paso 3: Error de recepcionista (mascota equivocada) ---
console.log("\n── 3. Error de recepcionista ──\n");

console.log("  Error: Se registró una atención a 'Mía' que era para 'Luna'");
editor.agregar("Mía", { fecha: "2026-06-15", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 35000 });
console.log("  Mía antes de corregir:");
editor.mostrarEstado("Mía");

console.log("\n  Deshaciendo el error...");
editor.deshacer();
console.log("  Mía después de deshacer:");
editor.mostrarEstado("Mía");

console.log("\n  Registrando correctamente en Luna...");
editor.agregar("Luna", { fecha: "2026-06-15", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 35000 });

// --- Paso 4: Validación ---
console.log("\n── 4. Validación: sala vacía ──\n");
console.log(`  Sala vacía: ${!recepcion.hayPacientes() ? "✓ Sí" : "✗ No"}`);
console.log(`  Pendientes: ${recepcion.pendientes()}`);

// --- Paso 5: Estado final ---
console.log("\n── 5. Estado final de historiales ──\n");
for (const m of registro.mascotas()) {
  editor.mostrarEstado(m);
  console.log();
}

// Tabla de estructuras
console.log("── Tabla de estructuras usadas ──\n");
console.log("  Estructura      | Dónde se usa           | Por qué");
console.log("  ────────────────┼────────────────────────┼──────────────────────────");
console.log("  ListaEnlazada   | Historial por mascota  | Inserción O(1), recorrido secuencial");
console.log("  Map             | RegistroClinico        | Acceso O(1) por nombre de mascota");
console.log("  Cola (2)        | Recepcion              | FIFO con prioridad de urgencias");
console.log("  Pila (2)        | Editor deshacer/rehacer| LIFO para operaciones inversas");
