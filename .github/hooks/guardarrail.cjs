// Hook preToolUse del harness Copilot (VS Code y Copilot CLI).
// Recibe el evento por stdin ({ toolName, toolArgs, ... }) y, si la llamada
// contiene un comando destructivo, responde con permissionDecision "deny".
// Responder {} significa "sin decisión": siguen los permisos normales.
// Ojo: si este script falla, Copilot deniega la tool (falla cerrado).

const fs = require('node:fs')
const path = require('node:path')

const REGLAS = [
  { patron: /git\s+push\b[^\n]*\s(--force\b|--force-with-lease\b|-f\b)/i, motivo: 'git push --force reescribe la historia remota.' },
  { patron: /git\s+reset\s+--hard\b/i, motivo: 'git reset --hard descarta cambios sin commitear.' },
  { patron: /git\s+clean\s+-[a-z]*f/i, motivo: 'git clean -f borra archivos no versionados.' },
  { patron: /\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r/i, motivo: 'rm -rf borra sin papelera.' },
  { patron: /Remove-Item\b[^\n]*-Recurse\b[^\n]*-Force|Remove-Item\b[^\n]*-Force\b[^\n]*-Recurse/i, motivo: 'Remove-Item -Recurse -Force borra sin confirmación.' },
  { patron: /\bnpm\s+publish\b/i, motivo: 'Publicar un paquete requiere revisión humana.' },
  { patron: /\bdrop\s+(table|database)\b/i, motivo: 'DROP elimina datos.' },
]

function leerEvento() {
  try {
    return JSON.parse(fs.readFileSync(0, 'utf8') || '{}')
  } catch {
    return {}
  }
}

function registrar(linea) {
  try {
    fs.appendFileSync(path.join(__dirname, 'guardarrail.log'), `${new Date().toISOString()} ${linea}\n`)
  } catch {
    // El log es opcional: un error acá no debe bloquear al agente.
  }
}

const evento = leerEvento()
const herramienta = String(evento.toolName ?? 'desconocida')
const argumentos = typeof evento.toolArgs === 'string' ? evento.toolArgs : JSON.stringify(evento.toolArgs ?? {})

const regla = REGLAS.find((r) => r.patron.test(argumentos))

if (regla) {
  registrar(`DENEGADO ${herramienta}: ${regla.motivo}`)
  process.stdout.write(
    JSON.stringify({
      permissionDecision: 'deny',
      permissionDecisionReason: `Bloqueado por el guardarraíl del repo: ${regla.motivo} Si de verdad hace falta, hacelo a mano.`,
    }),
  )
} else {
  registrar(`ok ${herramienta}`)
  process.stdout.write('{}')
}
