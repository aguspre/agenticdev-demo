---
applyTo: "**/*.test.ts,**/*.test.tsx"
---
# Tests

- Vitest + Testing Library. Importá `describe`, `it`, `expect` y `vi` desde `vitest`.
- Nombres en español que describan el comportamiento: `it('no permite cancelar un pedido enviado')`.
- Consultas por rol y nombre accesible (`getByRole('button', { name: ... })`). Nada de `querySelector` ni snapshots.
- Interacción con `userEvent.setup()`, siempre con `await`.
- Un comportamiento por test; armá los datos con helpers como `pedidoDe(...)`.
- Para correr un solo archivo: `npx vitest run <ruta>`.
