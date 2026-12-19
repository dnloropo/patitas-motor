# Bitácora — Motor Patitas

## MiniReto 1: La consulta cero

### Diagrama de nodos

```
cabeza
  ↓
[Vacunación] → [Control peso] → [Limpieza dental] → null
  02/02           15/03             20/05
  $85.000         $40.000           $150.000
```

### Enlace perdido

Al asignar `nodo1.siguiente = null`:

```
cabeza
  ↓
[Vacunación] → null    [Control peso] → [Limpieza dental] → null
                        (inalcanzable)    (inalcanzable)
```

**¿Qué ocurre?** El recorrido con `while (actual !== null)` solo visita el primer nodo porque `actual.siguiente` es `null` inmediatamente. Los nodos 2 y 3 siguen existiendo en memoria pero no se pueden alcanzar desde `cabeza`. En un sistema real esto significaría perder el historial clínico del paciente — exactamente el problema que describía la directora con las carpetas físicas.

## MiniReto 2: El historial clínico como lista

### Dibujos previos: ¿qué referencias cambian?

**Agregar al final en lista vacía:**
```
Antes: cabeza → null, cola → null, tamaño = 0
Después: cabeza → [A] ← cola, tamaño = 1
```

**Agregar al final con un nodo:**
```
Antes: cabeza → [A] ← cola
Después: cabeza → [A] → [B] ← cola, tamaño = 2
Cambia: cola.siguiente = nuevo, cola = nuevo
```

**Agregar al final con varios nodos:**
```
Antes: cabeza → [A] → [B] ← cola
Después: cabeza → [A] → [B] → [C] ← cola, tamaño = 3
Cambia: cola.siguiente = nuevo, cola = nuevo (mismos dos cambios siempre)
```

**Agregar al inicio en lista vacía:** igual que al final.

**Agregar al inicio con un nodo:**
```
Antes: cabeza → [A] ← cola
Después: cabeza → [W] → [A] ← cola, tamaño = 2
Cambia: nuevo.siguiente = cabeza, cabeza = nuevo
```

**Agregar al inicio con varios nodos:**
```
Antes: cabeza → [W] → [A] ← cola
Después: cabeza → [V] → [W] → [A] ← cola, tamaño = 3
Cambia: nuevo.siguiente = cabeza, cabeza = nuevo (mismos dos cambios siempre)
```

### Complejidad de cada método

| Método | Complejidad |
|--------|-------------|
| agregarAlFinal | O(1) — solo actualiza cola |
| agregarAlInicio | O(1) — solo actualiza cabeza |
| recorrer | O(n) — visita cada nodo |
| aArreglo | O(n) — recorre toda la lista |
| estaVacia | O(1) — compara tamanio |
| obtenerTamanio | O(1) — retorna propiedad |

## MiniReto 3: Corregir el historial

### Dibujos de los tres casos de eliminación

**Eliminar la cabeza:**
```
Antes:  cabeza → [A] → [B] → [C] ← cola
Después: cabeza → [B] → [C] ← cola
Cambio: cabeza = cabeza.siguiente
```

**Eliminar nodo intermedio (B):**
```
Antes:  cabeza → [A] → [B] → [C] ← cola
Después: cabeza → [A] → [C] ← cola
Cambio: anterior.siguiente = actual.siguiente
```

**Eliminar la cola:**
```
Antes:  cabeza → [A] → [B] → [C] ← cola
Después: cabeza → [A] → [B] ← cola (B.siguiente = null)
Cambio: anterior.siguiente = null, cola = anterior
```

### Complejidad de cada operación

| Operación | Complejidad | Justificación |
|-----------|-------------|---------------|
| buscar | O(n) | Recorre hasta encontrar |
| insertarDespuesDe | O(n) | Busca el nodo, luego inserta en O(1) |
| eliminar cabeza | O(1) | Solo cambia referencia cabeza |
| eliminar intermedio | O(n) | Necesita encontrar el anterior |
| eliminar cola | O(n) | Debe recorrer para encontrar el penúltimo nodo |

**¿Por qué eliminar la cola requiere recorrer?** En una lista simplemente enlazada cada nodo apunta al siguiente, pero no al anterior. Para actualizar la cola necesitamos que el penúltimo nodo (el nuevo cola) tenga `siguiente = null`, y la única forma de llegar a él es recorrer desde la cabeza.

## MiniReto 4: Patitas v0.1

### Decisión de estructura
Usé `Map` para almacenar historiales por mascota. Cada clave es el nombre de la mascota y el valor es una `ListaEnlazada` de atenciones.

### Tabla: Lista enlazada vs Arreglo

