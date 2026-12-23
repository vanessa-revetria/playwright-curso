import { productos } from '../data/productos';
import { test, expect } from '../fixtures/Paginas';

test.describe('Carrito', () => {

  test('agregar y quitar un producto', async ({ inventarioConSesion }) => { 
    await inventarioConSesion.agregarProducto(productos.mochila.nombre);
    await expect(inventarioConSesion.encabezado.contadorCarrito).toHaveText('1');
    await inventarioConSesion.quitarProducto(productos.mochila.nombre);
    await expect(inventarioConSesion.encabezado.contadorCarrito).toBeHidden();
  });

  test('el carrito muestra los productos agregados', async ({ carritoConProducto }) => {
    await expect(carritoConProducto.items).toHaveCount(1);
    await expect(carritoConProducto.items.first()).toContainText(productos.mochila.nombre);
  });

  test('seguir comprando vuelve al catálogo', async ({ inventarioConSesion, carritoPage, page }) => {
    await inventarioConSesion.encabezado.irAlCarrito();
    await carritoPage.seguirComprando();
    await expect(page).toHaveURL(/inventory/);
  });
});
