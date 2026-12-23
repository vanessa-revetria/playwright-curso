import { ENDPOINTS } from '../api/endpoints';
import { expect, test } from '../fixtures/Paginas';

test('mostrar tres frutas simuladas', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    await route.fulfill({
      json: [
        { name: 'Mango', id: 1 },
        { name: 'Papaya', id: 2 },
        { name: 'Maracuyá', id: 3 }
      ]
    });
  });

  await frutasPage.abrir();

  await expect(frutasPage.fruta('Mango')).toBeVisible();
  await expect(frutasPage.fruta('Papaya')).toBeVisible();
  await expect(frutasPage.fruta('Maracuyá')).toBeVisible();
});

test('quitar Strawberry de la respuesta real', async ({ page, frutasPage }) => {

  await page.route(ENDPOINTS.frutas, async (route) => {
    const respuesta = await route.fetch();
    const json = await respuesta.json();

    const frutasFiltradas = json.filter(
      (fruta: { name: string }) => fruta.name !== 'Strawberry'
    );

    await route.fulfill({
      response: respuesta,
      json: frutasFiltradas
    });
  });

  const respuestaAPI = page.waitForResponse(ENDPOINTS.frutas);

  await frutasPage.abrir();

  await respuestaAPI;

  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});