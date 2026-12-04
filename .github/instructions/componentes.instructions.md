---
applyTo: "src/components/**/*.tsx"
---
# Componentes React

- Un componente por archivo; el archivo se llama igual que el componente.
- Estado local con `useState`. Derivá valores en el render en lugar de duplicarlos en el estado.
- Los cambios suben por props `on<Accion>`: un componente nunca muta los pedidos que recibe.
- Botones con `type="button"` y un nombre que diga acción y pedido, por ejemplo "Cancelar pedido P-1001".
- Las reglas de negocio (¿se puede cancelar?, ¿corresponde descuento?) van en `src/lib/`, no en el JSX.
- Estilos en `src/App.css`; reutilizá `panel`, `tabla`, `estado` y `enlace` antes de crear clases nuevas.
