import { describe, expect, it } from 'vitest'
import type { Pedido } from '../tipos'
import { calcularDescuento, calcularSubtotal, calcularTotal } from './descuentos'

function pedidoDe(subtotal: number, clienteFrecuente = false): Pedido {
  return {
    id: 'P-TEST',
    cliente: 'Cliente de prueba',
    clienteFrecuente,
    fecha: '2026-12-01',
    estado: 'Pendiente',
    items: [{ producto: 'Producto', cantidad: 1, precioUnitario: subtotal }],
    historial: [{ estado: 'Pendiente', fecha: '2026-12-01' }],
  }
}

describe('calcularSubtotal', () => {
  it('suma cantidad por precio de cada item', () => {
    const pedido = pedidoDe(0)
    pedido.items = [
      { producto: 'A', cantidad: 2, precioUnitario: 1_000 },
      { producto: 'B', cantidad: 3, precioUnitario: 500 },
    ]
    expect(calcularSubtotal(pedido)).toBe(3_500)
  })
})

describe('calcularDescuento', () => {
  it('no aplica descuento por debajo del umbral', () => {
    expect(calcularDescuento(pedidoDe(99_999))).toBe(0)
  })

  it('aplica 10 % por encima del umbral', () => {
    expect(calcularDescuento(pedidoDe(200_000))).toBe(20_000)
  })

  it('suma 5 % para clientes frecuentes', () => {
    expect(calcularDescuento(pedidoDe(200_000, true))).toBe(30_000)
  })

  // DEMO: este test falla a propósito. Es el bug sembrado del umbral.
  it('aplica 10 % cuando el subtotal es exactamente el umbral', () => {
    expect(calcularDescuento(pedidoDe(100_000))).toBe(10_000)
  })
})

describe('calcularTotal', () => {
  it('resta el descuento al subtotal', () => {
    expect(calcularTotal(pedidoDe(200_000, true))).toBe(170_000)
  })
})
