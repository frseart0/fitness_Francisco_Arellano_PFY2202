import { expect, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

test('abre el detalle de un entrenamiento y vuelve al listado', async () => {
  render(<App />)

  expect(await screen.findByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument()

  const titulo = screen.getByRole('heading', { name: 'Carrera suave' })
  fireEvent.click(titulo.closest('article').querySelector('button'))

  expect(await screen.findByText('Trote continuo')).toBeInTheDocument()
  expect(screen.getByText('20 minutos')).toBeInTheDocument()
  expect(screen.getByText('280 kcal')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Volver' }))

  expect(await screen.findByRole('heading', { name: 'Fuerza de tren superior' })).toBeInTheDocument()
  expect(screen.queryByText('280 kcal')).not.toBeInTheDocument()
})
