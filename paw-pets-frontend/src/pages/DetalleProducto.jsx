import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useCarrito from '../hooks/useCarrito';
import useColeccion from '../hooks/useColeccion';
import { precioCLP } from '../utils/formato';
import { enOferta, precioFinal } from '../utils/productos';
import { EstadoCarga, EtiquetaEstado } from '../components/Estados';
import Icono from '../components/Icono';

function ContenidoDetalleProducto() {
  const { id } = useParams();
  const producto = useColeccion('productos').find((p) => p.id === Number(id));
  const { agregar } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const [imagenFallo, setImagenFallo] = useState(false);

  if (!producto) {
    return (
      <p className="alert alert-warning">
        Producto no encontrado. <Link to="/productos">Volver al catálogo</Link>
      </p>
    );
  }

  function agregarAlCarrito() {
    agregar(producto.id, cantidad);
    setAgregado(true);
  }

  return (
    <div className="row g-4">
      <div className="col-md-6">
        {producto.imagen?.trim() && !imagenFallo ? (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid detalle-imagen"
            onError={() => setImagenFallo(true)}
          />
        ) : (
          <div className="producto-placeholder detalle-imagen">
            <Icono nombre="hide_image" />
            Imagen no disponible
          </div>
        )}
      </div>
      <div className="col-md-6">
        <h1 className="h2">{producto.nombre}</h1>
        <p className="h4">
          {enOferta(producto) && (
            <span className="text-decoration-line-through text-secondary me-2">
              {precioCLP(producto.precio)}
            </span>
          )}
          {precioCLP(precioFinal(producto))}
        </p>
        <p>{producto.descripcion}</p>
        <p>
          {producto.stock > 0 ? (
            <EtiquetaEstado tipo="ok" icono="inventory_2">
              Stock disponible: {producto.stock}
            </EtiquetaEstado>
          ) : (
            <EtiquetaEstado tipo="error">Sin stock</EtiquetaEstado>
          )}
        </p>
        <div className="d-flex gap-2 align-items-center mb-3">
          <label htmlFor="cantidad" className="form-label mb-0">
            Cantidad
          </label>
          <input
            id="cantidad"
            type="number"
            className="form-control w-auto"
            min={1}
            max={producto.stock}
            value={cantidad}
            onChange={(e) =>
              setCantidad(Math.min(producto.stock, Math.max(1, Number(e.target.value))))
            }
          />
          <button
            type="button"
            className="btn btn-primary"
            disabled={producto.stock === 0}
            onClick={agregarAlCarrito}
          >
            <Icono nombre="add_shopping_cart" />
            Agregar al carrito
          </button>
        </div>
        {agregado && (
          <p className="alert alert-success alerta-paw" role="status">
            <Icono nombre="check_circle" />
            Producto agregado. <Link to="/carrito">Ver carrito</Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default function DetalleProducto() {
  return (
    <EstadoCarga colecciones={['productos']}>
      <ContenidoDetalleProducto />
    </EstadoCarga>
  );
}
