import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import NotFoundPage from './NotFoundPage'

describe('NotFoundPage', () => {
  it('debe renderizar la página 404', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    )

    expect(
      screen.getByText(/404/)
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /inicio/i })
    ).toBeInTheDocument()
  })

  it('debe permitir regresar a la página principal', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/ruta-inexistente']}>
        <Routes>
          <Route path="/" element={<h1>Parkito Inicio</h1>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MemoryRouter>
    )

    await user.click(
      screen.getByRole('link', { name: /inicio/i })
    )

    expect(
      screen.getByRole('heading', { name: 'Parkito Inicio' })
    ).toBeInTheDocument()
  })
})