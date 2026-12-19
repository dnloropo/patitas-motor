// src/reporte.js — MiniReto 4: Reporte de historiales clínicos (Patitas v0.1)

const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos digitalizados de la clínica
const datos = [
  { mascota: "Lola",  fecha: "2026-02-02", motivo: "Vacunación anual",       veterinario: "Dra. Ríos",  costo: 85000  },
  { mascota: "Lola",  fecha: "2026-03-15", motivo: "Control de peso",        veterinario: "Dr. Gómez",  costo: 40000  },
  { mascota: "Lola",  fecha: "2026-05-20", motivo: "Limpieza dental",        veterinario: "Dra. Ríos",  costo: 150000 },
  { mascota: "Toby",  fecha: "2026-01-10", motivo: "Consulta por cojera",    veterinario: "Dr. Gómez",  costo: 60000  },
  { mascota: "Toby",  fecha: "2026-01-12", motivo: "Radiografía de pata",    veterinario: "Dr. Gómez",  costo: 120000 },
  { mascota: "Toby",  fecha: "2026-04-05", motivo: "Vacunación anual",       veterinario: "Dra. Ríos",  costo: 85000  },
  { mascota: "Mía",   fecha: "2026-02-18", motivo: "Esterilización",         veterinario: "Dra. Ríos",  costo: 280000 },
  { mascota: "Mía",   fecha: "2026-02-25", motivo: "Control posquirúrgico",  veterinario: "Dra. Ríos",  costo: 0      },
];

// Cargar datos
for (const d of datos) {
  registro.registrarAtencion(d.mascota, {
    fecha: d.fecha,
    motivo: d.motivo,
    veterinario: d.veterinario,
    costo: d.costo,
  });
}

// Reporte
console.log("╔══════════════════════════════════════════════╗");
console.log("║     REPORTE DE HISTORIALES — PATITAS v0.1    ║");
console.log("╚══════════════════════════════════════════════╝\n");

for (const mascota of registro.mascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`── ${mascota} (${historial.obtenerTamanio()} atenciones) ──`);

  let total = 0;
  historial.recorrer((a) => {
    console.log(`  ${a.fecha} | ${a.motivo.padEnd(25)} | ${a.veterinario} | $${a.costo.toLocaleString()}`);
    total += a.costo;
  });
  console.log(`  ${"Total:".padEnd(55)} $${total.toLocaleString()}`);

  // Última vacunación usando buscar (recorre en orden, se queda con la última)
  let ultimaVac = null;
  historial.recorrer((a) => {
    if (a.motivo.toLowerCase().includes("vacunación")) {
      ultimaVac = a;
    }
  });
  console.log(`  Última vacunación: ${ultimaVac ? `${ultimaVac.fecha} (${ultimaVac.veterinario})` : "sin registro"}`);
  console.log();
}
