import { test, expect } from '../fixtures/Paginas';
import { leerJson } from '../utils/datos';

test.describe('Ejercicio completo clase 11', () => {

  // Ordenar y cerrar sesión
  test('ordenar de menor a mayor y verificar $7.99', async ({ inventarioConSesion }) => {
    await inventarioConSesion.ordenarPor('lohi');
    await expect(inventarioConSesion.precios.first()).toHaveText('$7.99');

    await inventarioConSesion.menu.cerrarSesion();

    //await expect(inventarioConSesion.page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  // Crear data/checkout.json con los tres casos incompletos de la sesión 5 y un test guiado por datos que use la fixture.
  const casos = leerJson('checkout.json');

  for (const caso of casos) { 
    test(`checkout ${caso.caso} muestra un error`, async ({ checkoutPage }) => {

      await checkoutPage.abrir();

      await checkoutPage.completarDatos(
        caso.nombre,
        caso.apellido,
        caso.postal
      );

      await expect(checkoutPage.mensajeError).toHaveText(caso.error);
    });
  }

});