export default function Icono({ nombre, relleno = false, className = '' }) {
  return (
    <span
      className={`material-symbols-outlined icono ${relleno ? 'icono-relleno' : ''} ${className}`}
      aria-hidden="true"
    >
      {nombre}
    </span>
  );
}
