import { useEffect, useState } from 'react'
import { getEntrenamientos } from '../services/api'

export default function ListaEntrenamientos({ onElegir }) {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let activo = true

    getEntrenamientos()
      .then((lista) => {
        if (!activo) return
        setEntrenamientos(lista)
        setEstado('listo')
      })
      .catch((err) => {
        if (!activo) return
        setError(err.message)
        setEstado('error')
      })

    return () => {
      activo = false
    }
  }, [intento])

  return (
    <section>
      <p className="bajada">
        Elige un entrenamiento para ver sus ejercicios, repeticiones y calorías.
      </p>

      {estado === 'cargando' && <p className="estado">Cargando entrenamientos…</p>}

      {estado === 'error' && (
        <div className="aviso">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => {
              setEstado('cargando')
              setError('')
              setIntento((valor) => valor + 1)
            }}
          >
            Reintentar
          </button>
        </div>
      )}

      {estado === 'listo' && (
        <ul className="lista">
          {entrenamientos.map((entrenamiento) => (
            <li key={entrenamiento.id}>
              <article className="tarjeta">
                <p className="categoria">{entrenamiento.categoria}</p>
                <h2>{entrenamiento.titulo}</h2>
                <p className="meta">{entrenamiento.duracion} min</p>
                <button type="button" onClick={() => onElegir(entrenamiento.id)}>
                  Ver detalle
                </button>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
