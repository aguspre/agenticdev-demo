import type { Pedido } from '../tipos'

/** Datos de ejemplo en memoria. No hay backend: la demo es solo la SPA. */
export const pedidosIniciales: Pedido[] = [
  {
    id: 'P-1001',
    cliente: 'Ana Gómez',
    clienteFrecuente: false,
    fecha: '2026-11-28',
    estado: 'Pendiente',
    items: [
      { producto: 'Teclado mecánico', cantidad: 2, precioUnitario: 25_000 },
      { producto: 'Mouse inalámbrico', cantidad: 2, precioUnitario: 25_000 },
    ],
    historial: [{ estado: 'Pendiente', fecha: '2026-11-28' }],
  },
  {
    id: 'P-1002',
    cliente: 'Bruno Díaz',
    clienteFrecuente: true,
    fecha: '2026-11-27',
    estado: 'Confirmado',
    items: [{ producto: 'Monitor 27"', cantidad: 1, precioUnitario: 180_000 }],
    historial: [
      { estado: 'Pendiente', fecha: '2026-11-27' },
      { estado: 'Confirmado', fecha: '2026-11-27' },
    ],
  },
  {
    id: 'P-1003',
    cliente: 'Carla Ruiz',
    clienteFrecuente: false,
    fecha: '2026-11-25',
    estado: 'Enviado',
    items: [{ producto: 'Auriculares', cantidad: 1, precioUnitario: 45_000 }],
    historial: [
      { estado: 'Pendiente', fecha: '2026-11-25' },
      { estado: 'Confirmado', fecha: '2026-11-25' },
      { estado: 'Enviado', fecha: '2026-11-26' },
    ],
  },
  {
    id: 'P-1004',
    cliente: 'Diego Sosa',
    clienteFrecuente: true,
    fecha: '2026-11-20',
    estado: 'Entregado',
    items: [{ producto: 'Notebook 14"', cantidad: 1, precioUnitario: 950_000 }],
    historial: [
      { estado: 'Pendiente', fecha: '2026-11-20' },
      { estado: 'Confirmado', fecha: '2026-11-20' },
      { estado: 'Enviado', fecha: '2026-11-21' },
      { estado: 'Entregado', fecha: '2026-11-23' },
    ],
  },
  {
    id: 'P-1005',
    cliente: 'Elena Paz',
    clienteFrecuente: false,
    fecha: '2026-12-01',
    estado: 'Pendiente',
    items: [{ producto: 'Cable HDMI', cantidad: 3, precioUnitario: 6_500 }],
    historial: [{ estado: 'Pendiente', fecha: '2026-12-01' }],
  },
  {
    id: 'P-1006',
    cliente: 'Federico Luna',
    clienteFrecuente: false,
    fecha: '2026-11-30',
    estado: 'Confirmado',
    items: [
      { producto: 'Silla ergonómica', cantidad: 1, precioUnitario: 120_000 },
      { producto: 'Lámpara de escritorio', cantidad: 1, precioUnitario: 30_000 },
    ],
    historial: [
      { estado: 'Pendiente', fecha: '2026-11-30' },
      { estado: 'Confirmado', fecha: '2026-12-01' },
    ],
  },
]
