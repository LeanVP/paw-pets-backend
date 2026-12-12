const URL_BASE = (import.meta.env?.VITE_API_URL ?? 'http://localhost:8080/api/v1').replace(
  /\/$/,
  '',
);

export const CLAVE_SESION = 'pawpets:sesion';
export const EVENTO_SESION_EXPIRADA = 'pawpets:sesion-expirada';

export class ErrorApi extends Error {
  constructor(mensaje, estado, campos = {}) {
    super(mensaje);
    this.estado = estado;
    this.campos = campos;
  }
}

export function leerSesion() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_SESION));
  } catch {
    return null;
  }
}

export function guardarSesion(sesion) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
}

export function vencimientoToken(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).exp * 1000;
  } catch {
    return 0;
  }
}

export const tokenVigente = (token) => Boolean(token) && vencimientoToken(token) > Date.now();

async function pedir(metodo, ruta, cuerpo) {
  const cabeceras = {};
  if (cuerpo !== undefined) cabeceras['Content-Type'] = 'application/json';
  const token = leerSesion()?.token;
  if (tokenVigente(token)) cabeceras.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(URL_BASE + ruta, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    });
  } catch {
    throw new ErrorApi(
      'No se pudo conectar con el servidor. Revisa que el backend esté encendido.',
      0,
    );
  }

  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    if (respuesta.status === 401 && cabeceras.Authorization) {
      window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA));
    }
    throw new ErrorApi(
      datos?.mensaje ?? `Error ${respuesta.status} del servidor.`,
      respuesta.status,
      datos?.campos ?? {},
    );
  }
  return datos;
}

const api = {
  get: (ruta) => pedir('GET', ruta),
  post: (ruta, cuerpo = {}) => pedir('POST', ruta, cuerpo),
  put: (ruta, cuerpo) => pedir('PUT', ruta, cuerpo),
  eliminar: (ruta) => pedir('DELETE', ruta),
};

export default api;
