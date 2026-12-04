import { useState } from 'react'
import './App.css'
import { DetallePedido } from './components/DetallePedido'
import { ListaPedidos } from './components/ListaPedidos'
import { pedidosIniciales } from './data/pedidos'
import type { Pedido } from './tipos'

export default function App() {
  const [pedidos] = useState<Pedido[]>(pedidosIniciales)
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(pedidosIniciales[0]?.id ?? null)

  const seleccionado = pedidos.find((p) => p.id === seleccionadoId) ?? null

  return (
    <div className="app">
      <header className="barra">
        <h1>Pedidos</h1>
        <p>Demo de desarrollo asistido por agentes</p>
      </header>
      <main className="contenido">
        <ListaPedidos pedidos={pedidos} seleccionadoId={seleccionadoId} onSeleccionar={setSeleccionadoId} />
        <DetallePedido pedido={seleccionado} />
      </main>
    </div>
  )
}
