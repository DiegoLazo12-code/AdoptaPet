import React from 'react'
import MascotaCard from './MascotaCard.jsx'

function ListaMascotas({ mascotas }) {
  return (
    <section className="lista-mascotas">
      {mascotas.map((mascota) => (
        <MascotaCard key={mascota.id} mascota={mascota} />
      ))}
    </section>
  )
}

export default ListaMascotas
