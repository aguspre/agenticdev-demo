# Pedidos SPA: instrucciones para agentes

SPA de React 19 + TypeScript + Vite para consultar pedidos. No hay backend: los datos están en `src/data/pedidos.ts`.

## Comandos
- Instalar: `npm install`
- Desarrollo: `npm run dev` (http://localhost:5173)
- Tests: `npm test` (Vitest + Testing Library). Un solo archivo: `npx vitest run <ruta>`
- Tipos: `npm run typecheck` · Lint: `npm run lint`

## Estructura
- `src/components/`: componentes de UI. `src/components/legacy/` es código heredado: no lo uses como ejemplo.
- `src/lib/`: lógica pura (descuentos, formato). Las reglas de negocio viven acá, con sus tests.
- `src/tipos.ts`: tipos del dominio.

## Convenciones
- Componentes funcionales con hooks y export con nombre (sin `export default`, salvo `App`).
- TypeScript estricto: sin `any`; props en `interface <Nombre>Props`.
- Montos en pesos enteros; en pantalla, siempre con `formatearMoneda`.
- Textos de la UI en español rioplatense ("Elegí", "Cancelá").
- Accesibilidad: todo control tiene nombre accesible; los tests consultan por rol.

## Antes de dar una tarea por terminada
1. Pasan `npm test`, `npm run typecheck` y `npm run lint`.
2. Si un test que no tocaste ya fallaba, avisá en lugar de modificarlo.
3. Resumí qué archivos cambiaste y qué decidiste por tu cuenta.

## No hacer
- No agregar dependencias sin preguntar.
- No hacer `git push` ni tocar `.github/` o `.vscode/` sin un pedido explícito.
