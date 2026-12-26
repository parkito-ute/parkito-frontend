import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import MapPage from './MapPage'

vi.mock('../features/map/components/ParkingMap', () => ({
  default: () => <div data-testid="parking-map" />,
}))

describe('MapPage', () => {
  it('debe renderizar la página del mapa', () => {
    render(<MapPage />)

    expect(
      screen.getByRole('heading', { name: 'Parkito' })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Mapa de parqueaderos')
    ).toBeInTheDocument()
  })

  it('debe renderizar el componente del mapa', () => {
    render(<MapPage />)

    expect(
      screen.getByTestId('parking-map')
    ).toBeInTheDocument()
  })

  it('debe mostrar la leyenda de disponibilidad', () => {
    render(<MapPage />)

    expect(screen.getByText('Disponible')).toBeInTheDocument()
    expect(screen.getByText('Pocos cupos')).toBeInTheDocument()
    expect(screen.getByText('Lleno')).toBeInTheDocument()
  })

  it('debe indicar que los datos son simulados', () => {
    render(<MapPage />)

    expect(
      screen.getByText(
        'Información simulada para pruebas de desarrollo.'
      )
    ).toBeInTheDocument()
  })
})
