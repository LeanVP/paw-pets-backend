import { useState } from 'react';
import { Link } from 'react-router-dom';
import { precioCLP } from '../utils/formato';
import Icono from './Icono';

export default function Producto({
  id,
  nombre,
  imagen,
  precio,
  precioOferta,
  stock,
  onAgregar,
}) {
  const [imagenFallo, setImagenFallo] = useState(false);
  const enOferta = precioOferta > 0;

  return (
    <article className="card h-100 producto-card">
      {enOferta && (
        <span className="producto-oferta">
          <Icono nombre="sell" />
          Oferta
        </span>
      )}
      {imagen?.trim() && !imagenFallo ? (
        <img
          src={imagen}
          alt={nombre}
          className="card-img-top producto-imagen"
          loading="lazy"
          onError={() => setImagenFallo(true)}
        />
      ) : (
        <div className="producto-imagen producto-placeholder">
          <Icono nombre="hide_image" />
          <span>Imagen no disponible</span>
        </div>
      )}
      <div className="card-body d-flex flex-column">
        <h3 className="h6 card-title">
          <Link to={`/productos/${id}`} className="text-reset">
            {nombre}
          </Link>
        </h3>
        <p className="mb-3 producto-precio">
          {enOferta && (
            <span className="text-decoration-line-through text-secondary me-2">
              {precioCLP(precio)}
            </span>
          )}
          <strong>{precioCLP(enOferta ? precioOferta : precio)}</strong>
        </p>
        <button
          type="button"
          className="btn btn-primary mt-auto"
          disabled={stock === 0}
          onClick={() => onAgregar(id)}
        >
          <Icono nombre={stock === 0 ? 'remove_shopping_cart' : 'add_shopping_cart'} />
          {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  );
}
