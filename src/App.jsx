import ListaMascotas from './components/ListaMascotas.jsx'
import { mascotas } from '../data/mascota.js'
import './App.css'

function App() {
  return (
    <main className="app">
      <section className="app-header">
        <h1>AdoptaPet</h1>
        <p>Explora mascotas disponibles para adopción según su especie y características.</p>
      </section>

      <ListaMascotas mascotas={mascotas} />
    </main>
  )
}

export default App
