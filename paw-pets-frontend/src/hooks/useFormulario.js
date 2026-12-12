import { useState } from 'react';
import { validar } from '../utils/validaciones';

export default function useFormulario(valoresIniciales, reglas, onEnviar) {
  const [valores, setValores] = useState(valoresIniciales);
  const [errores, setErrores] = useState({});

  function cambiar(evento) {
    const { name, value } = evento.target;
    setValores((actuales) => ({ ...actuales, [name]: value }));
    setErrores((actuales) => ({ ...actuales, [name]: '' }));
  }

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = validar(valores, reglas);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length === 0) onEnviar(valores);
  }

  return { valores, errores, cambiar, enviar };
}
