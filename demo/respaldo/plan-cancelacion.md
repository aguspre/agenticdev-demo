# Plan: cancelar un pedido

> Plan de respaldo. Es lo que esperamos que devuelva `/plan` en el bloque 4 de la demo.
> Si el agente se va por las ramas o la conexión falla, abrí este archivo y seguí desde acá.

## Objetivo
Permitir cancelar un pedido desde el detalle, con motivo obligatorio, y dejar el cambio registrado en el historial.

## Reglas de negocio
- Solo se cancelan pedidos en estado **Pendiente** o **Confirmado**.
- Un pedido **Enviado** o **Entregado** muestra el aviso "Este pedido está {estado} y ya no se puede cancelar."
- El motivo es obligatorio y tiene como máximo 200 caracteres.
- Cancelar agrega `{ estado: 'Cancelado', fecha }` al historial y guarda el motivo en el pedido.
- La operación no muta el pedido original: devuelve una copia.

## Pasos
1. **Tipos** (`src/tipos.ts`): sumar `'Cancelado'` a `EstadoPedido` y a `ESTADOS`; agregar `motivoCancelacion?: string` a `Pedido`.
2. **Lógica pura** (`src/lib/cancelacion.ts`): `puedeCancelarse`, `validarMotivo` y `cancelarPedido`. Tests en `src/lib/cancelacion.test.ts` (estados cancelables, motivo vacío y largo, inmutabilidad, error con pedido enviado).
3. **Componente** (`src/components/CancelarPedido.tsx`), con la skill `/nuevo-componente`: botón "Cancelar pedido {id}", textarea "Motivo de la cancelación", botones "Confirmar cancelación" y "Volver", error con `role="alert"`. Tests en `CancelarPedido.test.tsx`.
4. **Integración**: `DetallePedido` recibe `onCancelar` y muestra el motivo si el pedido está cancelado; `App` usa `setPedidos` para reemplazar el pedido cancelado.
5. **Estilos** (`src/App.css`): `.estado-cancelado`, `.boton-peligro`, `.cancelacion`, `.error`, `.aviso`.
6. **Verificación**: `npm test`, `npm run typecheck` y `npm run lint`. Después, con el agente `probador-ui` (Playwright MCP), recorrer el flujo en http://localhost:5173.

## Fuera de alcance
- Persistencia (no hay backend).
- Deshacer una cancelación.
- Cambios en `src/components/legacy/`.

## Preguntas abiertas
- ¿El filtro de la lista tiene que incluir "Cancelado"? Propuesta: sí, se suma solo al agregarlo a `ESTADOS`.

## Resultado esperado
Ver `cancelacion-esperada.png`. Si no hay tiempo de implementarlo en vivo:

```bash
git apply demo/respaldo/02-cancelar-pedido.patch
```
