// src/Nodo.js — Clase Nodo: pieza mínima de las estructuras enlazadas

class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;
