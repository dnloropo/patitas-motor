// src/Editor.js — MiniReto 7: Editor con deshacer/rehacer usando dos pilas

const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ accion: "agregar", mascota, atencion });
    // Al hacer algo nuevo, se limpia la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) return false;

    const encontrado = historial.buscar(condicion);
    if (!encontrado) return false;

    historial.eliminar(condicion);
    this.pilaDeshacer.apilar({ accion: "eliminar", mascota, atencion: encontrado });
    this.pilaRehacer = new Pila();
    return true;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      console.log("  ⚠ Nada que deshacer");
      return false;
    }

    const op = this.pilaDeshacer.desapilar();

    if (op.accion === "agregar") {
      // Deshacer un agregar = eliminar la atención
      const historial = this.registro.obtenerHistorial(op.mascota);
      historial.eliminar((a) => a === op.atencion);
    } else if (op.accion === "eliminar") {
      // Deshacer un eliminar = volver a agregar la atención
      this.registro.registrarAtencion(op.mascota, op.atencion);
    }

    this.pilaRehacer.apilar(op);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      console.log("  ⚠ Nada que rehacer");
      return false;
    }

    const op = this.pilaRehacer.desapilar();

    if (op.accion === "agregar") {
      // Rehacer un agregar = volver a agregar
      this.registro.registrarAtencion(op.mascota, op.atencion);
    } else if (op.accion === "eliminar") {
      // Rehacer un eliminar = volver a eliminar
      const historial = this.registro.obtenerHistorial(op.mascota);
      historial.eliminar((a) => a === op.atencion);
    }

    this.pilaDeshacer.apilar(op);
    return true;
  }

  mostrarEstado(mascota) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial || historial.estaVacia()) {
      console.log(`  ${mascota}: (sin atenciones)`);
      return;
    }
    console.log(`  ${mascota} (${historial.obtenerTamanio()} atenciones):`);
    historial.recorrer((a) => {
      console.log(`    - ${a.motivo} ($${a.costo.toLocaleString()})`);
    });
  }
}

module.exports = Editor;
