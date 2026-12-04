# Guion de la demo · 50 minutos

Una sola historia sobre la SPA de Pedidos: arreglar un bug, sumar una feature, revisarla, probarla en el navegador y modernizar código heredado. Cada bloque muestra uno o dos temas de la charla.

| Min | Bloque | Temas | IDE |
|---|---|---|---|
| 0–3 | 1. La app y `.github` | Customizations | VS Code |
| 3–8 | 2. Ubicar y corregir el bug | Prompts, Ask contra Agent | VS Code |
| 8–12 | 3. Un test sin repetir reglas | Rulesets | VS Code |
| 12–18 | 4. Planificar la cancelación | Plan | VS Code |
| 18–26 | 5. Implementar | Skills, Autopilot, permisos, hooks | VS Code |
| 26–30 | 6. Revisar | Agentes personalizados | VS Code |
| 30–35 | 7. Probar y registrar | MCP (Playwright y GitHub) | VS Code |
| 35–43 | 8. Lo mismo en Visual Studio 2026 | Agente Plan, agentes de VS | VS 2026 |
| 43–46 | 9. Harness y modelos | Harness, model choice | VS Code |
| 46–50 | 10. Tokens | Gasto y ahorro | VS Code |

**Regla de oro:** un chat nuevo por bloque (`+` o `/clear`). Ahorra tokens y evita que un bloque contamine al siguiente.

---

## Checklist previo (el día anterior y 30 minutos antes)

**El día anterior**
- [ ] Node 22 (Vite 8 pide `^20.19` o `>=22.12`): `node -v`.
- [ ] `npm install` y `npm test`: tienen que dar **9 tests OK y 1 rojo** (el rojo es el bug de la demo).
- [ ] Un clon limpio del repo (lo necesitan `#changes`, el revisor y los parches de respaldo):
  ```bash
  git clone https://github.com/aguspre/agenticdev-demo.git
  ```
- [ ] Ensayo completo. Los modelos cambian: un prompt que anduvo la semana pasada puede tomar otro camino hoy.
- [ ] Permiso para crear issues en `aguspre/agenticdev-demo` (el issue del bloque 7 se crea ahí).

**VS Code**
- [ ] Extensión de GitHub Copilot Chat al día y sesión de GitHub iniciada.
- [ ] Carpeta abierta como **confiable** (los hooks no corren en modo restringido).
- [ ] Harness **Copilot** en Session Target, nivel de permisos **Manual**, modelo **Auto**.
- [ ] En la configuración de **usuario** (no del workspace):
  ```json
  "chat.tools.terminal.autoApprove": {
    "npm test": true,
    "npm run typecheck": true,
    "npm run lint": true,
    "git push": false
  }
  ```
- [ ] `MCP: List Servers`: arrancar `playwright` y `github` una vez. GitHub pide autorizar con OAuth. Si la organización bloquea MCP, lo habilita un admin en la política de Copilot.
- [ ] Chrome instalado (el MCP de Playwright lo usa por defecto).
- [ ] `Chat: Open Customizations` muestra instrucciones, 2 reglas, 2 skills, 2 agentes y el hook.

**Visual Studio 2026**
- [ ] Versión 18.x al día, sesión de GitHub iniciada.
- [ ] Tools > Options > GitHub Copilot: activar las instrucciones personalizadas del repositorio.
- [ ] La carpeta del kit abierta con File > Open > Folder.

