import { useParams, Link } from "react-router-dom";
import { Button } from 'react-bootstrap';
import products from "../../../Data/Productos.json";

import './categoriasProductos.css';

function CategoryPage() {
  const { categoria } = useParams();

  const filtered = products.filter(
    (p) => p.category.toLowerCase() === categoria.toLowerCase()
  );

  // Palabras conocidas que queremos separar
  const knownWords = ["profesionales", "grabados", "madera", "placas", "en"];

  const formatCategory = (word) => {
    let formatted = word;

    knownWords.forEach((kw) => {
      formatted = formatted.replace(
        new RegExp(kw, "gi"),
        (match) => " " + match
      );
    });

    // limpiar espacios extras y transformar
    formatted = formatted.trim().split(" ");

    return (
      formatted[0].charAt(0).toUpperCase() +
      formatted[0].slice(1).toLowerCase() +
      " " +
      formatted
        .slice(1)
        .map((w) => w.toLowerCase())
        .join(" ")
    ).trim();
  };

  const nombreCategoria = formatCategory(categoria);

  return (
    <section className="categoriasProductos">
      <nav className="migas" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span>Productos</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{nombreCategoria}</span>
      </nav>

      <div className="encabezado">
        <span className="section-eyebrow">Categoría</span>
        <h2 className="titulo">{nombreCategoria}</h2>
        {filtered.length > 0 && (
          <p className="cantidad">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </p>
        )}
      </div>

      <div className="container">
        {filtered.length > 0 ? (
          filtered.map((prod) => (
            <div className="containerCard" key={prod.id}>
              <div className="card">
                <Link to={`/producto/${prod.id}`} className="card-imagen" tabIndex={-1} aria-hidden="true">
                  <img
                    src={prod.image}
                    className="img"
                    alt=""
                    loading="lazy"
                  />
                </Link>
                <div className="containerData">
                  <h5 className="titulo">{prod.title}</h5>

                  {typeof prod.price === 'number' && (
                    <p className="precio">${prod.price.toLocaleString("es-AR")}</p>
                  )}

                  <Button
                    as={Link}
                    to={`/producto/${prod.id}`}
                    className="boton-carrito"
                  >
                    Ver detalles
                  </Button>

                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="vacio">
            <p>No hay productos en esta categoría.</p>
            <Link to="/" className="vacio-link">Volver al inicio</Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default CategoryPage;
