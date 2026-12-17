import React from 'react';
import './clientesDesktop.css';

const clientes = [
    { src: '/img/index/clientes/MunicipioLomas.webp', alt: 'Municipio de Lomas' },
    { src: '/img/index/clientes/Arca.webp', alt: 'Arca' },
    { src: '/img/index/clientes/Banfield.webp', alt: 'Banfield' },
    { src: '/img/index/clientes/Unla.webp', alt: 'UNLa' },
    { src: '/img/index/clientes/Anses.webp', alt: 'Anses' },
    { src: '/img/index/clientes/Unab.webp', alt: 'UNAB' },
    { src: '/img/index/clientes/LosAndes.webp', alt: 'Los Andes' },
];

function ClientesDesktop() {
    return (
        <section className='ClientesDesktop'>
            <div className='encabezado reveal'>
                <span className='section-eyebrow'>Confían en nosotros</span>
                <h2 className='titulo'>Clientes satisfechos</h2>
            </div>

            <div className='marquee'>
                {/* Se duplica la lista para lograr un desplazamiento continuo */}
                <div className='marquee-track'>
                    {[...clientes, ...clientes].map((c, i) => (
                        <div className='logo-card' key={i} aria-hidden={i >= clientes.length}>
                            <img src={c.src} alt={i < clientes.length ? c.alt : ''} className='img' />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ClientesDesktop;
