import { http, HttpResponse } from 'msw'
import { ejecutarGraphql, entrenamientos } from '../../server/graphql.js'

export const handlers = [
  http.get('*/api/entrenamientos', () => HttpResponse.json(entrenamientos)),
  http.post('*/graphql', async ({ request }) => {
    const cuerpo = await request.json()
    if (typeof cuerpo.query !== 'string' || cuerpo.query.trim() === '') {
      return HttpResponse.json(
        { errors: [{ message: 'Falta la consulta GraphQL' }] },
        { status: 400 },
      )
    }
    return HttpResponse.json(await ejecutarGraphql(cuerpo.query, cuerpo.variables))
  }),
]
