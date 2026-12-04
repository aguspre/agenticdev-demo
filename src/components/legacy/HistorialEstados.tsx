import { Component } from 'react'
import { formatearFecha } from '../../lib/formato'
import type { CambioDeEstado } from '../../tipos'

interface HistorialEstadosProps {
  historial: CambioDeEstado[]
}

interface HistorialEstadosState {
  ordenado: CambioDeEstado[]
}

/**
 * Componente heredado (estilo pre-hooks). Funciona, pero usa un ciclo de vida
 * deprecado y duplica props en el state. Es el candidato a modernizar en la demo.
 */
export class HistorialEstados extends Component<HistorialEstadosProps, HistorialEstadosState> {
  constructor(props: HistorialEstadosProps) {
    super(props)
    this.state = { ordenado: ordenar(props.historial) }
  }

  UNSAFE_componentWillReceiveProps(nextProps: HistorialEstadosProps) {
    if (nextProps.historial !== this.props.historial) {
      this.setState({ ordenado: ordenar(nextProps.historial) })
    }
  }

  render() {
    return (
      <div className="historial">
        <h3>Historial</h3>
        <ol>
          {this.state.ordenado.map((cambio, i) => (
            <li key={i}>
              <span className={`estado estado-${cambio.estado.toLowerCase()}`}>{cambio.estado}</span>{' '}
              {formatearFecha(cambio.fecha)}
            </li>
          ))}
        </ol>
      </div>
    )
  }
}

function ordenar(historial: CambioDeEstado[]): CambioDeEstado[] {
  return [...historial].sort((a, b) => a.fecha.localeCompare(b.fecha))
}
