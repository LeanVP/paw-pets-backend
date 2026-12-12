import { useCallback, useEffect, useState } from 'react';
import db from '../data/db';
import api, {
  borrarSesion,
  EVENTO_SESION_EXPIRADA,
  guardarSesion,
  leerSesion,
  tokenVigente,
  vencimientoToken,
} from '../services/api';
import { AuthContext } from './contextos';

const RENOVAR_CADA_MS = 15 * 60 * 1000;

function sesionInicial() {
  const guardada = leerSesion();
  if (guardada && tokenVigente(guardada.token)) return guardada;
  borrarSesion();
  return null;
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(sesionInicial);

  const abrirSesion = useCallback((nueva) => {
    guardarSesion(nueva);
    db.olvidarPrivadas();
    setSesion(nueva);
  }, []);

  const cerrarSesion = useCallback(() => {
    borrarSesion();
    db.olvidarPrivadas();
    setSesion(null);
  }, []);

  async function iniciarSesion(correo, clave) {
    try {
      const respuesta = await api.post('/auth/login', { correo: correo.trim(), clave });
      abrirSesion(respuesta);
      return respuesta.usuario;
    } catch (error) {
      if (error.estado === 401) return null;
      throw error;
    }
  }

  async function registrar(datos) {
    try {
      const respuesta = await api.post('/auth/registro', { ...datos, correo: datos.correo.trim() });
      abrirSesion(respuesta);
      return respuesta.usuario;
    } catch (error) {
      if (error.estado === 409) return null;
      throw error;
    }
  }

  const actualizarUsuario = useCallback((usuario) => {
    setSesion((actual) => {
      const nueva = { ...actual, usuario };
      guardarSesion(nueva);
      return nueva;
    });
  }, []);

  const hayToken = Boolean(sesion?.token);
  const token = sesion?.token;

  useEffect(() => {
    if (!hayToken) return undefined;
    const renovar = () =>
      api
        .post('/auth/refresh')
        .then((nueva) => {
          guardarSesion(nueva);
          setSesion(nueva);
        })
        .catch(() => {});
    renovar();
    const intervalo = setInterval(renovar, RENOVAR_CADA_MS);
    return () => clearInterval(intervalo);
  }, [hayToken]);

  useEffect(() => {
    if (!token) return undefined;
    const restante = vencimientoToken(token) - Date.now();
    const temporizador = setTimeout(cerrarSesion, Math.max(restante, 0));
    return () => clearTimeout(temporizador);
  }, [token, cerrarSesion]);

  useEffect(() => {
    window.addEventListener(EVENTO_SESION_EXPIRADA, cerrarSesion);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, cerrarSesion);
  }, [cerrarSesion]);

  return (
    <AuthContext.Provider
      value={{
        usuario: sesion?.usuario ?? null,
        iniciarSesion,
        registrar,
        cerrarSesion,
        actualizarUsuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
