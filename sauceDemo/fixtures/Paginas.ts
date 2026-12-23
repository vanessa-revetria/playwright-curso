import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventarioPage } from '../pages/InventoryPage';
import { CarritoPage } from '../pages/CarritoPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { productos } from '../data/productos';
import { FrutasPage } from '../pages/FrutasPage';

type Paginas = {
  loginPage: LoginPage;
  inventarioPage: InventarioPage;
  carritoPage: CarritoPage;
  checkoutPage: CheckoutPage;
  inventarioConSesion: InventarioPage;
  carritoConProducto: CarritoPage;
  frutasPage: FrutasPage;
};

export const test = base.extend<Paginas>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventarioPage: async ({ page }, use) => { await use(new InventarioPage(page)); },
  carritoPage: async ({ page }, use) => { await use(new CarritoPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },

inventarioConSesion: async ({ inventarioPage }, use) => {
    await inventarioPage.abrir();
    await use(inventarioPage);
    // Reiniciar estado solamente si el menú está disponible
    if (await inventarioPage.menu.botonAbrir.isVisible()) {
        await inventarioPage.menu.reiniciarEstado();
    }
},

  carritoConProducto: async ({ inventarioConSesion, carritoPage }, use) => {
    await inventarioConSesion.agregarProducto(productos.mochila.nombre);
    await carritoPage.abrir();
    await use(carritoPage);
  },
  // en base.extend
  frutasPage: async ({ page }, use) => {
    await use(new FrutasPage(page));
  },

});

export { expect } from '@playwright/test';
