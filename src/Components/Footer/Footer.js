import React from 'react';

import './footer.css';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=+541150381057&text=Hola 😁, vengo de la página web. Quisiera realizar una consulta: ';

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-contenido'>
        <div className='footer-marca'>
          <img src='/img/logos/logo.png' alt='Logo Todo Sellos' className='logo' />
          <div>
            <p className='footer-nombre'>Todo Sellos</p>
            <p className='footer-bajada'>Fábrica de sellos, grabados y cortes láser desde hace más de 30 años.</p>
          </div>
        </div>

        <div className='footer-columna'>
          <p className='footer-titulo'>Visitanos</p>
          <ul>
            <li>
              <a href='https://maps.app.goo.gl/d17Pv8L346W7RENw9' target='_blank' rel='noopener noreferrer'>
                <i className='fas fa-map-marker-alt' aria-hidden='true'></i>
                Mariano Boedo 438, Lomas de Zamora
              </a>
            </li>
            <li>
              <i className='far fa-clock' aria-hidden='true'></i>
              Lunes a viernes de 9 a 17 hs
            </li>
          </ul>
        </div>

        <div className='footer-columna'>
          <p className='footer-titulo'>Seguinos</p>
          <ul>
            <li>
              <a href='https://www.instagram.com/todosellos438/' target='_blank' rel='noopener noreferrer'>
                <i className='fab fa-instagram' aria-hidden='true'></i>
                @todosellos438
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer'>
                <i className='fab fa-whatsapp' aria-hidden='true'></i>
                11 5038-1057
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className='copy'>© {new Date().getFullYear()} Todo Sellos · Lomas de Zamora</p>
    </footer>
  );
}

export default Footer;
