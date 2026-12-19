// src/demo.js — MiniReto 12: Demostración completa Patitas Motor v1.0

const {
  contarServicios,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  catalogo: catalogoPatitas,
} = require("./dominio/catalogo");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");

console.log("╔══════════════════════════════════════════════╗");
console.log("║        PATITAS MOTOR — Demo v1.0            ║");
console.log("╚══════════════════════════════════════════════╝\n");

// ── Sección 1: Catálogo ──
console.log("━━━ Sección 1: Catálogo de servicios ━━━\n");
listarCatalogo(catalogoPatitas);
console.log(`\nTotal de servicios base: ${contarServicios(catalogoPatitas)}`);
const rango = serviciosEnRango(catalogoPatitas, 80000, 150000);
console.log(`Servicios entre $80.000 y $150.000 (${rango.length}):`);
rango.forEach((s) => console.log(`  - ${s.nombre}: $${s.precio.toLocaleString()}`));

// ── Sección 2: Simulación de sala de espera ──
console.log("\n━━━ Sección 2: Simulación de sala de espera ━━━\n");
const recepcion = new Recepcion();
const turnos = [
  { hora: "8:00", mascota: "Toby", tipo: "general", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "general", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "general", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "general", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "urgencia", motivo: "Dificultad para respirar" },
];
turnos.forEach((t) => {
  recepcion.registrar({ mascota: t.mascota, tipo: t.tipo === "urgencia" ? "Urgencia" : "General", motivo: t.motivo });
  console.log(`  ${t.hora} → ${t.mascota} [${t.tipo}] ${t.motivo}`);
});
console.log(`\nUrgencias en espera: ${recepcion.urgencias.tamanio()}`);
console.log(`Generales en espera: ${recepcion.generales.tamanio()}`);
console.log("\nOrden de atención:");
let turno = 1;
while (recepcion.hayPacientes()) {
  const paciente = recepcion.siguiente();
  const icono = paciente.tipo === "Urgencia" ? "🔴" : "🟢";
  console.log(`  ${turno}. ${icono} ${paciente.mascota} — ${paciente.motivo}`);
  turno++;
}

// ── Sección 3: Corrección con Editor (deshacer/rehacer) ──
console.log("\n━━━ Sección 3: Corrección de error con Editor ━━━\n");
const registro = new RegistroClinico();
const editor = new Editor(registro);
editor.agregar("Lola", { motivo: "Vacunación", costo: 85000, fecha: "02/02/2026" });
editor.agregar("Toby", { motivo: "Consulta cojera", costo: 60000, fecha: "10/01/2026" });
console.log("Registros iniciales:");
editor.registro.mascotas().forEach((m) => {
  const h = editor.registro.obtenerHistorial(m);
  console.log(`  ${m}: ${h.obtenerTamanio()} atención(es)`);
});

// Error: registrar en mascota equivocada
editor.agregar("Toby", { motivo: "Esterilización", costo: 280000, fecha: "15/03/2026" });
console.log("\n⚠ Error: se registró Esterilización en Toby en vez de Mía");
console.log(`  Toby tiene: ${editor.registro.obtenerHistorial("Toby").obtenerTamanio()} atenciones`);

// Deshacer
editor.deshacer();
console.log("\n↩ Deshacer ejecutado");
console.log(`  Toby tiene: ${editor.registro.obtenerHistorial("Toby").obtenerTamanio()} atenciones`);

// Registrar correctamente
editor.agregar("Mía", { motivo: "Esterilización", costo: 280000, fecha: "15/03/2026" });
console.log("\n✓ Registrado correctamente en Mía");
console.log(`  Mía tiene: ${editor.registro.obtenerHistorial("Mía").obtenerTamanio()} atención(es)`);

// ── Sección 4: Historiales clínicos ──
console.log("\n━━━ Sección 4: Historiales clínicos ━━━\n");
const registro2 = new RegistroClinico();
// Lola
registro2.registrarAtencion("Lola", { motivo: "Vacunación", costo: 85000, fecha: "02/02/2026", doctor: "Dra. Ríos" });
registro2.registrarAtencion("Lola", { motivo: "Control peso", costo: 40000, fecha: "15/03/2026", doctor: "Dr. Gómez" });
registro2.registrarAtencion("Lola", { motivo: "Limpieza dental", costo: 150000, fecha: "20/05/2026", doctor: "Dra. Ríos" });
// Toby
registro2.registrarAtencion("Toby", { motivo: "Consulta cojera", costo: 60000, fecha: "10/01/2026", doctor: "Dr. Gómez" });
registro2.registrarAtencion("Toby", { motivo: "Radiografía pata", costo: 120000, fecha: "12/01/2026", doctor: "Dr. Gómez" });
registro2.registrarAtencion("Toby", { motivo: "Vacunación", costo: 85000, fecha: "02/02/2026", doctor: "Dra. Ríos" });
// Mía
registro2.registrarAtencion("Mía", { motivo: "Esterilización", costo: 280000, fecha: "15/03/2026", doctor: "Dra. Ríos" });
registro2.registrarAtencion("Mía", { motivo: "Control posquirúrgico", costo: 0, fecha: "22/03/2026", doctor: "Dra. Ríos" });

registro2.mascotas().forEach((mascota) => {
  const historial = registro2.obtenerHistorial(mascota);
  let total = 0;
  historial.recorrer((a) => { total += a.costo; });
  console.log(`  ${mascota} (${historial.obtenerTamanio()} atenciones) — Total: $${total.toLocaleString()}`);
  historial.recorrer((a) => {
    console.log(`    ${a.fecha} | ${a.motivo} | $${a.costo.toLocaleString()} | ${a.doctor}`);
  });
});

// ── Sección 5: Búsqueda, ruta y paquete ──
console.log("\n━━━ Sección 5: Búsqueda, ruta y paquete ━━━\n");

const limpieza = buscarServicio(catalogoPatitas, "Limpieza dental");
console.log(`buscarServicio("Limpieza dental"):`);
if (limpieza) {
  console.log(`  Encontrado: ${limpieza.nombre} — $${limpieza.precio.toLocaleString()}`);
}

const esterilizacion = buscarServicio(catalogoPatitas, "Esterilización");
console.log(`buscarServicio("Esterilización"):`);
if (esterilizacion) {
  console.log(`  Encontrado: ${esterilizacion.nombre} (subcategoría con ${esterilizacion.subcategorias.length} opciones)`);
}

const ruta = rutaDeServicio(catalogoPatitas, "Esterilización");
console.log(`\nrutaDeServicio("Esterilización"):`);
console.log(`  ${ruta.join(" → ")}`);

const paqueteCirugias = precioPaquete(
  catalogoPatitas.subcategorias.find((h) => h.nombre === "Cirugías")
);
console.log(`\nprecioPaquete(Cirugías) con 10% de descuento:`);
console.log(`  $${paqueteCirugias.toLocaleString()}`);

console.log("\n╔══════════════════════════════════════════════╗");
console.log("║          Demo v1.0 completada ✓             ║");
console.log("╚══════════════════════════════════════════════╝");
