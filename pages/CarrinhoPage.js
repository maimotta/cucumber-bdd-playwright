import { expect } from '@playwright/test';
import { valorEmRupias } from './ProdutosPage.js';

export class CarrinhoPage {
  /** @param {import('playwright').Page} page */
  constructor(page) {
    this.page = page;
    this.linhas = page.locator('#cart_info_table tbody tr');
    this.nomes = page.locator('#cart_info_table .cart_description h4 a');
    this.botaoCheckout = page.getByText('Proceed To Checkout');
    this.modalCheckout = page.locator('#checkoutModal');
  }

  async acessar() {
    await this.page.goto('/view_cart');
  }

  linha(nomeProduto) {
    return this.linhas.filter({ has: this.page.getByRole('link', { name: nomeProduto, exact: true }) });
  }

  /** Lê preço, quantidade e total de um item do carrinho */
  async lerItem(nomeProduto) {
    const linha = this.linha(nomeProduto);
    await expect(linha).toHaveCount(1);
    return {
      preco: valorEmRupias(await linha.locator('.cart_price p').textContent()),
      quantidade: Number(await linha.locator('.cart_quantity button').textContent()),
      total: valorEmRupias(await linha.locator('.cart_total_price').textContent()),
    };
  }

  async remover(nomeProduto) {
    await this.linha(nomeProduto).locator('.cart_quantity_delete').click();
    await expect(this.linha(nomeProduto)).toHaveCount(0);
  }

  async validarProdutos(nomesEsperados) {
    await expect(this.nomes).toHaveText(nomesEsperados);
  }

  async irParaCheckout() {
    await this.botaoCheckout.click();
  }
}
