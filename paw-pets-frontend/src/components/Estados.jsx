import useCarga from '../hooks/useCarga';
import Icono from './Icono';

export function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="estado-bloque" role="status">
      <span className="spinner-border spinner-border-sm text-primary" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}

export function AlertaError({ mensaje, campos, onReintentar }) {
  if (!mensaje) return null;
  const lista = Object.values(campos ?? {});
  return (
    <div className="alert alert-danger alerta-paw" role="alert">
      <Icono nombre="error" />
      <div className="flex-grow-1">
        <p className="mb-0">{mensaje}</p>
        {lista.length > 0 && (
          <ul className="mb-0 mt-1 ps-3">
            {lista.map((texto) => (
              <li key={texto}>{texto}</li>
            ))}
          </ul>
        )}
      </div>
      {onReintentar && (
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={onReintentar}>
          <Icono nombre="refresh" /> Reintentar
        </button>
      )}
    </div>
  );
}

export function AlertaExito({ children }) {
  return (
    <p className="alert alert-success alerta-paw" role="status">
      <Icono nombre="check_circle" />
      <span>{children}</span>
    </p>
  );
}

export function EstadoVacio({ icono = 'inventory_2', children, accion }) {
  return (
    <div className="estado-vacio">
      <Icono nombre={icono} className="estado-vacio-icono" />
      <p className="mb-0">{children}</p>
      {accion}
    </div>
  );
}

export function EstadoCarga({ colecciones, children }) {
  const { cargando, error, reintentar } = useCarga(...colecciones);
  if (error) return <AlertaError mensaje={error} onReintentar={reintentar} />;
  if (cargando) return <Cargando />;
  return children;
}

const TIPOS = {
  ok: 'check_circle',
  error: 'cancel',
  alerta: 'warning',
  info: 'info',
  neutro: 'label',
};

export function EtiquetaEstado({ tipo = 'neutro', icono, children }) {
  return (
    <span className={`etiqueta etiqueta-${tipo}`}>
      <Icono nombre={icono ?? TIPOS[tipo]} />
      {children}
    </span>
  );
}

export function EstadoBoleta({ estado }) {
  return <EtiquetaEstado tipo={estado === 'Pagada' ? 'ok' : 'error'}>{estado}</EtiquetaEstado>;
}
