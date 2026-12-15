import { test, expect } from '@playwright/test';

test.describe('Portafolio: pruebas de humo', () => {
  test('carga la portada con nombre y cargo', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Samuel Velasco/);
    await expect(page.getByRole('heading', { level: 1, name: 'Samuel Velasco' })).toBeVisible();
    await expect(page.getByText('QA Senior Engineer', { exact: false }).first()).toBeVisible();
  });

  test('cambia de idioma y actualiza <html lang>', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /Toggle language/i });
    const before = await page.locator('html').getAttribute('lang');
    await toggle.click();
    const after = await page.locator('html').getAttribute('lang');
    expect(after).not.toBe(before);
    const aboutTitle = after === 'es' ? 'Sobre Mí' : 'About Me';
    await expect(page.getByRole('heading', { name: aboutTitle })).toBeVisible();
  });

  test('muestra las secciones de IA y de automatización móvil', async ({ page }) => {
    await page.goto('/');
    const lang = await page.locator('html').getAttribute('lang');
    const aiTitle = lang === 'es' ? 'IA en mi trabajo' : 'AI in my work';
    await expect(page.getByRole('heading', { level: 2, name: aiTitle })).toBeVisible();
    await expect(page.getByText('Maestro', { exact: false }).first()).toBeAttached();
  });

  test('los enlaces de contacto apuntan al lugar correcto', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Visit LinkedIn profile' })).toHaveAttribute('href', /linkedin\.com\/in\/svelascoinc/);
    await expect(page.getByRole('link', { name: 'Visit GitHub profile' })).toHaveAttribute('href', /github\.com\/svelascoinc/);
    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  });

  test('tiene las etiquetas para compartir y buscadores', async ({ page, request }) => {
    await page.goto('/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://svelasco.vercel.app/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-image\.png$/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://svelasco.vercel.app/');
    for (const path of ['/robots.txt', '/sitemap.xml', '/og-image.png']) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });
});
