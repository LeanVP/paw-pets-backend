import { useEffect, useSyncExternalStore } from 'react';
import db from '../data/db';

export default function useColeccion(coleccion) {
  useEffect(() => {
    db.cargar(coleccion);
  }, [coleccion]);
  return useSyncExternalStore(db.suscribir, () => db.listar(coleccion));
}
