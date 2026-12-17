// src/Components/NuestrosClientes/NoTransitionExample.jsx
import Carousel from 'react-bootstrap/Carousel';
import './nuestrosClientes.css';

// Si el usuario pidió reducir animaciones, el carrusel no avanza solo
const reducirMovimiento =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function NoTransitionExample() {
  return (
    <section className='ClientesMobile'>
      <div className='encabezado'>
        <span className='section-eyebrow'>Confían en nosotros</span>
        <h3 className='titulo'>Clientes satisfechos</h3>
      </div>

      <Carousel slide={false} className='carrusel' variant='dark' interval={reducirMovimiento ? null : 3000}>
        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/MunicipioLomas.webp" alt="Municipio de Lomas" />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/Arca.webp" alt="Arca" />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/Banfield.webp" alt="Banfield" />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/Unla.webp" alt="UNLa" />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/Anses.webp" alt="Anses" />
          </div>
        </Carousel.Item>

       

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/Unab.webp" alt="Unab" />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide-frame">
            <img className="slide-img" src="/img/index/clientes/LosAndes.webp" alt="Los Andes" />
          </div>
        </Carousel.Item>

       

      </Carousel>
    </section>
  );
}
export default NoTransitionExample;
