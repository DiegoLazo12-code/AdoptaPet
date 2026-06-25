import React from 'react'

function MascotaCard({ mascota }) {
  const { nombre, raza, edad, especie, descripcion, caracteristicas } = mascota

  return (
    <article className="mascota-card">
      <h2>{nombre}</h2>
      <p><strong>Raza:</strong> {raza}</p>
      <p><strong>Edad:</strong> {edad} años</p>
      <p><strong>Especie:</strong> {especie}</p>
      <p><strong>Descripción:</strong> {descripcion}</p>
      <p><strong>Características:</strong> {caracteristicas.join(', ')}</p>
    </article>
  )
}

export default MascotaCard
