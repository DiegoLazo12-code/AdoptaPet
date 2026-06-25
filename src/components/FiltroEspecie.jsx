import React from 'react'

const opciones = [
  { value: 'todas', label: 'Todas' },
  { value: 'perro', label: 'Perros' },
  { value: 'gato', label: 'Gatos' },
  { value: 'otro', label: 'Otros' },
]

function FiltroEspecie({ especieSeleccionada, onChange }) {
  return (
    <section className="filtro-especie">
      <div className="filtro-especie__label">Filtrar por especie</div>
      <div className="filtro-especie__controls">
        {opciones.map((opcion) => (
          <button
            key={opcion.value}
            type="button"
            className={`filtro-especie__button ${especieSeleccionada === opcion.value ? 'filtro-especie__button--active' : ''}`}
            onClick={() => onChange(opcion.value)}
          >
            {opcion.label}
          </button>
        ))}
      </div>
      <div className="filtro-especie__select-group">
        <label htmlFor="especie-select" className="filtro-especie__select-label">
          Seleccionar especie
        </label>
        <select
          id="especie-select"
          className="filtro-especie__select"
          value={especieSeleccionada}
          onChange={(event) => onChange(event.target.value)}
        >
          {opciones.map((opcion) => (
            <option key={opcion.value} value={opcion.value}>
              {opcion.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default FiltroEspecie
