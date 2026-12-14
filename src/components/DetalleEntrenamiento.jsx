import { useEffect, useState } from 'react'
import { getEntrenamiento } from '../services/api'

export default function DetalleEntrenamiento({ id, onVolver }) {
  const [entrenamiento, setEntrenamiento] = useState(null)
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let activo = true

    getEntrenamiento(id)
      .then((detalle) => {
        if (!activo) return
        setEntrenamiento(detalle)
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
  }, [id, intento])

  if (estado === 'cargando') {
    return <p className="estado">Cargando detalle…</p>
  }

  if (estado === 'error') {
    return (
      <section className="aviso">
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
      </section>
    )
  }

  if (!entrenamiento) {
    return (
      <section className="aviso">
        <h2>Entrenamiento no encontrado</h2>
        <button type="button" onClick={onVolver}>
          Volver
        </button>
      </section>
    )
  }

  return (
    <section className="detalle">
      <p className="categoria">Detalle</p>
      <h2>{entrenamiento.titulo}</h2>
      <p className="calorias">{entrenamiento.calorias} kcal</p>
      <ul className="ejercicios">
        {entrenamiento.ejercicios.map((ejercicio) => (
          <li key={ejercicio.nombre}>
            <span>{ejercicio.nombre}</span>
            <span className="repeticiones">{ejercicio.repeticiones}</span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onVolver}>
        Volver
      </button>
    </section>
  )
}
