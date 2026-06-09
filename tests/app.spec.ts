import test, { expect } from "@playwright/test";

test('debe mostrar el formulario de login con todos sus campos', async ({ page }) => {
  await page.goto('/'); // Es http://localhost:5173/ por la config de playwright.config.ts

  await expect(page.getByLabel('Usuario')).toBeVisible();
  await expect(page.getByLabel('Contraseña')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();

  // No debe mostrar error al inicio
  await expect(page.getByText('Error al iniciar sesión')).not.toBeVisible();

  // No debe mostrar la lista de empleados sin login
  await expect(page.getByRole('list')).not.toBeVisible();
});


test('debe mostrar error cuando la contraseña es incorrecta', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Usuario').fill('testuser');
  await page.getByLabel('Contraseña').fill('wrong-password');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Error al iniciar sesión')).toBeVisible();
  // La lista de empleados sigue sin mostrarse
  await expect(page.getByRole('list')).not.toBeVisible();
});


test('permite login exitoso después de un intento fallido', async ({ page }) => {
  await page.goto('/');

  // Intento fallido
  await page.getByLabel('Usuario').fill('testuser');
  await page.getByLabel('Contraseña').fill('wrong');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Error al iniciar sesión')).toBeVisible();

  // Corregir y reintentar
  await page.getByLabel('Contraseña').fill('123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // La lista de empleados debe aparecer
  await expect(page.getByRole('list')).toBeVisible();
});


test('no debe mostrar empleados sin hacer login', async ({ page }) => {
  await page.goto('/');

  // Esperar a que la app se cargue completamente (el formulario está visible)
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();

  // Aunque la API ya respondió, la lista no debe mostrarse
  await expect(page.getByRole('list')).not.toBeVisible();
});


// === El HAPPY PATH completo — el test más importante ===
test('debe mostrar la lista de empleados reales después del login', async ({ page }) => {
  await page.goto('/');

  // Login con contraseña correcta
  await page.getByLabel('Usuario').fill('admin');
  await page.getByLabel('Contraseña').fill('123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Esperar a que la lista aparezca
  await expect(page.getByRole('list')).toBeVisible();

  // Verificar que hay empleados reales de jsonplaceholder
  // La API siempre devuelve 10 usuarios
  const items = page.getByRole('listitem');
  await expect(items).toHaveCount(10);

  // Verificar algunos nombres conocidos de jsonplaceholder
  await expect(page.getByText('Leanne Graham')).toBeVisible();
  await expect(page.getByText('Ervin Howell')).toBeVisible();
});

/*
Usamos nombres reales de la API (Leanne Graham, Ervin Howell) porque jsonplaceholder 
siempre devuelve los mismos datos. Esto es posible porque es una API determinística.

En un entorno real con datos cambiantes, verificaríamos solo la estructura (que haya items) 
sin depender de valores exactos.
*/



