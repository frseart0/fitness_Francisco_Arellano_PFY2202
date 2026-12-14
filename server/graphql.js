import { buildSchema, graphql } from 'graphql'
import { detalles, entrenamientos } from './data.js'

export { entrenamientos }

const schema = buildSchema(`
  type Ejercicio {
    nombre: String!
    repeticiones: String!
  }

  type Entrenamiento {
    id: ID!
    titulo: String!
    calorias: Int!
    ejercicios: [Ejercicio!]!
  }

  type Query {
    entrenamiento(id: ID!): Entrenamiento
  }
`)

const root = {
  entrenamiento: ({ id }) => detalles.find((item) => item.id === id) ?? null,
}

export function ejecutarGraphql(query, variables) {
  return graphql({
    schema,
    source: query,
    rootValue: root,
    variableValues: variables,
  })
}
