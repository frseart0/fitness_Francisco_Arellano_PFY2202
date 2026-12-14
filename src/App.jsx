import { useState } from 'react'
import DetalleEntrenamiento from './components/DetalleEntrenamiento'
import ListaEntrenamientos from './components/ListaEntrenamientos'
import './App.css'

export default function App() {
  const [seleccionado, setSeleccionado] = useState(null)

  return (
    <main className="pagina">
      <header className="cabecera">
        <p className="marca">Fitness</p>
        <h1>Seguimiento de entrenamientos</h1>
      </header>
      {seleccionado ? (
        <DetalleEntrenamiento id={seleccionado} onVolver={() => setSeleccionado(null)} />
      ) : (
        <ListaEntrenamientos onElegir={setSeleccionado} />
      )}
    </main>
  )
}
