import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Falla solo con problemas críticos. Los demás quedan anotados en el reporte para ir corrigiéndolos.
test('accesibilidad: sin problemas críticos (axe)', async ({ page }, testInfo) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

  const critical = results.violations.filter((v) => v.impact === 'critical');
  const others = results.violations.filter((v) => v.impact !== 'critical');

  for (const v of others) {
    testInfo.annotations.push({ type: `axe-${v.impact}`, description: `${v.id}: ${v.help} (${v.nodes.length})` });
  }

  expect(critical.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});
