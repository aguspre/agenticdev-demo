---
name: notas-de-version
description: Redacta notas de versión en español, para usuarios no técnicos, a partir de los commits desde el último tag. Usar solo cuando se pidan notas de versión o un changelog.
disable-model-invocation: true
argument-hint: "[tag-desde] (opcional)"
---
# Notas de versión

1. Obtené los commits:
   - Con tag: `git log --pretty=format:"%h %s" <tag>..HEAD`
   - Sin tag indicado: usá `git describe --tags --abbrev=0` para encontrar el último.
   - Si el repo no tiene tags: los últimos 20 commits.
2. Agrupá en **Novedades**, **Correcciones** y **Cambios internos** (estos últimos, en una sola línea).
3. Escribí para usuarios: qué cambia para ellos. Sin nombres de archivos, sin jerga.
4. Máximo 15 líneas, con el formato del ejemplo.
5. No inventes cambios que no estén en los commits. Si un commit no se entiende, listalo aparte como "Sin clasificar".

## Ejemplo

### Versión 1.4 · 4 de diciembre de 2026

**Novedades**
- Ahora podés cancelar un pedido pendiente o confirmado indicando el motivo.

**Correcciones**
- Los pedidos de exactamente $100.000 reciben el 10 % de descuento.

**Cambios internos:** se modernizó el historial de estados.
