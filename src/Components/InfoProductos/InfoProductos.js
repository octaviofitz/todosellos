import React from 'react';
import { Link } from "react-router-dom";

import './infoProductos.css';

const categorias = [
  { to: '/categoria/sellos', img: '/img/Productos/Sellos/Automatico2000.webp', alt: 'Sellos Lomas', nombre: 'Sellos' },
  { to: '/categoria/placasprofesionales', img: '/img/Productos/PlacasProfesionales/BicapaPlateada.webp', alt: 'Placas profesionales', nombre: 'Placas profesionales' },
  { to: '/categoria/grabados', img: '/img/Productos/Grabados/Mate.webp', alt: 'Grabados Todo sellos', nombre: 'Grabados' },
  { to: '/categoria/boligrafos', img: '/img/Productos/Boligrafos/Andes.webp', alt: 'Bolígrafos', nombre: 'Bolígrafos' },
  { to: '/categoria/llaveros', img: '/img/Productos/Llaveros/Acrilico.webp', alt: 'Llaveros', nombre: 'Llaveros' },
  { to: '/categoria/chapas', img: '/img/Productos/Chapas/ChapasMascotas.webp', alt: 'Chapas Identificatorias', nombre: 'Chapas identificatorias' },
];

function InfoProductos() {
  return (
    <section className='infoproductos' id='productos'>
      <div className='encabezado reveal'>
        <span className='section-eyebrow'>Lo que hacemos</span>
        <h2 className='titulo'>Productos</h2>
        <p className='bajada'>Elegí una categoría y descubrí todo lo que podemos fabricar para vos.</p>
      </div>

      <div className='grilla'>
        {categorias.map((c, i) => (
          <Link
            to={c.to}
            className='card-producto reveal'
            key={c.to}
            style={{ transitionDelay: `${(i % 3) * 90}ms` }}
          >
            <div className='card-imagen'>
              <img className='img' src={c.img} alt={c.alt} loading='lazy' />
            </div>
            <div className='card-cuerpo'>
              <p className='subtitulo'>{c.nombre}</p>
              <span className='card-cta'>Ver productos <span aria-hidden='true'>→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default InfoProductos;
