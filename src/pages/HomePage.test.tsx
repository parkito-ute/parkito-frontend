import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import HomePage from './HomePage'
import { getApiStatus } from '../services/api.service'

vi.mock('../services/api.service', () => ({
  getApiStatus: vi.fn(),
}))

const mockApiStatus = vi.mocked(getApiStatus)

describe('HomePage', () => {
  beforeEach(() => {
    mockApiStatus.mockReset()

    mockApiStatus.mockResolvedValue({
      name: 'Parkito API',
      version: '1.0.0',
      status: 'online',
      message: 'Bienvenido a la API de Parkito',
    })
  })

  it('debe renderizar la página principal', async () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { name: 'Parkito' })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Encuentra tu próximo parqueadero.')
    ).toBeInTheDocument()

    await screen.findByText('Backend conectado correctamente')
  })

  it('debe mostrar el estado de carga', () => {
    mockApiStatus.mockImplementation(
      () => new Promise(() => {})
    )

    render(<HomePage />)

    expect(
      screen.getByText('Conectando con Parkito API...')
    ).toBeInTheDocument()
  })

  it('debe mostrar una conexión exitosa con el backend', async () => {
    render(<HomePage />)

    expect(
      await screen.findByText('Backend conectado correctamente')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Bienvenido a la API de Parkito')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Estado: online')
    ).toBeInTheDocument()
  })

  it('debe manejar errores de conexión con el backend', async () => {
    mockApiStatus.mockRejectedValue(
      new Error('Error de conexión')
    )

    render(<HomePage />)

    expect(
      await screen.findByText('Backend desconectado')
    ).toBeInTheDocument()

    expect(
      screen.getByText('No se pudo establecer conexión con la API.')
    ).toBeInTheDocument()
  })
})