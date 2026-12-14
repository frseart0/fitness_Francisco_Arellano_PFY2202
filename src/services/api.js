function recurso(ruta) {
  const base = import.meta.env?.BASE_URL ?? '/'
  return `${base}${ruta}`
}

export async function getEntrenamientos() {
  const respuesta = await fetch(recurso('api/entrenamientos'))
  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los entrenamientos')
  }
  return respuesta.json()
}

const CONSULTA_ENTRENAMIENTO = `
  query Entrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      calorias
      ejercicios {
        nombre
        repeticiones
      }
    }
  }
`

export async function getEntrenamiento(id) {
  const respuesta = await fetch(recurso('graphql'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: CONSULTA_ENTRENAMIENTO,
      variables: { id },
    }),
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo cargar el detalle del entrenamiento')
  }

  const json = await respuesta.json()
  if (json.errors?.length) {
    throw new Error(json.errors[0].message)
  }
  return json.data.entrenamiento
}
