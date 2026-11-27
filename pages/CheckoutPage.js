import { expect } from '@playwright/test';
import { valorEmRupias } from './ProdutosPage.js';

export class CheckoutPage {
  /** @param {import('playwright').Page} page */
  constructor(page) {
    this.page = page;
    this.enderecoEntrega = page.locator('#address_delivery');
    this.totaisItens = page.locator('#cart_info tr[id^="product-"] .cart_total_price');
    this.totalPedido = page.locator('#cart_info tr', { hasText: 'Total Amount' }).locator('.cart_total_price');
  }

  async validarQueEstaNaPagina() {
    await expect(this.page).toHaveURL(/\/checkout/);
    await expect(this.enderecoEntrega).toBeVisible();
  }

  async lerTotais() {
    await expect(this.totalPedido).toBeVisible();
    const itens = (await this.totaisItens.allTextContents()).map(valorEmRupias);
    return { itens, total: valorEmRupias(await this.totalPedido.textContent()) };
  }
}
