# Patitas Motor 🐾

Motor de gestión para la clínica veterinaria **Patitas**. Administra historiales clínicos, recepción de pacientes y catálogo de servicios usando estructuras de datos enlazadas implementadas desde cero en JavaScript.

## Cómo ejecutar

```bash
# Demo completa v1.0
node src/demo.js

# Suite de pruebas
node pruebas/todo.js

# Pruebas individuales
node pruebas/nodos.js         # MiniReto 1: Nodos
node pruebas/lista.js         # MiniReto 2: Lista enlazada
node pruebas/lista-bordes.js  # MiniReto 3: Casos borde
node pruebas/cola.js          # MiniReto 5: Cola + benchmark
node pruebas/editor.js        # MiniReto 7: Editor deshacer/rehacer
node pruebas/catalogo.js      # MiniReto 9: Catálogo recursivo
node pruebas/rutas.js         # MiniReto 10: Búsqueda y rutas
node pruebas/recursivo.js     # MiniReto 11: Recursión en lista

# Otros scripts
node src/reporte.js            # Reporte v0.1
node src/simulacion.js         # Simulación de sala de espera
node src/integracion.js        # Integración v0.2
```

## Estructura del proyecto

```
patitas-motor/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js              # Nodo genérico (dato + siguiente)
│   │   ├── ListaEnlazada.js     # Lista enlazada simple con operaciones recursivas
│   │   ├── Cola.js              # Cola FIFO con nodos O(1)
│   │   └── Pila.js              # Pila LIFO con nodos
│   ├── dominio/
│   │   ├── RegistroClinico.js   # Registro con Map de historiales
│   │   ├── Editor.js            # Deshacer/rehacer con dos pilas
│   │   ├── Recepcion.js         # Dos colas: urgencias + generales
│   │   └── catalogo.js          # Catálogo anidado con funciones recursivas
│   ├── demo.js                  # Demo v1.0 (5 secciones)
│   ├── reporte.js               # Reporte v0.1
│   ├── simulacion.js            # Simulación sala de espera
│   └── integracion.js           # Integración v0.2
├── pruebas/
│   ├── todo.js                  # Suite completa (38 pruebas)
│   ├── nodos.js                 # Pruebas de Nodo
│   ├── lista.js                 # Pruebas de ListaEnlazada
│   ├── lista-bordes.js          # Casos borde de lista
│   ├── cola.js                  # Pruebas de Cola + benchmark 100k
│   ├── editor.js                # Pruebas de Editor
│   ├── catalogo.js              # Pruebas de catálogo recursivo
│   ├── rutas.js                 # Pruebas de búsqueda/rutas/paquete
│   └── recursivo.js             # Pruebas recursivas + stack overflow
├── bitacora.md                  # Bitácora de los 12 MiniRetos
└── README.md
```

## Tabla de complejidad

| Estructura / Función | Operación | Tiempo | Espacio | Justificación |
|---|---|---|---|---|
| **ListaEnlazada** | agregarAlFinal | O(1) | O(1) | Referencia a cola |
| | agregarAlInicio | O(1) | O(1) | Cambio de cabeza |
| | recorrer | O(n) | O(1) | Iteración lineal |
| | buscar | O(n) | O(1) | Recorrido hasta encontrar |
| | insertarDespuesDe | O(n) | O(1) | Buscar + insertar |
| | eliminar | O(n) | O(1) | Buscar + desenlazar |
| | tamanioRecursivo | O(n) | O(n) | Pila de llamadas |
| | costoTotalRecursivo | O(n) | O(n) | Pila de llamadas |
| **Cola** | encolar / desencolar | O(1) | O(1) | Nodos con frente y final |
| | verFrente / tamanio | O(1) | O(1) | Acceso directo |
| **Pila** | apilar / desapilar | O(1) | O(1) | Operación en tope |
| | verTope / tamanio | O(1) | O(1) | Acceso directo |
| **RegistroClinico** | registrarAtencion | O(1)* | O(1) | Map + agregarAlFinal O(1) |
| | obtenerHistorial | O(1) | O(1) | Map.get |
| **Editor** | agregar / eliminar | O(1)* | O(1) | Delega + apilar |
| | deshacer / rehacer | O(1) | O(1) | Desapilar + replay |
| **Recepcion** | registrar | O(1) | O(1) | Encolar en cola correspondiente |
| | siguiente | O(1) | O(1) | Desencolar con prioridad |
| **Catálogo** | contarServicios | O(n) | O(h) | Recorrido recursivo, h = profundidad |
| | buscarServicio | O(n) | O(h) | DFS con retorno temprano |
| | rutaDeServicio | O(n) | O(h) | DFS acumulando ruta |
| | precioPaquete | O(n) | O(h) | Suma recursiva + descuento una vez |
| | serviciosEnRango | O(n) | O(n) | Recolección filtrada |

\* Amortizado; Map.set es O(1) amortizado.

## Versiones

- **v0.1** — MiniRetos 1–4: Nodo, ListaEnlazada, operaciones CRUD, RegistroClinico con Map
- **v0.2** — MiniRetos 5–8: Cola, Recepcion con prioridad, Pila, Editor deshacer/rehacer, integración
- **v1.0** — MiniRetos 9–12: Catálogo recursivo, búsqueda/rutas/paquetes, operaciones recursivas en lista, demo y suite completa

## Autor

Daniel Andrés Orrego Palacio — Riwi Bootcamp, Clan Ritchie, Cohorte C8+
