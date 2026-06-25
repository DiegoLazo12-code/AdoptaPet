import { useState } from 'react'
import ListaMascotas from './components/ListaMascotas.jsx'
import FiltroEspecie from './components/FiltroEspecie.jsx'
import { mascotas } from '../data/mascota.js'
import './App.css'

function App() {
  const [especieSeleccionada, setEspecieSeleccionada] = useState('todas')
  const [busqueda, setBusqueda] = useState('')

  const mascotasFiltradas = mascotas
    .filter((mascota) =>
      especieSeleccionada === 'todas'
        ? true
        : mascota.especie.toLowerCase() === especieSeleccionada
    )
    .filter((mascota) =>
      mascota.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
    )

  const urgenciasContadas = mascotasFiltradas.filter((mascota) => mascota.adopcionUrgente).length

  return (
    <main className="app">
      <section className="app-header">
        <h1>AdoptaPet</h1>
        <p>Explora mascotas disponibles para adopción según su especie y características.</p>
        <div className="app-search">
          <label htmlFor="busqueda-nombre" className="app-search__label">
            Buscar por nombre
          </label>
          <input
            id="busqueda-nombre"
            type="text"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Escribe el nombre de la mascota"
            className="app-search__input"
          />
        </div>
      </section>

      <FiltroEspecie
        especieSeleccionada={especieSeleccionada}
        onChange={setEspecieSeleccionada}
      />

      {urgenciasContadas > 0 && (
        <div className="app-urgent-count">
          {urgenciasContadas} mascota{urgenciasContadas === 1 ? '' : 's'} con adopción urgente
        </div>
      )}

      {mascotasFiltradas.length > 0 ? (
        <ListaMascotas mascotas={mascotasFiltradas} />
      ) : (
        <div className="app-empty-state">No hay mascotas que coincidan</div>
      )}
    </main>
  )
}

export default App
