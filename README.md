# Kit de demo · Desarrollo asistido por agentes en VS Code y Visual Studio 2026

SPA de React para consultar pedidos, preparada para mostrar GitHub Copilot en modo agente: prompts, modos, reglas, skills, agentes personalizados, hooks, MCP, harness, Autopilot, modelos y tokens.

La app es chica a propósito: una lista de pedidos con filtro y un detalle con subtotal, descuento, total e historial. No tiene backend.

## Qué trae preparado para la demo

| Para mostrar | Dónde está |
|---|---|
| Un bug con un test que lo delata | `src/lib/descuentos.ts`: el umbral usa `>` en lugar de `>=`. Falla 1 test a propósito. |
| Una feature para planificar e implementar | Cancelar un pedido (ver `demo/respaldo/plan-cancelacion.md`) |
| Código heredado para modernizar | `src/components/legacy/HistorialEstados.tsx`: componente de clase con `UNSAFE_componentWillReceiveProps` |
| Una prueba en el navegador | Agente `probador-ui` con el MCP de Playwright |

## Requisitos

- Node 22 (Vite 8 pide `^20.19` o `>=22.12`).
- VS Code con GitHub Copilot Chat y sesión de GitHub iniciada.
- Visual Studio 2026 (18.x) con GitHub Copilot, para el bloque de VS.
- Chrome, para el MCP de Playwright.
- La carpeta abierta como confiable: los hooks no corren en modo restringido.

## Cómo arrancar

```bash
git clone https://github.com/aguspre/agenticdev-demo.git
```

```bash
cd agenticdev-demo
```

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

`npm test` tiene que mostrar **9 tests OK y 1 rojo**. El rojo es el bug de la demo; no lo arregles antes de presentar.

Otros comandos: `npm run typecheck` y `npm run lint` (el lint avisa del ciclo de vida deprecado en `legacy/`, también a propósito).

Trabajá sobre un clon del repo: `#changes`, el agente revisor y los parches de respaldo necesitan git. Si partís de una copia sin git, inicializalo antes:

```bash
git init && git add -A && git commit -m "Estado inicial de la demo"
```

## Estructura

```text
.github/
  copilot-instructions.md          Reglas de siempre (stack, comandos, convenciones, cuándo está terminado)
  instructions/
    tests.instructions.md          Reglas para *.test.ts(x)            applyTo
    componentes.instructions.md    Reglas para src/components/**/*.tsx applyTo
  skills/
    nuevo-componente/              Receta + plantillas para crear un componente con su test
    notas-de-version/              Solo a mano (disable-model-invocation)
  agents/
    revisor.agent.md               Revisa cambios. Solo lee.
    probador-ui.agent.md           Prueba la app en el navegador con Playwright. Solo lee.
  hooks/
    guardarrail.json + .cjs        preToolUse: bloquea push --force, reset --hard, rm -rf, npm publish…
  prompts/
    explicar-modulo.prompt.md      Prompt file (formato heredado, para comparar con skills)
.vscode/
  mcp.json                         Servidores MCP: playwright y github. Lo leen VS Code y VS 2026.
  settings.json                    Excluye node_modules, dist y logs de la búsqueda (menos tokens)
src/
  lib/                             Lógica pura con tests (descuentos, formato)
  components/                      UI; legacy/ es el código heredado
  data/pedidos.ts                  Datos de ejemplo (P-1001 a P-1006)
demo/respaldo/                     Plan B: plan de ejemplo, parches y captura esperada
GUION-DEMO.md                      Guion minuto a minuto, prompts exactos y checklist
```

## Configuración de usuario recomendada (VS Code)

La autoaprobación de comandos va en la configuración de **usuario**, no en la del workspace:

```json
"chat.tools.terminal.autoApprove": {
  "npm test": true,
  "npm run typecheck": true,
  "npm run lint": true,
  "git push": false
}
```

## Plan B

Si algo falla en vivo, cada paso tiene su respaldo en `demo/respaldo/`:

```bash
git apply demo/respaldo/01-fix-umbral.patch
```

```bash
git apply demo/respaldo/02-cancelar-pedido.patch
```

El primero corrige el bug. El segundo agrega la cancelación completa con sus tests (24 en total) y se puede aplicar con o sin el primero. `plan-cancelacion.md` es el plan esperado y `cancelacion-esperada.png` muestra el resultado en pantalla.

Para volver al estado inicial entre ensayos (borra los cambios y los archivos sin commitear):

```bash
git restore . && git clean -fd
```

## Notas

- **Prompt files:** en VS Code son un formato heredado que solo funciona con el harness Local. Están para comparar; lo nuevo son las skills.
- **Hooks:** necesitan Node en el PATH. Si el script falla, la herramienta se bloquea; si tarda más de 10 segundos, se sigue con los permisos normales. El log queda en `.github/hooks/guardarrail.log` (ignorado por git).
- **Agentes de Visual Studio** (`@debugger`, `@profiler`, `@test`, `@modernize`): están pensados para .NET y C++. Con esta app se usa en VS el agente Plan y las mismas personalizaciones de `.github`.
- **MCP de GitHub:** usa OAuth. Si tu organización restringe MCP, lo tiene que habilitar un admin en las políticas de Copilot.
