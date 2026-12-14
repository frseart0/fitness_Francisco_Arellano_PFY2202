import { expect, test, jest } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import ListaEntrenamientos from './ListaEntrenamientos.jsx'

test('muestra título, duración y categoría', async () => {
  render(<ListaEntrenamientos onElegir={() => {}} />)

  expect(screen.getByText('Cargando entrenamientos…')).toBeInTheDocument()
  expect(await screen.findByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument()
  expect(screen.getByText('30 min')).toBeInTheDocument()
  expect(screen.getAllByText('cardio').length).toBeGreaterThan(0)
  expect(screen.getByText('fuerza')).toBeInTheDocument()
  expect(screen.getByText('flexibilidad')).toBeInTheDocument()
})

test('avisa qué entrenamiento se eligió', async () => {
  const onElegir = jest.fn()
  render(<ListaEntrenamientos onElegir={onElegir} />)

  const titulo = await screen.findByRole('heading', { name: 'Carrera suave' })
  fireEvent.click(titulo.closest('article').querySelector('button'))

  expect(onElegir).toHaveBeenCalledWith('carrera')
})

test('muestra el error del listado y permite reintentar', async () => {
  server.use(http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
  render(<ListaEntrenamientos onElegir={() => {}} />)

  expect(await screen.findByText('No se pudieron cargar los entrenamientos')).toBeInTheDocument()

  server.resetHandlers()
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(await screen.findByRole('heading', { name: 'HIIT' })).toBeInTheDocument()
})