| Criterio | ListaEnlazada | Array |
|----------|---------------|-------|
| Agregar al final | O(1) con ref a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) — desplaza todos |
| Eliminar intermedio | O(n) buscar + O(1) reenlazar | O(n) — desplaza todos |
| Acceso por índice | O(n) — recorrer | O(1) — directo |
| Memoria | Nodos dispersos + refs | Bloque contiguo |

**Conclusión**: Para un historial donde siempre agregamos al final y recorremos en orden, ambas sirven. La lista enlazada gana cuando hay muchas inserciones/eliminaciones en posiciones intermedias (corregir historiales). El arreglo gana si necesitamos acceso aleatorio por índice.

### Datos cargados
- Lola: 3 atenciones, total $275.000 (vacunación, control peso, limpieza dental)
- Toby: 3 atenciones, total $265.000 (cojera, radiografía, vacunación)
- Mía: 2 atenciones, total $280.000 (esterilización, control posquirúrgico $0)

## MiniReto 5: Sala de espera (Cola FIFO)

### Operaciones O(1)
Todas las operaciones son O(1) porque mantenemos referencia a `frente` y `final`:
- encolar: nuevo nodo al final, final.siguiente = nuevo, final = nuevo
- desencolar: dato = frente.dato, frente = frente.siguiente
- verFrente: retorna frente.dato

### Benchmark 100k: Cola vs Array
- Cola (nodos): 16ms
- Array (push/shift): 725ms
- Array.shift() es O(n) porque desplaza todos los elementos

## MiniReto 6: Urgencias primero (Recepción con dos colas)

### Lógica de prioridad
Recepcion tiene dos colas: `urgencias` y `generales`. El método `siguiente()` siempre desencola de urgencias primero. Solo cuando urgencias está vacía, atiende generales.

### Resultado de la simulación
- 3 urgencias atendidas primero: Luna (intoxicación), Kira (herida), Rocky (respiración)
- 4 generales después: Toby, Max, Simón, Nala
- Fin: 10:20 (7 pacientes × 20 min = 140 min desde las 8:00)

### Problema: ¿es justo?
Con esta lógica, si llegan urgencias continuamente los generales nunca se atienden (inanición). Soluciones posibles: tiempo máximo de espera, ratio urgencia/general, o aging de prioridad.

## MiniReto 7: Deshacer y rehacer (Pila + Editor)

### Patrón de dos pilas
El Editor usa dos pilas: `pilaDeshacer` y `pilaRehacer`.
- Cada acción (agregar/eliminar) se apila en deshacer
- Al deshacer, la operación pasa a rehacer
- Al rehacer, la operación vuelve a deshacer
- Una acción nueva limpia la pila de rehacer (bifurcación)

### Secuencia verificada
1. agregar A → [A]
2. agregar B → [A, B]
3. eliminar A → [B]
4. deshacer → [B, A] (restaura A)
5. deshacer → [A] (deshace B)
6. rehacer → [A, B] (re-agrega B)
7. agregar C → [A, B, C] (limpia rehacer)
8. rehacer → ⚠ vacía

## MiniReto 8: Patitas v0.2 — Integración

### Flujo completo
1. Cargar datos base (3 mascotas)
2. Simulación de recepción (3 pacientes, prioridad urgencias)
3. Error de recepcionista: atención a Mía que era para Luna → deshacer → registrar correctamente
4. Validación: sala vacía ✓
5. Estado final con 5 mascotas

### Tabla de estructuras
- ListaEnlazada: historial por mascota
- Map: acceso O(1) por nombre
- Cola (×2): urgencias y generales
- Pila (×2): deshacer y rehacer

## MiniReto 9: Catálogo anidado recursivo

### Estructura del árbol
```
Patitas (raíz)
├── Consultas
│   ├── General ($50.000)
│   ├── Especialista ($90.000)
│   └── Urgencia ($120.000)
├── Cirugías
│   ├── Esterilización
│   │   ├── Gata ($280.000)
│   │   └── Perra ($350.000)
│   └── Limpieza dental ($150.000)
└── Vacunas
    ├── Triple felina ($85.000)
    └── Rabia ($45.000)
```

### Funciones recursivas
- `contarServicios`: caso base = nodo hoja (tiene precio), caso recursivo = sumar hijos
- `listarCatalogo`: usa nivel para indentar, distingue hoja de categoría
- `profundidad`: devuelve 1 + max(profundidad hijos), base = 0 si no tiene hijos

### Después de agregar Oftalmología
- Servicios: 8 → 9
- Profundidad: se mantiene en 3

## MiniReto 10: Rutas y paquetes

