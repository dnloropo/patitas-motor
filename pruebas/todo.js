// pruebas/todo.js — MiniReto 12: Suite de verificación completa

const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const Nodo = require("../src/estructuras/Nodo");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const Recepcion = require("../src/dominio/Recepcion");
const {
  contarServicios,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  catalogo: catalogoPatitas,
} = require("../src/dominio/catalogo");

let ok = 0;
let falla = 0;

function verificar(nombre, resultado, esperado) {
  if (resultado === esperado) {
    console.log(`  OK   ${nombre}`);
    ok++;
  } else {
    console.log(`  FALLA ${nombre} — esperado: ${esperado}, obtenido: ${resultado}`);
    falla++;
  }
}

console.log("╔══════════════════════════════════════════╗");
console.log("║     Patitas Motor — Suite completa       ║");
console.log("╚══════════════════════════════════════════╝\n");

// ── Nodo ──
console.log("── Nodo ──");
const n = new Nodo("dato1");
verificar("Nodo.dato", n.dato, "dato1");
verificar("Nodo.siguiente null", n.siguiente, null);

// ── ListaEnlazada ──
console.log("\n── ListaEnlazada ──");
const lista = new ListaEnlazada();
verificar("lista vacía", lista.estaVacia(), true);
lista.agregarAlFinal({ id: 1 });
lista.agregarAlFinal({ id: 2 });
lista.agregarAlFinal({ id: 3 });
verificar("tamanio 3", lista.obtenerTamanio(), 3);
verificar("estaVacia false", lista.estaVacia(), false);
verificar("aArreglo length", lista.aArreglo().length, 3);

const encontrado = lista.buscar((d) => d.id === 2);
verificar("buscar id=2", encontrado.id, 2);
verificar("buscar inexistente", lista.buscar((d) => d.id === 99), null);

lista.insertarDespuesDe((d) => d.id === 2, { id: 2.5 });
verificar("insertarDespuesDe tamanio", lista.obtenerTamanio(), 4);

lista.eliminar((d) => d.id === 2.5);
verificar("eliminar tamanio", lista.obtenerTamanio(), 3);

lista.agregarAlInicio({ id: 0 });
verificar("agregarAlInicio tamanio", lista.obtenerTamanio(), 4);
verificar("cabeza es id=0", lista.aArreglo()[0].id, 0);

// ── Cola ──
console.log("\n── Cola ──");
const cola = new Cola();
verificar("cola vacía", cola.estaVacia(), true);
cola.encolar("A");
cola.encolar("B");
cola.encolar("C");
verificar("cola tamanio", cola.tamanio(), 3);
verificar("verFrente", cola.verFrente(), "A");
verificar("desencolar", cola.desencolar(), "A");
verificar("tamanio post-desencolar", cola.tamanio(), 2);

// ── Pila ──
console.log("\n── Pila ──");
const pila = new Pila();
verificar("pila vacía", pila.estaVacia(), true);
pila.apilar("X");
pila.apilar("Y");
pila.apilar("Z");
verificar("pila tamanio", pila.tamanio(), 3);
verificar("verTope", pila.verTope(), "Z");
verificar("desapilar", pila.desapilar(), "Z");
verificar("tamanio post-desapilar", pila.tamanio(), 2);

// ── RegistroClinico ──
console.log("\n── RegistroClinico ──");
const reg = new RegistroClinico();
reg.registrarAtencion("Lola", { motivo: "Vacunación", costo: 85000 });
reg.registrarAtencion("Lola", { motivo: "Control", costo: 40000 });
verificar("historial Lola tamanio", reg.obtenerHistorial("Lola").obtenerTamanio(), 2);
verificar("historial inexistente null", reg.obtenerHistorial("Rex"), null);
verificar("mascotas length", reg.mascotas().length, 1);

// ── Editor ──
console.log("\n── Editor ──");
const edReg = new RegistroClinico();
const ed = new Editor(edReg);
ed.agregar("Lola", { motivo: "Vacunación", costo: 85000 });
ed.agregar("Toby", { motivo: "Consulta", costo: 60000 });
verificar("editor mascotas", ed.registro.mascotas().length, 2);
ed.deshacer();
const tobyPost = ed.registro.obtenerHistorial("Toby");
verificar("deshacer: Toby historial vacío", tobyPost ? tobyPost.estaVacia() : true, true);
ed.rehacer();
verificar("rehacer: Toby con historial", ed.registro.obtenerHistorial("Toby").obtenerTamanio(), 1);

// ── Recepcion ──
console.log("\n── Recepcion ──");
const rec = new Recepcion();
rec.registrar({ mascota: "Toby", tipo: "General", motivo: "Control" });
rec.registrar({ mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" });
rec.registrar({ mascota: "Max", tipo: "General", motivo: "Revisión" });
const primero = rec.siguiente();
verificar("urgencia primero", primero.mascota, "Luna");
const segundo = rec.siguiente();
verificar("general después", segundo.mascota, "Toby");

// ── Catálogo ──
console.log("\n── Catálogo ──");
verificar("contarServicios", contarServicios(catalogoPatitas), 8);
verificar("buscarServicio encontrado", buscarServicio(catalogoPatitas, "Esterilización").nombre, "Esterilización");
verificar("buscarServicio no encontrado", buscarServicio(catalogoPatitas, "Rayos X"), null);

const ruta = rutaDeServicio(catalogoPatitas, "Esterilización");
verificar("rutaDeServicio length", ruta.length, 3);
verificar("rutaDeServicio[0]", ruta[0], "Patitas");
verificar("rutaDeServicio[2]", ruta[2], "Esterilización");

const cirugias = catalogoPatitas.subcategorias.find((h) => h.nombre === "Cirugías");
verificar("precioPaquete Cirugías", precioPaquete(cirugias), 702000);

const enRango = serviciosEnRango(catalogoPatitas, 80000, 150000);
verificar("serviciosEnRango count", enRango.length, 4);

// ── Resumen ──
console.log("\n══════════════════════════════════════════");
console.log(`  Resultado: ${ok} OK, ${falla} FALLA`);
if (falla === 0) {
  console.log("  ✓ Todas las pruebas pasaron");
} else {
  console.log("  ✗ Hay pruebas fallidas");
}
console.log("══════════════════════════════════════════");
