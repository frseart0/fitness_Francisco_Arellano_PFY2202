import { expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import DetalleEntrenamiento from './DetalleEntrenamiento.jsx'

test('muestra ejercicios, repeticiones y calorías', async () => {
  render(<DetalleEntrenamiento id="fuerza-superior" onVolver={() => {}} />)

  expect(screen.getByText('Cargando detalle…')).toBeInTheDocument()
  expect(await screen.findByRole('heading', { name: 'Fuerza de tren superior' })).toBeInTheDocument()
  expect(screen.getByText('Flexiones')).toBeInTheDocument()
  expect(screen.getByText('3 x 12')).toBeInTheDocument()
  expect(screen.getByText('220 kcal')).toBeInTheDocument()
})

test('avisa si el detalle falla y permite reintentar', async () => {
  server.use(
    http.post('*/graphql', () => HttpResponse.json({ errors: [{ message: 'Fallo de consulta' }] })),
  )
  render(<DetalleEntrenamiento id="carrera" onVolver={() => {}} />)

  expect(await screen.findByText('Fallo de consulta')).toBeInTheDocument()

  server.resetHandlers()
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(await screen.findByText('Trote continuo')).toBeInTheDocument()
})

test('indica que el entrenamiento no existe y permite volver', async () => {
  const onVolver = jest.fn()
  render(<DetalleEntrenamiento id="no-existe" onVolver={onVolver} />)

  expect(await screen.findByRole('heading', { name: 'Entrenamiento no encontrado' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Volver' }))
  expect(onVolver).toHaveBeenCalled()
})
