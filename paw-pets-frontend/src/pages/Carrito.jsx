import { Link } from 'react-router-dom';
import useCarrito from '../hooks/useCarrito';
import { precioCLP } from '../utils/formato';
import { precioFinal } from '../utils/productos';
import { EstadoCarga, EstadoVacio } from '../components/Estados';
import Icono from '../components/Icono';

function ContenidoCarrito() {
  const { items, total, cambiarCantidad, quitar, vaciar } = useCarrito();

  if (items.length === 0) {
    return (
      <EstadoVacio
        icono="shopping_cart"
        accion={
          <Link to="/productos" className="btn btn-primary">
            Ver productos
          </Link>
        }
      >
        Tu carrito está vacío.
      </EstadoVacio>
    );
  }

  return (
    <>
      <h1 className="section-title">Carrito de compras</h1>
      <div className="card tabla-card table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col">Precio</th>
              <th scope="col">Cantidad</th>
              <th scope="col">Subtotal</th>
              <th scope="col">
                <span className="visually-hidden">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ producto, cantidad, subtotal }) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{precioCLP(precioFinal(producto))}</td>
                <td>
                  <input
                    type="number"
                    className="form-control form-control-sm cantidad-input"
                    aria-label={`Cantidad de ${producto.nombre}`}
                    min={1}
                    max={producto.stock}
                    value={cantidad}
                    onChange={(e) => cambiarCantidad(producto.id, Number(e.target.value))}
                  />
                </td>
                <td>{precioCLP(subtotal)}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => quitar(producto.id)}
                  >
                    <Icono nombre="delete" />
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="h4 text-end mt-3">Total: {precioCLP(total)}</p>
      <div className="d-flex justify-content-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={vaciar}>
          <Icono nombre="remove_shopping_cart" />
          Limpiar
        </button>
        <Link to="/checkout" className="btn btn-success">
          <Icono nombre="shopping_cart_checkout" />
          Comprar ahora
        </Link>
      </div>
    </>
  );
}

export default function Carrito() {
  return (
    <EstadoCarga colecciones={['productos']}>
      <ContenidoCarrito />
    </EstadoCarga>
  );
}
