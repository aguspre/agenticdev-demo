import { useState } from 'react'
import { calcularTotal } from '../lib/descuentos'
import { formatearFecha, formatearMoneda } from '../lib/formato'
import { ESTADOS, type EstadoPedido, type Pedido } from '../tipos'

interface ListaPedidosProps {
  pedidos: Pedido[]
  seleccionadoId: string | null
  onSeleccionar: (id: string) => void
}

type Filtro = EstadoPedido | 'Todos'

export function ListaPedidos({ pedidos, seleccionadoId, onSeleccionar }: ListaPedidosProps) {
  const [filtro, setFiltro] = useState<Filtro>('Todos')

  const visibles = filtro === 'Todos' ? pedidos : pedidos.filter((p) => p.estado === filtro)

  return (
    <section className="panel" aria-labelledby="titulo-lista">
      <div className="panel-encabezado">
        <h2 id="titulo-lista">Pedidos</h2>
        <label className="filtro">
          Estado
          <select value={filtro} onChange={(e) => setFiltro(e.target.value as Filtro)}>
            <option value="Todos">Todos</option>
            {ESTADOS.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </label>
      </div>

      <table className="tabla">
        <thead>
          <tr>
            <th scope="col">Pedido</th>
            <th scope="col">Cliente</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col" className="numero">Total</th>
          </tr>
        </thead>
        <tbody>
          {visibles.map((pedido) => (
            <tr key={pedido.id} className={pedido.id === seleccionadoId ? 'seleccionado' : undefined}>
              <td>
                <button
                  type="button"
                  className="enlace"
                  onClick={() => onSeleccionar(pedido.id)}
                  aria-label={`Ver pedido ${pedido.id}`}
                >
                  {pedido.id}
                </button>
              </td>
              <td>{pedido.cliente}</td>
              <td>{formatearFecha(pedido.fecha)}</td>
              <td>
                <span className={`estado estado-${pedido.estado.toLowerCase()}`}>{pedido.estado}</span>
              </td>
              <td className="numero">{formatearMoneda(calcularTotal(pedido))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {visibles.length === 0 && <p className="vacio">No hay pedidos en estado {filtro}.</p>}
    </section>
  )
}
