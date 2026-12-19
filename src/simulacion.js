// src/simulacion.js — MiniReto 6: Simulación de sala de espera con prioridad

const Recepcion = require("./dominio/Recepcion");

const recepcion = new Recepcion();

// Datos de la simulación (1 consultorio, cada consulta = 20 min)
const llegadas = [
  { hora: "8:00",  mascota: "Toby",  tipo: "General",  motivo: "Control de vacunas" },
  { hora: "8:05",  mascota: "Max",   tipo: "General",  motivo: "Revisión de piel" },
  { hora: "8:10",  mascota: "Luna",  tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20",  mascota: "Simón", tipo: "General",  motivo: "Corte de uñas" },
  { hora: "8:25",  mascota: "Kira",  tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40",  mascota: "Nala",  tipo: "General",  motivo: "Desparasitación" },
  { hora: "9:00",  mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

console.log("╔══════════════════════════════════════════════════════╗");
console.log("║   SIMULACIÓN DE SALA DE ESPERA — PATITAS MOTOR      ║");
console.log("╚══════════════════════════════════════════════════════╝\n");

// Fase 1: Registro de llegadas
console.log("── Registro de llegadas ──\n");
for (const ll of llegadas) {
  recepcion.registrar(ll);
  const marca = ll.tipo === "Urgencia" ? "🔴" : "🟢";
  console.log(`  ${ll.hora} ${marca} ${ll.mascota.padEnd(7)} [${ll.tipo.padEnd(8)}] ${ll.motivo}`);
}

console.log(`\nTotal registrados: ${recepcion.pendientes()}`);
console.log(`  Urgencias: ${recepcion.pendientesUrgencia()}`);
console.log(`  Generales: ${recepcion.pendientesGenerales()}\n`);

// Fase 2: Atención (1 consultorio, 20 min cada uno)
console.log("── Orden de atención ──\n");

let minutos = 0; // Comienza a las 8:00
let turno = 1;

while (recepcion.hayPacientes()) {
  const paciente = recepcion.siguiente();
  const horaInicio = sumarMinutos("8:00", minutos);
  const horaFin = sumarMinutos("8:00", minutos + 20);
  const marca = paciente.tipo === "Urgencia" ? "🔴" : "🟢";

  console.log(`  Turno ${turno}: ${marca} ${paciente.mascota.padEnd(7)} [${paciente.tipo.padEnd(8)}] ${horaInicio}-${horaFin} | ${paciente.motivo}`);

  minutos += 20;
  turno++;
}

console.log(`\nTodos atendidos. Fin: ${sumarMinutos("8:00", minutos)}`);

// Utilidad para sumar minutos a una hora "HH:MM"
function sumarMinutos(horaBase, mins) {
  const [h, m] = horaBase.split(":").map(Number);
  const totalMin = h * 60 + m + mins;
  const horas = Math.floor(totalMin / 60);
  const minutos = totalMin % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}
