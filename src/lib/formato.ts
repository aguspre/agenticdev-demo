const moneda = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

const fecha = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeZone: 'UTC' })

export function formatearMoneda(valor: number): string {
  return moneda.format(valor)
}

export function formatearFecha(iso: string): string {
  return fecha.format(new Date(iso))
}
