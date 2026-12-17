import { useState } from "react";

const Flecha = ({ direccion }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
    <path
      d={direccion === "izquierda" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

// Muestra la imagen principal y, si hay más de una, flechas y miniaturas para cambiarla.
export default function Galeria({ imagenes, titulo }) {
  const [actual, setActual] = useState(0);
  const total = imagenes.length;

  // Avanza o retrocede dando la vuelta al llegar a un extremo
  const mover = (paso) => setActual((i) => (i + paso + total) % total);

  return (
    <div className="galeria">
      <div className="contenedorImagen">
        <img src={imagenes[actual]} alt={titulo} className="img" />

        {total > 1 && (
          <>
            <button type="button" className="galeria-flecha galeria-flecha--izq" onClick={() => mover(-1)} aria-label="Imagen anterior">
              <Flecha direccion="izquierda" />
            </button>
            <button type="button" className="galeria-flecha galeria-flecha--der" onClick={() => mover(1)} aria-label="Imagen siguiente">
              <Flecha direccion="derecha" />
            </button>
            <span className="galeria-contador">{actual + 1} / {total}</span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="galeria-miniaturas">
          {imagenes.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`galeria-miniatura ${i === actual ? "is-activa" : ""}`}
              onClick={() => setActual(i)}
              aria-label={`Ver imagen ${i + 1} de ${total}`}
              aria-current={i === actual}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