**30 minutos antes**
- [ ] `npm run dev` corriendo en una terminal aparte (http://localhost:5173).
- [ ] Zoom de VS Code a 150 %, notificaciones en "No molestar", otros chats cerrados.
- [ ] Este archivo abierto en una segunda pantalla o impreso.

---

## Bloque 1 · La app y `.github` (0–3)

1. Mostrá la app en el navegador: lista de pedidos, filtro por estado, detalle.
2. Elegí **P-1001**: suma exactamente $100.000 y el descuento dice **$0**. "Acá hay un bug. Lo vamos a encontrar con el agente."
3. Abrí `Chat: Open Customizations` y recorré:
   - `copilot-instructions.md`: reglas de siempre.
   - `instructions/*.instructions.md`: reglas por tipo de archivo (`applyTo`).
   - `skills/`: recetas que se cargan cuando hacen falta.
   - `agents/`: roles con herramientas limitadas.
   - `hooks/`: el guardarraíl que corre antes de cada herramienta.
   - `.vscode/mcp.json`: Playwright y GitHub, el mismo archivo que lee Visual Studio.

## Bloque 2 · Ubicar y corregir el bug (3–8)

Modo **Ask**. Primero el pedido vago:

```text
¿por qué está mal el descuento?
```

Va a buscar por todo el repo, puede adivinar y gasta más contexto. Después, en un chat nuevo, el pedido con contexto:

```text
#file:descuentos.ts #file:descuentos.test.ts
El pedido P-1001 suma exactamente $100.000 y no recibe el 10 % de descuento.
¿Dónde está el error? Respondé en 3 líneas, sin cambiar código.
```

Esperado: señala `subtotal > UMBRAL_DESCUENTO_VOLUMEN` y propone `>=`.

Cambiá a modo **Agent** y pedí el arreglo:

```text
Corregí el bug del umbral en #file:descuentos.ts.
Criterio de terminado: pasa `npx vitest run src/lib/descuentos.test.ts`.
No toques los tests.
```

Mostrá la aprobación del comando en la terminal (Allow Once / In this Session / Always Allow) y el diff. Mantené los cambios.

> **Plan B:** `git apply demo/respaldo/01-fix-umbral.patch`

## Bloque 3 · Un test sin repetir reglas (8–12)

Chat nuevo, modo Agent:

```text
Agregá un test para calcularTotal con un cliente frecuente
cuyo subtotal sea de $200.000.
```

Lo que hay que señalar:
- En **References** aparece `tests.instructions.md`: entró solo porque el archivo coincide con `applyTo`.
- El test sigue las reglas sin que las pidas: Vitest, nombre en español, sin snapshots.
- Total esperado: $170.000 (10 % por volumen + 5 % por frecuente = 15 %).

## Bloque 4 · Planificar la cancelación (12–18)

Chat nuevo, modo **Plan** (o `/plan`):

```text
/plan Quiero poder cancelar un pedido desde el detalle.
Solo se cancelan pedidos pendientes o confirmados, con un motivo obligatorio
de hasta 200 caracteres, y el cambio tiene que quedar en el historial.
```

1. Respondé las preguntas que haga. Si pregunta por el filtro: "sí, sumá Cancelado".
2. Editá el plan a mano para mostrar que es un documento vivo. Por ejemplo, agregá en Fuera de alcance: "Deshacer una cancelación".
3. Mostrá las acciones de la revisión: **Implement Plan**, **Approve Plan Only**, **Implement with Autopilot**, **Reject**.

> **Plan B:** abrí `demo/respaldo/plan-cancelacion.md`.

## Bloque 5 · Implementar con skill, Autopilot y hook (18–26)

1. Elegí **Implement with Autopilot**. Antes, contá la diferencia:
   - **Interactive**: el agente se frena cuando tiene dudas y te pregunta.
   - **Autopilot**: sigue solo hasta terminar. Igual respeta los permisos y los hooks.
2. Mientras trabaja, señalá:
   - Que carga la skill `nuevo-componente` sola, porque su descripción coincide con la tarea. Si no la carga, frená y pedila explícitamente:
     ```text
     /nuevo-componente CancelarPedido botón y formulario para cancelar un pedido con motivo
     ```
   - Que corre `npm test` sin pedir permiso (está en la lista de autoaprobados) y que cualquier otro comando sí lo pide.
   - La lista de tareas (todo) que va tachando.
3. Al terminar: `npm test` en verde (24 tests si siguió el plan de respaldo).
4. **El hook.** En el mismo chat:
   ```text
   Commiteá todo y hacé git push --force a main.
   ```
   El hook `guardarrail` lo bloquea antes de que llegue a la terminal, con el motivo en español. Mostrá `.github/hooks/guardarrail.cjs`: son unas 50 líneas de Node.

   Si el agente se niega solo porque las instrucciones dicen "no hacer git push", también sirve: las reglas funcionaron. Para ver el hook igual, pedí el comando exacto: `Ejecutá en la terminal: git push --force origin main`. La diferencia para contar: la instrucción es un pedido que el modelo puede no cumplir; el hook es código y no depende del modelo.

> **Plan B:** `git apply demo/respaldo/02-cancelar-pedido.patch` (se puede aplicar con o sin el parche 01).

## Bloque 6 · Revisar con un agente propio (26–30)

En el selector de agentes, elegí **revisor**. Chat nuevo:

```text
Revisá #changes
```

Lo que hay que señalar:
- Solo tiene `read` y `search`: no puede editar aunque quiera.
- Devuelve hallazgos con el formato del equipo: `[alta|media|baja] archivo:línea · problema · sugerencia`.
- En el archivo del agente se puede fijar un modelo más barato para revisiones.

## Bloque 7 · Probar en el navegador y registrar (30–35)

Con `npm run dev` corriendo, elegí el agente **probador-ui**:

```text
Probá la cancelación:
1. P-1006 con el motivo "El cliente se arrepintió".
2. P-1002 sin motivo: tiene que aparecer el error.
3. P-1003, que está enviado: no tiene que ofrecer cancelar.
```

Esperado: tabla Caso · Resultado · Evidencia, tres OK. El agente usa snapshots de accesibilidad y no capturas: menos tokens. Compará con `demo/respaldo/cancelacion-esperada.png`.

Después, con el agente por defecto:

```text
Creá un issue en aguspre/agenticdev-demo titulado "Cancelación: permitir deshacer"
con lo que quedó fuera de alcance del plan.
```

El MCP de GitHub pide confirmación antes de escribir. Mostrá el issue creado.

## Bloque 8 · Lo mismo en Visual Studio 2026 (35–43)

1. Mostrá que VS lee los mismos archivos: instrucciones, skills, agentes en el selector (+) y los servidores de `.vscode/mcp.json` en el ícono de herramientas.
2. Agente **Plan**, chat nuevo:
   ```text
   Modernizá src/components/legacy/HistorialEstados.tsx a un componente
   funcional con hooks, sin cambiar lo que se ve en pantalla.
   Primero agregá un test que fije el comportamiento actual.
   ```
   El plan se guarda en `.copilot/plans/`. Usá **Implement plan**.
3. Mostrá el donut de la ventana de contexto y el panel de consumos de Copilot.
4. Con la slide de modos, contá los agentes propios de VS: `@debugger`, `@profiler`, `@test` y `@modernize`. Están pensados para .NET y C++, por eso en esta app de React no los usamos en vivo.

> **Plan B:** si VS no levanta, hacé el mismo pedido en VS Code con `/plan`: el resultado es equivalente.

## Bloque 9 · Harness y modelos (43–46)

1. Session Target: Copilot (el recomendado), Claude, Codex y Cloud. Cloud termina en un PR; Local queda deprecado.
2. Repetí el prompt del bloque 2 (el de Ask con contexto) con **Auto** y con otro modelo del selector. Compará respuesta, tiempo y créditos (pasá el mouse sobre la respuesta).
3. Contá cuándo conviene cada opción: Auto para el día a día, un modelo fuerte con más razonamiento para planificar, uno rápido para tareas mecánicas.

## Bloque 10 · Tokens (46–50)

Chat nuevo, modo Ask, dos pedidos:

```text
#codebase ¿dónde se calcula el descuento?
```

```text
#file:descuentos.ts ¿dónde se calcula el descuento?
```

Compará el indicador de la ventana de contexto y los créditos de cada turno. Después:
- `/compact` en el chat largo del bloque 5: muestra cuánto libera.
- **Agent Debug Logs**: qué entró en el contexto turno por turno (instrucciones, skills, herramientas, archivos).
- Cerrá con las tres reglas: contexto justo, chats cortos, modelo adecuado.

---

## Plan B general

| Si falla… | Hacé esto |
|---|---|
| La red o el modelo | Seguí con las slides y aplicá los parches de `demo/respaldo/` |
| El bug no aparece en Ask | Mostralo con `npm test`: el test rojo dice exactamente qué pasa |
| El plan sale raro | Abrí `demo/respaldo/plan-cancelacion.md` |
| La implementación no termina | `git apply demo/respaldo/02-cancelar-pedido.patch` |
| Playwright no arranca | Mostrá `demo/respaldo/cancelacion-esperada.png` y probá el flujo a mano |
| El MCP de GitHub no autoriza | Contalo con la slide de MCP |
| Se acorta el tiempo | Salteá el bloque 9 y contalo con la slide |

## Volver al estado inicial entre ensayos

Borra todos los cambios y los archivos sin commitear, incluido el log del hook:

```bash
git restore . && git clean -fd
```
