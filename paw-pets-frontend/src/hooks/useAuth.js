import { useContext } from 'react';
import { AuthContext } from '../context/contextos';

export default function useAuth() {
  return useContext(AuthContext);
}
