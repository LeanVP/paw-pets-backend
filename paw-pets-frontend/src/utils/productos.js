export const UMBRAL_CRITICO = 5;

export function precioFinal(producto) {
  return producto.precioOferta > 0 ? producto.precioOferta : producto.precio;
}

export const enOferta = (producto) => producto.precioOferta > 0;

export const esCritico = (producto) => producto.stock <= UMBRAL_CRITICO;

export function filtrarProductos(productos, { texto = '', categoriaId = '' } = {}) {
  const buscado = texto.trim().toLowerCase();
  return productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(buscado) &&
      (!categoriaId || p.categoriaId === Number(categoriaId)),
  );
}
