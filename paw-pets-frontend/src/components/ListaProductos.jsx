import Producto from './Producto';
import { EstadoVacio } from './Estados';

export default function ListaProductos({ productos, onAgregar }) {
  if (productos.length === 0) {
    return <EstadoVacio icono="search_off">No hay productos para mostrar.</EstadoVacio>;
  }
  return (
    <div className="row g-4">
      {productos.map((producto) => (
        <div className="col-sm-6 col-lg-4 col-xl-3" key={producto.id}>
          <Producto {...producto} onAgregar={onAgregar} />
        </div>
      ))}
    </div>
  );
}
