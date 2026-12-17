import React, { useState } from 'react'; // 
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../Context/CartContext';
import CartModal from "../Productos/CartModal/CartModal";

import './navbar.css';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=+541150381057&text=Hola 😁, vengo de la página web. Quisiera realizar una consulta: ';

function BasicNavbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Estado para el modal
  const [showCart, setShowCart] = useState(false);
  const handleShowCart = () => setShowCart(true);
  const handleCloseCart = () => setShowCart(false);

  // Nuevo: estado controlado del colapso del Navbar
  const [expanded, setExpanded] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Marca "Productos" como activo dentro de categorías y productos
  const enProductos = /^\/(categoria|producto)\//.test(location.pathname);

  // Utilidad: scroll robusto con reintentos hasta que el nodo exista
  const scrollWhenReady = (id) => {
    let attempts = 0;
    const maxAttempts = 60; // ~1 segundo si corre a 60fps

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // reflejamos el hash en la URL
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', `/#${id}`);
        } else {
          window.location.hash = `#${id}`;
        }
      } else if (attempts < maxAttempts) {
        attempts += 1;
        requestAnimationFrame(tryScroll);
      }
    };

    requestAnimationFrame(tryScroll);
  };

  // Ir a sección desde cualquier ruta
  const goToSection = (id) => (e) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      // 1) navegamos a la home
      navigate("/", { replace: false });
      // 2) intentamos scrollear cuando el DOM de Home esté listo
      scrollWhenReady(id);
    } else {
      // Ya en home: scrolleo directo
      scrollWhenReady(id);
    }

    setExpanded(false); // <--- cierra el menú en mobile
  };

  // Pequeña mejora: ícono del carrito como variable
  const CartIcon = (
    <button
      type="button"
      className="cart-wrapper"
      onClick={handleShowCart}
      aria-label={`Abrir carrito (${totalItems} ${totalItems === 1 ? 'producto' : 'productos'})`}
    >
      <svg className="cart-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
        <path
          d="M3 4h2l2.4 10.2a1.5 1.5 0 0 0 1.5 1.1h8.7a1.5 1.5 0 0 0 1.4-1.1L21 8H6.2"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
        />
        <circle cx="9.5" cy="19.5" r="1.5" fill="currentColor" />
        <circle cx="17" cy="19.5" r="1.5" fill="currentColor" />
      </svg>
      {totalItems > 0 && (
        <span className="cart-badge" aria-hidden="true">{totalItems}</span>
      )}
    </button>
  );

  return (
    <>
      {/* Agregamos expanded y onToggle para controlar el estado */}
      <Navbar
        expand="lg"
        className="navbar"
        collapseOnSelect
        expanded={expanded}
        onToggle={setExpanded}
      >
        <Container className="d-flex justify-content-between align-items-center">

          {/* LOGO */}
          <Navbar.Brand
            as={Link}
            to="/"
            className="d-flex align-items-center"
            onClick={() => setExpanded(false)}
          >
            <img src="/img/logos/logo.png" alt="Logo Todo Sellos" className="logo" />
            <span className="marca">
              <span className="marca-nombre">Todo Sellos</span>
              <span className="marca-bajada">Fábrica de sellos · Lomas de Zamora</span>
            </span>
          </Navbar.Brand>

          {/* MOBILE: carrito emoji + hamburguesa */}
          <div className="d-lg-none d-flex align-items-center gap-2 mobile-actions">
            {CartIcon}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
          </div>

          {/* NAVS + carrito en DESKTOP */}
          <Navbar.Collapse id="basic-navbar-nav" className="text-lg-end">
            <Nav className="ms-auto">
              {/* Usamos onClick + navigate manual para controlar el scroll */}
              <Nav.Link as={Link} to="/" onClick={goToSection('nosotros')}>
                Nosotros
              </Nav.Link>

              <NavDropdown
                title="Productos"
                id="basic-nav-dropdown"
                className={enProductos ? 'is-active' : ''}
              >
                {/* IMPORTANTE: cerrar el menú al clickear un item */}
                <NavDropdown.Item as={Link} to="/categoria/sellos" onClick={() => setExpanded(false)}>
                  Sellos
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/categoria/grabados" onClick={() => setExpanded(false)}>
                  Grabados 
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/categoria/placasprofesionales" onClick={() => setExpanded(false)}>
                  Placas profesionales
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/categoria/boligrafos" onClick={() => setExpanded(false)}>
                  Bolígrafos
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/categoria/llaveros" onClick={() => setExpanded(false)}>
                  Llaveros
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/categoria/chapas" onClick={() => setExpanded(false)}>
                  Chapas identificatorias
                </NavDropdown.Item>
              </NavDropdown>

              <Nav.Link as={Link} to="/" onClick={goToSection('contacto')}>
                Contacto
              </Nav.Link>

              {/* Carrito + consulta DESKTOP */}
              <div className="d-none d-lg-flex align-items-center nav-acciones">
                {CartIcon}
                <a
                  href={WHATSAPP_URL}
                  className="nav-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i> Consultar
                </a>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Modal del carrito */}
      <CartModal show={showCart} handleClose={handleCloseCart} />
    </>
  );
}

export default BasicNavbar;
