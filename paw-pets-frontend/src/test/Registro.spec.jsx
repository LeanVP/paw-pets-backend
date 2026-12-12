import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react';
import { regiones } from '../data/seed';
import Registro from '../pages/Registro';
import { renderizar } from './ayudas';

describe('Página Registro', () => {
  afterEach(cleanup);

  const escribir = (etiqueta, valor) =>
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });

  const region = Object.keys(regiones)[0];
  const comuna = regiones[region][0];

  function llenarYEnviar() {
    escribir('Nombre', 'Ana');
    escribir('Apellidos', 'Pérez');
    escribir('Correo electrónico', 'ana@correo.cl');
    escribir('Contraseña', 'secreta');
    escribir('Repetir contraseña', 'secreta');
    escribir('Calle y número', 'Los Olmos 123');
    escribir('Región', region);
    escribir('Comuna', comuna);
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));
  }

  it('con datos válidos llama a registrar (mock de autenticación)', async () => {
    const registrar = jasmine.createSpy('registrar').and.resolveTo({ id: 99 });
    renderizar(<Registro />, { auth: { registrar } });
    llenarYEnviar();
    expect(registrar).toHaveBeenCalledWith({
      nombre: 'Ana',
      apellidos: 'Pérez',
      correo: 'ana@correo.cl',
      clave: 'secreta',
      calle: 'Los Olmos 123',
      region,
      comuna,
    });
    await waitFor(() => expect(registrar).toHaveBeenCalled());
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('con un correo ya existente muestra el error', async () => {
    const registrar = jasmine.createSpy('registrar').and.resolveTo(null);
    renderizar(<Registro />, { auth: { registrar } });
    llenarYEnviar();
    expect(registrar).toHaveBeenCalled();
    expect((await screen.findByRole('alert')).textContent).toContain('Ya existe una cuenta');
  });
});
