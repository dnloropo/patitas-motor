// src/catalogo.js — MiniReto 9 y 10: Catálogo anidado con funciones recursivas

const catalogo = {
  nombre: "Patitas",
  subcategorias: [
    {
      nombre: "Consultas",
      subcategorias: [
        { nombre: "General", precio: 50000 },
        { nombre: "Especialista", precio: 90000 },
        { nombre: "Urgencia", precio: 120000 },
      ],
    },
    {
      nombre: "Cirugías",
      subcategorias: [
        {
          nombre: "Esterilización",
          subcategorias: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
        },
        { nombre: "Limpieza dental", precio: 150000 },
      ],
    },
    {
      nombre: "Vacunas",
      subcategorias: [
        { nombre: "Triple felina", precio: 85000 },
        { nombre: "Rabia", precio: 45000 },
      ],
    },
  ],
};

// --- contarServicios: cuenta nodos hoja (con precio) ---
function contarServicios(nodo) {
  if (nodo.precio !== undefined) return 1;
  if (!nodo.subcategorias) return 0;
  let total = 0;
  for (const sub of nodo.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

// --- listarCatalogo: imprime con indentación ---
function listarCatalogo(nodo, nivel = 0) {
  const indent = "  ".repeat(nivel);
  if (nodo.precio !== undefined) {
    console.log(`${indent}• ${nodo.nombre}: $${nodo.precio.toLocaleString()}`);
  } else {
    console.log(`${indent}📁 ${nodo.nombre}`);
    if (nodo.subcategorias) {
      for (const sub of nodo.subcategorias) {
        listarCatalogo(sub, nivel + 1);
      }
    }
  }
}

// --- profundidad: niveles máximos del árbol ---
function profundidad(nodo) {
  if (!nodo.subcategorias) return 0;
  let maxProf = 0;
  for (const sub of nodo.subcategorias) {
    const p = profundidad(sub);
    if (p > maxProf) maxProf = p;
  }
  return 1 + maxProf;
}

// --- MiniReto 10: buscarServicio con retorno temprano ---
function buscarServicio(nodo, nombre) {
  if (nodo.nombre === nombre) return nodo;
  if (!nodo.subcategorias) return null;
  for (const sub of nodo.subcategorias) {
    const resultado = buscarServicio(sub, nombre);
    if (resultado) return resultado; // retorno temprano
  }
  return null;
}

// --- MiniReto 10: rutaDeServicio ---
function rutaDeServicio(nodo, nombre) {
  if (nodo.nombre === nombre) return [nodo.nombre];
  if (!nodo.subcategorias) return null;
  for (const sub of nodo.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta) return [nodo.nombre, ...ruta];
  }
  return null;
}

// --- MiniReto 10: precioPaquete (10% descuento UNA vez, no anidado) ---
function precioPaquete(nodo) {
  const totalBruto = _sumarPrecios(nodo);
  // Descuento del 10% UNA vez sobre la suma plana de todos los servicios
  return Math.round(totalBruto * 0.9);
}

function _sumarPrecios(nodo) {
  if (nodo.precio !== undefined) return nodo.precio;
  if (!nodo.subcategorias) return 0;
  let total = 0;
  for (const sub of nodo.subcategorias) {
    total += _sumarPrecios(sub);
  }
  return total;
}

// --- MiniReto 10: serviciosEnRango ---
function serviciosEnRango(nodo, min, max) {
  const resultados = [];
  function buscar(n) {
    if (n.precio !== undefined) {
      if (n.precio >= min && n.precio <= max) {
        resultados.push(n);
      }
      return;
    }
    if (n.subcategorias) {
      for (const sub of n.subcategorias) {
        buscar(sub);
      }
    }
  }
  buscar(nodo);
  return resultados;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
