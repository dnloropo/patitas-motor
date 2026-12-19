// src/Recepcion.js — MiniReto 6: Recepción con dos colas (urgencias + generales)

const Cola = require("../estructuras/Cola");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrar(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  siguiente() {
    // Urgencias siempre tienen prioridad
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    if (!this.generales.estaVacia()) {
      return this.generales.desencolar();
    }
    return null;
  }

  hayPacientes() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }

  pendientes() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }

  pendientesUrgencia() {
    return this.urgencias.tamanio();
  }

  pendientesGenerales() {
    return this.generales.tamanio();
  }
}

module.exports = Recepcion;
