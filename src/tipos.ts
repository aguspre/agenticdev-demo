export type EstadoPedido = 'Pendiente' | 'Confirmado' | 'Enviado' | 'Entregado'

export const ESTADOS: EstadoPedido[] = ['Pendiente', 'Confirmado', 'Enviado', 'Entregado']

export interface ItemPedido {
  producto: string
  cantidad: number
  /** Precio en pesos, sin decimales. */
  precioUnitario: number
}

export interface CambioDeEstado {
  estado: EstadoPedido
  fecha: string
}

export interface Pedido {
  id: string
  cliente: string
  clienteFrecuente: boolean
  fecha: string
  estado: EstadoPedido
  items: ItemPedido[]
  historial: CambioDeEstado[]
}
