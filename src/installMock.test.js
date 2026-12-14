import { afterEach, expect, test } from '@jest/globals'
import { installMock } from './installMock.js'

const fetchInicial = window.fetch

afterEach(() => {
  window.fetch = fetchInicial
})

test('responde el listado en una ruta de GitHub Pages', async () => {
  installMock()

  const respuesta = await fetch(new Request('http://localhost/fitness/api/entrenamientos'))
  const lista = await respuesta.json()

  expect(respuesta.ok).toBe(true)
  expect(lista[0].titulo).toBe('Carrera suave')
})

test('responde el detalle GraphQL', async () => {
  installMock()

  const respuesta = await fetch('/graphql', {
    method: 'post',
    body: JSON.stringify({
      query: 'query { entrenamiento(id: "carrera") { titulo calorias } }',
    }),
  })
  const json = await respuesta.json()

  expect(json.data.entrenamiento).toEqual({ titulo: 'Carrera suave', calorias: 280 })
})

test('rechaza una consulta GraphQL vacía', async () => {
  installMock()

  const respuesta = await fetch('/graphql', { method: 'POST', body: '{}' })
  const json = await respuesta.json()
  const vacia = await fetch('/graphql', {
    method: 'POST',
    body: JSON.stringify({ query: '   ' }),
  })

  expect(respuesta.status).toBe(400)
  expect(json.errors[0].message).toBe('Falta la consulta GraphQL')
  expect(vacia.status).toBe(400)
})

test('deja pasar las demás peticiones', async () => {
  window.fetch = async () => Response.json({ externo: true })
  installMock()

  const respuesta = await fetch('/otra')

  expect(await respuesta.json()).toEqual({ externo: true })
})
