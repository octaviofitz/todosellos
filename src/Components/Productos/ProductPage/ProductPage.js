import { useParams, useNavigate, Link } from "react-router-dom";
import { useCart } from "../../../Context/CartContext";
import { Button } from "react-bootstrap";
import products from "../../../Data/Productos.json";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Galeria from "./Galeria";
import "./productPage.css";

export default function ProductPage() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="producto-no-encontrado">
        <p>Producto no encontrado.</p>
        <Link to="/">Volver al inicio</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Producto añadido al carrito", {
      autoClose: 2200,
      position: "top-right",
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      /* theme: "colored", */
      style:{
        backgroundColor: '#eff3f3',
        color: 'black'
      }
    });
  };

  return (
    <article className="productoDetalle">
      {/* Contenedor del botón atrás */}
      <div className="contenedor-botonatras">
        <Button
          variant="link"
          className="botonatras"
          onClick={() => navigate(-1)}
        >
          <span aria-hidden="true">←</span> Volver atrás
        </Button>
      </div>

      <div className="productPage">

        <div className="conteinerGeneral">

          <Galeria
            key={product.id}
            imagenes={[product.image, ...(product.extraImages || [])]}
            titulo={product.title}
          />

          <div className="contenedorData">
            <span className="section-eyebrow">{product.category}</span>
            <h2 className="titulo">{product.title}</h2>

            <p className="precio">${product.price.toLocaleString("es-AR")}</p>

            <p className="formaPago">
              Se puede abonar por transferencia, efectivo y tarjeta
            </p>

            <ul className="medios-pago" aria-label="Medios de pago">
              <li><i className="fas fa-exchange-alt" aria-hidden="true"></i> Transferencia</li>
              <li><i className="fas fa-money-bill-wave" aria-hidden="true"></i> Efectivo</li>
              <li><i className="far fa-credit-card" aria-hidden="true"></i> Tarjeta</li>
            </ul>

            <Button
              variant="secondary"
              size="lg"
              className="boton-carrito"
              onClick={handleAddToCart}
            >
              Agregar al carrito
            </Button>
          </div>

        </div>

        <div className="containerCaracteristicas">
          <p className="caracteristicas">Características:</p>
          <p className="descripcion">{product.description}</p>
        </div>

      </div>

      <ToastContainer />
    </article>
  );
}
