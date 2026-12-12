import { useContext } from 'react';
import { CarritoContext } from '../context/contextos';

export default function useCarrito() {
  return useContext(CarritoContext);
}