### Funciones implementadas
- `buscarServicio(nodo, nombre)`: retorno temprano al encontrar
- `rutaDeServicio(nodo, nombre)`: construye array de ruta ["Patitas","Cirugías","Esterilización","Gata"]
- `precioPaquete(nodo)`: suma plana de precios × 0.9 (10% descuento UNA vez)
- `serviciosEnRango(catalogo, min, max)`: filtra hojas por precio, retorna 5 servicios entre $80k-$150k

### Error del descuento documentado
Primera implementación anidaba el descuento: cada nivel aplicaba 10%.
- Resultado: Cirugías = $645.300 (incorrecto)
- Corrección: descuento UNA vez sobre la suma plana → $702.000 ✓

### Brute force vs complemento
`precioPaquete` suma todos los precios con recursión (brute force) y aplica el descuento una vez.

## MiniReto 11: Historial recursivo

### Métodos implementados en ListaEnlazada
- `tamanioRecursivo()`: cuenta nodos recursivamente con función interna `contar(nodo)`
- `costoTotalRecursivo()`: suma `dato.costo` recursivamente con `sumar(nodo)`
- `buscarRecursivo(condicion)`: recorre nodos recursivamente, retorna `dato` del primero que cumpla
- `imprimirAlReves()`: imprime en orden inverso usando call stack (primero recurre, luego imprime)

### Prueba con lista pequeña (3 nodos — Lola)
- tamanioRecursivo: 3 ✓
- costoTotalRecursivo: $275.000 ✓
- buscarRecursivo("Control peso"): encontrado ✓
- buscarRecursivo("Rayos X"): no encontrado ✓
- imprimirAlReves: Limpieza dental → Control peso → Vacunación ✓

### Comparación iterativo vs recursivo (10.000 nodos)
| Operación        | Iterativo      | Recursivo                        |
|------------------|----------------|----------------------------------|
| Tamaño           | 0ms            | ✗ Maximum call stack size exceeded |
| Costo total      | 0ms            | ✗ Maximum call stack size exceeded |

### Stack overflow con 100.000 nodos
- tamanioRecursivo: ✗ Maximum call stack size exceeded
- costoTotalRecursivo: ✗ Maximum call stack size exceeded

### Decisión: versiones oficiales
| Función            | ¿Oficial? | Reemplazo                      | Razón                        |
|--------------------|-----------|--------------------------------|------------------------------|
| tamanioRecursivo   | NO        | obtenerTamanio() (O(1))        | Stack overflow > 10k nodos   |
| costoTotalRecursivo| NO        | recorrer() + acumulador        | Stack overflow > 10k nodos   |
| buscarRecursivo    | NO        | buscar() iterativo             | Stack overflow > 10k nodos   |
| imprimirAlReves    | NO        | aArreglo().reverse()           | Stack overflow > 10k nodos   |

**Conclusión**: La recursión en listas enlazadas tiene costo O(n) en espacio de pila. Node.js tiene un
límite de ~15.000 frames por defecto, lo que hace las versiones recursivas inutilizables para listas de
más de ~10.000 nodos. Las versiones iterativas son O(1) en espacio y superiores en todos los casos.

---

## MiniReto 12 — Patitas v1.0

### Reorganización de archivos
Se reestructuró `src/` en dos subcarpetas:
- `src/estructuras/`: Nodo, ListaEnlazada, Cola, Pila (estructuras de datos genéricas)
- `src/dominio/`: RegistroClinico, Editor, Recepcion, catalogo (lógica de negocio)

Se actualizaron todos los `require()` en archivos movidos y en pruebas.

### demo.js — 5 secciones
1. **Catálogo**: muestra árbol, conteo de servicios (8), rango de precios
2. **Simulación**: 7 turnos (3 urgencias + 4 generales), orden correcto de atención
3. **Corrección con Editor**: registro erróneo → deshacer → registro correcto
4. **Historiales clínicos**: Lola ($275.000), Toby ($265.000), Mía ($280.000)
5. **Búsqueda, ruta y paquete**: buscarServicio, rutaDeServicio, precioPaquete($702.000)

### pruebas/todo.js — 38 pruebas
Resultado: 38 OK, 0 FALLA. Cubre todas las estructuras y módulos de dominio.

### README.md
Tabla de complejidad completa para todas las estructuras y funciones.

### Cierre de bitácora
Los 12 MiniRetos cubren el camino desde un Nodo simple hasta un sistema completo:
- Día 1 (MR 1–4): Fundamentos — Nodo, lista enlazada, operaciones CRUD, RegistroClinico
- Día 2 (MR 5–8): Colas, pilas, prioridad, deshacer/rehacer, integración
- Día 3 (MR 9–12): Recursión en árboles y listas, catálogo anidado, demo final

Cada estructura fue implementada desde cero, sin dependencias externas.
