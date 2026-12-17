import React from 'react';

import './header.css';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=+541150381057&text=Hola 😁, vengo de la página web. Quisiera realizar una consulta: ';

const rubros = ['Sellos', 'Grabados', 'Placas', 'Corte láser'];

function Header() {
  const irAProductos = (e) => {
    e.preventDefault();
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className='header'>
      <div className='hero-foto'>
        <picture>
          <source media='(min-width: 1024px)' srcSet='/img/header/headerDesktop.webp' />
          <img src='/img/header/header.webp' alt='Mostrador del local de Todo Sellos' />
        </picture>

      </div>

      <div className='hero-texto'>
        <p className='hero-kicker'>Lomas de Zamora · Desde hace más de 30 años</p>

        <h1 className='titulo'>
          Todo <span>Sellos</span>
        </h1>

        <h2 className='subtitle-banner'>Fábrica de sellos, grabados y cortes láser</h2>

        <div className='header-botones'>
          <a
            href={WHATSAPP_URL}
            className='btn-hero btn-hero--principal'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Consultar por WhatsApp'
          >
            <i className='fab fa-whatsapp' aria-hidden='true'></i> Consultar
          </a>
          <a href='#productos' className='btn-hero btn-hero--secundario' onClick={irAProductos}>
            Ver productos <span aria-hidden='true'>→</span>
          </a>
        </div>

        <ul className='hero-rubros' aria-label='Rubros'>
          {rubros.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Header;
