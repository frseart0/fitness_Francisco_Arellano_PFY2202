import { expect, test } from '@jest/globals'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { getEntrenamiento, getEntrenamientos } from './api.js'

test('lista los entrenamientos', async () => {
  const lista = await getEntrenamientos()
  expect(lista.map((item) => item.titulo)).toEqual([
    'Carrera suave',
    'Fuerza de tren superior',
    'HIIT',
    'Movilidad',
  ])
})

test('avisa si el listado falla', async () => {
  server.use(http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 })))
  await expect(getEntrenamientos()).rejects.toThrow('No se pudieron cargar los entrenamientos')
})

test('trae el detalle con ejercicios y calorías', async () => {
  const detalle = await getEntrenamiento('carrera')
  expect(detalle.calorias).toBe(280)
  expect(detalle.ejercicios[0]).toEqual({
    nombre: 'Trote continuo',
    repeticiones: '20 minutos',
  })
})

test('devuelve nulo si el entrenamiento no existe', async () => {
  const detalle = await getEntrenamiento('no-existe')
  expect(detalle).toBeNull()
})

test('avisa si GraphQL responde con error', async () => {
  server.use(
    http.post('*/graphql', () => HttpResponse.json({ errors: [{ message: 'Fallo de consulta' }] })),
  )
  await expect(getEntrenamiento('carrera')).rejects.toThrow('Fallo de consulta')
})

test('avisa si el detalle no responde', async () => {
  server.use(http.post('*/graphql', () => new HttpResponse(null, { status: 500 })))
  await expect(getEntrenamiento('carrera')).rejects.toThrow(
    'No se pudo cargar el detalle del entrenamiento',
  )
})
