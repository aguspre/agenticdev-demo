import { calcularDescuento, calcularSubtotal, calcularTotal } from '../lib/descuentos'
import { formatearFecha, formatearMoneda } from '../lib/formato'
import type { Pedido } from '../tipos'
import { HistorialEstados } from './legacy/HistorialEstados'

interface DetallePedidoProps {
  pedido: Pedido | null
}

export function DetallePedido({ pedido }: DetallePedidoProps) {
  if (!pedido) {
    return (
      <section className="panel" aria-label="Detalle del pedido">
        <p className="vacio">Elegí un pedido para ver el detalle.</p>
      </section>
    )
  }

  const subtotal = calcularSubtotal(pedido)
  const descuento = calcularDescuento(pedido)

  return (
    <section className="panel" aria-labelledby="titulo-detalle">
      <div className="panel-encabezado">
        <h2 id="titulo-detalle">Pedido {pedido.id}</h2>
        <span className={`estado estado-${pedido.estado.toLowerCase()}`}>{pedido.estado}</span>
      </div>

      <p className="meta">
        {pedido.cliente}
        {pedido.clienteFrecuente && <span className="chip">Cliente frecuente</span>} ·{' '}
        {formatearFecha(pedido.fecha)}
      </p>

      <table className="tabla">
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col" className="numero">Cant.</th>
            <th scope="col" className="numero">Precio</th>
            <th scope="col" className="numero">Importe</th>
          </tr>
        </thead>
        <tbody>
          {pedido.items.map((item) => (
            <tr key={item.producto}>
              <td>{item.producto}</td>
              <td className="numero">{item.cantidad}</td>
              <td className="numero">{formatearMoneda(item.precioUnitario)}</td>
              <td className="numero">{formatearMoneda(item.cantidad * item.precioUnitario)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="totales">
        <dt>Subtotal</dt>
        <dd>{formatearMoneda(subtotal)}</dd>
        <dt>Descuento</dt>
        <dd>−{formatearMoneda(descuento)}</dd>
        <dt className="total">Total</dt>
        <dd className="total">{formatearMoneda(calcularTotal(pedido))}</dd>
      </dl>

      <HistorialEstados historial={pedido.historial} />
    </section>
  )
}
