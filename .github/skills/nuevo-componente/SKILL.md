---
name: nuevo-componente
description: Crea o extiende un componente React de la app de Pedidos junto con su test de Vitest y Testing Library, siguiendo las convenciones del repo. Usar al agregar una vista, un formulario, un botón con lógica o al partir un componente grande.
argument-hint: "[NombreDelComponente] [qué hace]"
---
# Nuevo componente

## Pasos

1. Ubicá cada parte en su lugar:
   - UI en `src/components/<Nombre>.tsx`.
   - Reglas de negocio (por ejemplo, si un pedido se puede cancelar) en `src/lib/` como función pura, con su propio test. Nunca dentro del JSX.
2. Partí de la [plantilla de componente](./plantillas/Componente.tsx.txt): función exportada con nombre, props en `interface <Nombre>Props`, sin `any`.
3. Accesibilidad:
   - Cada control tiene nombre accesible (`<label>` o `aria-label`).
   - Botones con `type="button"`.
   - Errores de validación con `role="alert"`.
4. Estilos en `src/App.css`, reutilizando `panel`, `tabla`, `estado` y `enlace` antes de crear clases.
5. Escribí el test a partir de la [plantilla de test](./plantillas/Componente.test.tsx.txt). Cubrí como mínimo:
   - el caso feliz,
   - el caso no permitido (botón deshabilitado, mensaje de error),
   - el estado vacío, si aplica.
6. Verificá en este orden y no des la tarea por terminada hasta que todo pase:
   1. `npx vitest run src/components/<Nombre>.test.tsx`
   2. `npm test`
   3. `npm run typecheck`
   4. `npm run lint`
7. Cerrá con un resumen corto: archivos creados o modificados y decisiones que tomaste por tu cuenta.

## No hagas

- No agregues dependencias.
- No modifiques `src/data/pedidos.ts` salvo que el pedido lo pida.
- Si un test que no tocaste ya fallaba antes de empezar, avisá en lugar de cambiarlo.
