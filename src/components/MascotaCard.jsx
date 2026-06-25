import React from 'react'

function MascotaCard({ mascota }) {
  const { nombre, raza, edad, especie, descripcion, caracteristicas, adopcionUrgente } = mascota
  const especieClass = `mascota-card--${especie.toLowerCase()}`
  const urgenteClass = adopcionUrgente ? 'mascota-card--urgente' : ''

  return (
    <article className={`mascota-card ${especieClass} ${urgenteClass}`}>
      <header className="mascota-card__header">
        <div>
          <h2 className="mascota-card__name">{nombre}</h2>
          {adopcionUrgente && (
            <span className="mascota-card__urgent-badge">URGENTE</span>
          )}
        </div>
        <span className="mascota-card__badge">{especie}</span>
      </header>

      <div className="mascota-card__details">
        <div className="mascota-card__detail">
          <span className="mascota-card__label">Raza:</span>
          <span>{raza}</span>
        </div>
        <div className="mascota-card__detail">
          <span className="mascota-card__label">Edad:</span>
          <span>{edad} años</span>
        </div>
        <div className="mascota-card__detail">
          <span className="mascota-card__label">Descripción:</span>
          <span>{descripcion}</span>
        </div>
      </div>

      <div className="mascota-card__features">
        <span className="mascota-card__label">Características:</span>
        <div className="mascota-card__chip-list">
          {caracteristicas.map((item) => (
            <span className="mascota-card__chip" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default MascotaCard
