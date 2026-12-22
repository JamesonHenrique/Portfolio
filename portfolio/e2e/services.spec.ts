import { expect, test } from '@playwright/test';

test('Services page renders PT/EN catalog, FAQ and opt-in validation without public demo link', async ({ page }) => {
  await page.goto('/servicos');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Automação, web e auditoria técnica');
  await expect(page.locator('.offer-card')).toHaveCount(6);
  await expect(page.locator('a[href*="demo-auditoria-web-resumo"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Ver demo de diagnóstico|Ver demo fictícia/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Ver catálogo de produtos' })).toHaveAttribute(
    'href',
    'https://nexum-produtos.netlify.app/oferta.html'
  );
  await expect(page.locator('.digital-product-card')).toContainText('PrecificaKit');
  await expect(page.locator('.digital-product-card')).not.toContainText(/DV01|NEXUM/i);

  // Form validates missing fields and explicit opt-in consent
  await page.getByRole('button', { name: 'Copiar resumo' }).click();
  await expect(page.getByRole('alert')).toContainText('Preencha seu nome');

  await page.getByLabel('Seu nome').fill('Cliente Teste');
  await page.getByLabel('Seu e-mail de retorno').fill('cliente@exemplo.com');
  await page.getByLabel('Contexto e objetivo').fill('Preciso de uma auditoria técnica do meu site.');
  await page.getByRole('button', { name: 'Copiar resumo' }).click();
  await expect(page.getByRole('alert')).toContainText('confirmação de contato');

  // Switch to English preserving the services route
  await page.locator('.services-topbar').getByRole('link', { name: 'Read in English' }).click();
  await expect(page).toHaveURL('/en/services');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Automation, web and technical audits');
  await expect(page.locator('.offer-card')).toHaveCount(6);

  // FAQ expands cleanly
  const firstFaq = page.locator('details.faq-item').first();
  await firstFaq.locator('summary').click();
  await expect(firstFaq).toHaveAttribute('open', '');
});
