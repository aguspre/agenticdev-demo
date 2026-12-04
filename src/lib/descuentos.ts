import type { Pedido } from '../tipos'

export const UMBRAL_DESCUENTO_VOLUMEN = 100_000
export const PORCENTAJE_DESCUENTO_VOLUMEN = 0.1
export const PORCENTAJE_DESCUENTO_FRECUENTE = 0.05

export function calcularSubtotal(pedido: Pedido): number {
  return pedido.items.reduce((total, item) => total + item.cantidad * item.precioUnitario, 0)
}

/**
 * Reglas de negocio:
 * - 10 % de descuento si el subtotal es de $100.000 o más.
 * - 5 % adicional para clientes frecuentes. Los porcentajes se suman, no se componen.
 * El resultado se redondea al peso.
 */
export function calcularDescuento(pedido: Pedido): number {
  const subtotal = calcularSubtotal(pedido)
  let porcentaje = 0

  if (subtotal > UMBRAL_DESCUENTO_VOLUMEN) {
    porcentaje += PORCENTAJE_DESCUENTO_VOLUMEN
  }
  if (pedido.clienteFrecuente) {
    porcentaje += PORCENTAJE_DESCUENTO_FRECUENTE
  }

  return Math.round(subtotal * porcentaje)
}

export function calcularTotal(pedido: Pedido): number {
  return calcularSubtotal(pedido) - calcularDescuento(pedido)
}
