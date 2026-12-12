import { Link } from 'react-router-dom';
import { EstadoCarga } from '../components/Estados';
import ListaCategorias from '../components/ListaCategorias';
import ListaProductos from '../components/ListaProductos';
import useCarrito from '../hooks/useCarrito';
import useColeccion from '../hooks/useColeccion';

export default function Home() {
  const categorias = useColeccion('categorias');
  const productos = useColeccion('productos');
  const { agregar } = useCarrito();

  return (
    <>
      <section className="hero text-center">
        <h1>Todo lo que tu mascota necesita, en un solo lugar</h1>
        <p>
          Alimentos premium, accesorios, juguetes y farmacia veterinaria para perros,
          gatos y animales exóticos.
        </p>
        <Link to="/productos" className="btn btn-primary btn-lg">
          Ver productos
        </Link>
      </section>

      <section className="mb-5">
        <h2 className="section-title">Categorías</h2>
        <EstadoCarga colecciones={['categorias']}>
          <ListaCategorias categorias={categorias} />
        </EstadoCarga>
      </section>

      <section className="mb-5">
        <h2 className="section-title">Productos destacados</h2>
        <EstadoCarga colecciones={['productos']}>
          <ListaProductos
            productos={productos.filter((p) => p.destacado)}
            onAgregar={agregar}
          />
        </EstadoCarga>
      </section>

    

      <section className="hero hero-adopcion text-center">
        <h2>Adopta, no compres</h2>
        <p>
          PawPets apoya la tenencia responsable. Conoce a las mascotas que buscan un hogar
          en nuestro blog.
        </p>
        <Link to="/blogs" className="btn btn-dark">
          Conoce más
        </Link>
      </section>
    </>
  );
}
