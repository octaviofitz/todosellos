import React from 'react';

import './presentacion.css';

const destacados = [
    { numero: '+30', texto: 'años de experiencia' },
    { numero: 'Láser', texto: 'maquinaria de última tecnología' },
    { numero: '1 a 1', texto: 'asesoramiento personalizado' },
];

function Presentacion() {
    return (
        <section className='presentacion' id='nosotros'>
            <div className='presentacion-grid reveal'>
                <div>
                    <span className='section-eyebrow'>Quiénes somos</span>
                    <h3 className='titulo'>Nosotros</h3>
                    <p className='texto'><strong>TODO SELLOS</strong> es una empresa con <strong>más de 30 años de experiencia en la fabricación de sellos, placas, grabados y cortes láser</strong>. Brindamos soluciones de calidad a particulares, empresas, emprendimientos y proveedores del rubro.</p>
                    <p className='texto'>Nuestra fábrica cuenta con maquinaria de última tecnología y un equipo altamente capacitado, lo que nos permite garantizar trabajos precisos, duraderos y de excelente terminación.</p>
                    <p className='texto'>Te esperamos en nuestro local de <strong>Mariano Boedo 438, Lomas de Zamora</strong>, donde encontrarás asesoramiento personalizado y la mejor atención.</p>
                </div>

                <ul className='destacados'>
                    {destacados.map((d) => (
                        <li key={d.texto} className='destacado'>
                            <span className='destacado-numero'>{d.numero}</span>
                            <span className='destacado-texto'>{d.texto}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Presentacion;
