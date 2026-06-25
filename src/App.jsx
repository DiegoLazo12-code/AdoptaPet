import { useState } from 'react'
import ListaMascotas from './components/ListaMascotas.jsx'
import FiltroEspecie from './components/FiltroEspecie.jsx'
import { mascotas } from '../data/mascota.js'
import './App.css'

function App() {
  const [especieSeleccionada, setEspecieSeleccionada] = useState('todas')
  const mascotasFiltradas =
    especieSeleccionada === 'todas'
      ? mascotas
      : mascotas.filter((mascota) => mascota.especie.toLowerCase() === especieSeleccionada)

  return (
    <main className="app">
      <section className="app-header">
        <h1>AdoptaPet</h1>
        <p>Explora mascotas disponibles para adopción según su especie y características.</p>
      </section>

      <FiltroEspecie
        especieSeleccionada={especieSeleccionada}
        onChange={setEspecieSeleccionada}
      />

      <ListaMascotas mascotas={mascotasFiltradas} />
    </main>
  )
}

export default App
