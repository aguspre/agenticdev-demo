import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { pedidosIniciales } from '../data/pedidos'
import { ListaPedidos } from './ListaPedidos'

describe('ListaPedidos', () => {
  it('muestra todos los pedidos por defecto', () => {
    render(<ListaPedidos pedidos={pedidosIniciales} seleccionadoId={null} onSeleccionar={() => {}} />)

    const filas = within(screen.getByRole('table')).getAllByRole('row')
    expect(filas).toHaveLength(pedidosIniciales.length + 1) // + encabezado
  })

  it('filtra por estado', async () => {
    const user = userEvent.setup()
    render(<ListaPedidos pedidos={pedidosIniciales} seleccionadoId={null} onSeleccionar={() => {}} />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Estado' }), 'Enviado')

    expect(screen.getByRole('button', { name: 'Ver pedido P-1003' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Ver pedido P-1001' })).not.toBeInTheDocument()
  })

  it('avisa cuando el filtro no tiene resultados', async () => {
    const user = userEvent.setup()
    const soloPendientes = pedidosIniciales.filter((p) => p.estado === 'Pendiente')
    render(<ListaPedidos pedidos={soloPendientes} seleccionadoId={null} onSeleccionar={() => {}} />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Estado' }), 'Entregado')

    expect(screen.getByText('No hay pedidos en estado Entregado.')).toBeInTheDocument()
  })

  it('notifica el pedido elegido', async () => {
    const user = userEvent.setup()
    const onSeleccionar = vi.fn()
    render(<ListaPedidos pedidos={pedidosIniciales} seleccionadoId={null} onSeleccionar={onSeleccionar} />)

    await user.click(screen.getByRole('button', { name: 'Ver pedido P-1002' }))

    expect(onSeleccionar).toHaveBeenCalledWith('P-1002')
  })
})
