import api from '../services/api';
import { blogs } from './seed';

const RUTAS = {
  categorias: '/categorias',
  productos: '/productos',
  usuarios: '/usuarios',
  boletas: '/boletas',
};
const PRIVADAS = ['usuarios', 'boletas'];

const VACIO = [];
const INICIAL = { datos: VACIO, cargando: false, cargado: false, error: null };
const ESTATICAS = { blogs: { ...INICIAL, datos: blogs, cargado: true } };

const estados = {};
const suscriptores = new Set();

function avisar() {
  suscriptores.forEach((funcion) => funcion());
}

function ruta(coleccion) {
  if (!RUTAS[coleccion]) throw new Error(`Colección desconocida: ${coleccion}`);
  return RUTAS[coleccion];
}

function fijar(coleccion, cambios) {
  estados[coleccion] = { ...db.estado(coleccion), ...cambios };
  avisar();
}

const db = {
  estado(coleccion) {
    if (ESTATICAS[coleccion]) return ESTATICAS[coleccion];
    ruta(coleccion);
    return estados[coleccion] ?? INICIAL;
  },

  listar(coleccion) {
    return this.estado(coleccion).datos;
  },

  obtener(coleccion, id) {
    return this.listar(coleccion).find((item) => item.id === Number(id));
  },

  async cargar(coleccion, { forzar = false } = {}) {
    if (ESTATICAS[coleccion]) return;
    const actual = this.estado(coleccion);
    if (actual.cargando || (actual.cargado && !forzar)) return;
    fijar(coleccion, { cargando: true, error: null });
    try {
      const datos = await api.get(ruta(coleccion));
      fijar(coleccion, { datos, cargando: false, cargado: true });
    } catch (error) {
      fijar(coleccion, { cargando: false, error: error.message });
    }
  },

  recargar(coleccion) {
    return this.cargar(coleccion, { forzar: true });
  },

  async crear(coleccion, datos) {
    const nuevo = await api.post(ruta(coleccion), datos);
    if (this.estado(coleccion).cargado) {
      fijar(coleccion, { datos: [...this.listar(coleccion), nuevo] });
    }
    return nuevo;
  },

  async actualizar(coleccion, id, datos) {
    const actualizado = await api.put(`${ruta(coleccion)}/${id}`, datos);
    fijar(coleccion, {
      datos: this.listar(coleccion).map((item) =>
        item.id === actualizado.id ? actualizado : item,
      ),
    });
    return actualizado;
  },

  async eliminar(coleccion, id) {
    await api.eliminar(`${ruta(coleccion)}/${id}`);
    fijar(coleccion, {
      datos: this.listar(coleccion).filter((item) => item.id !== Number(id)),
    });
  },

  establecer(coleccion, datos) {
    fijar(coleccion, { datos, cargando: false, cargado: true, error: null });
  },

  suscribir(funcion) {
    suscriptores.add(funcion);
    return () => suscriptores.delete(funcion);
  },

  olvidarPrivadas() {
    PRIVADAS.forEach((coleccion) => delete estados[coleccion]);
    avisar();
  },

  reiniciar() {
    Object.keys(estados).forEach((coleccion) => delete estados[coleccion]);
    avisar();
  },
};

export default db;
