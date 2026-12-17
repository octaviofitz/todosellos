import { useState } from "react";
import Modal from "react-bootstrap/Modal";

const Flecha = ({ direccion }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
    <path
      d={direccion === "izquierda" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const Lupa = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
    <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

// Muestra la imagen principal y, si hay más de una, flechas y miniaturas para cambiarla.
export default function Galeria({ imagenes, titulo }) {
  const [actual, setActual] = useState(0);
  const [ampliada, setAmpliada] = useState(false);
  const total = imagenes.length;

  // Avanza o retrocede dando la vuelta al llegar a un extremo
  const mover = (paso) => setActual((i) => (i + paso + total) % total);

  return (
    <div className="galeria">
      <div className="contenedorImagen">
        <button type="button" className="galeria-ampliar" onClick={() => setAmpliada(true)} aria-label="Ver imagen completa">
          <img src={imagenes[actual]} alt={titulo} className="img" />
          <span className="galeria-pista" aria-hidden="true">
            <Lupa /> Tocá para ampliar
          </span>
        </button>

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

      {/* Imagen completa */}
      <Modal show={ampliada} onHide={() => setAmpliada(false)} centered size="xl" dialogClassName="galeria-modal">
        <Modal.Header closeButton>
          <Modal.Title as="p" className="galeria-modal-titulo">{titulo}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img src={imagenes[actual]} alt={titulo} />
          {total > 1 && (
            <>
              <button type="button" className="galeria-flecha galeria-flecha--izq" onClick={() => mover(-1)} aria-label="Imagen anterior">
                <Flecha direccion="izquierda" />
              </button>
              <button type="button" className="galeria-flecha galeria-flecha--der" onClick={() => mover(1)} aria-label="Imagen siguiente">
                <Flecha direccion="derecha" />
              </button>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
