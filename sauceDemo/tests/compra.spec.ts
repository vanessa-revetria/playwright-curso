import { productos } from '../data/productos';
import { test, expect } from '../fixtures/Paginas';
 
test('compra completa de dos productos', async ({ inventarioConSesion }) => {

  await inventarioConSesion.agregarProducto(productos.mochila.nombre);
  await inventarioConSesion.agregarProducto(productos.luz.nombre);
  await expect(inventarioConSesion.encabezado.contadorCarrito).toHaveText('2');
 
  await inventarioConSesion.encabezado.irAlCarrito();
  await expect(inventarioConSesion.page).toHaveURL(/.*cart.html/);
});
