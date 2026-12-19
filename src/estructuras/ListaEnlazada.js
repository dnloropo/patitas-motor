// src/ListaEnlazada.js — Lista enlazada con cabeza, cola y tamaño

const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // --- MiniReto 3: buscar, insertarDespuesDe, eliminar ---

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    if (this.estaVacia()) return null;

    // Caso: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza.dato;
      if (this.cabeza === this.cola) {
        this.cabeza = null;
        this.cola = null;
      } else {
        this.cabeza = this.cabeza.siguiente;
      }
      this.tamanio--;
      return eliminado;
    }

    // Caso: eliminar nodo intermedio o cola
    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const eliminado = actual.dato;
        anterior.siguiente = actual.siguiente;
        if (actual === this.cola) {
          this.cola = anterior;
        }
        this.tamanio--;
        return eliminado;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return null;
  }

  // --- MiniReto 11: Operaciones recursivas ---

  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) return 0;
      return 1 + contar(nodo.siguiente);
    }
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) return 0;
      return (nodo.dato.costo || 0) + sumar(nodo.siguiente);
    }
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    function buscarEn(nodo) {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarEn(nodo.siguiente);
    }
    return buscarEn(this.cabeza);
  }

  imprimirAlReves() {
    function imprimir(nodo) {
      if (nodo === null) return;
      imprimir(nodo.siguiente);
      const a = nodo.dato;
      if (a.fecha && a.motivo) {
        console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString()}`);
      } else {
        console.log(`  ${JSON.stringify(a)}`);
      }
    }
    imprimir(this.cabeza);
  }
}

module.exports = ListaEnlazada;
