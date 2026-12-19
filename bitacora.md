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
