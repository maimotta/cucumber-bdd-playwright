import { expect } from '@playwright/test';
import produtos from '../data/produtos.json' with { type: 'json' };

/** Converte "Rs. 1500" em 1500 */
export const valorEmRupias = (texto) => Number(texto.replace(/[^\d]/g, ''));

export class ProdutosPage {
  /** @param {import('playwright').Page} page */
  constructor(page) {
    this.page = page;
    this.campoBusca = page.locator('#search_product');
    this.botaoBuscar = page.locator('#submit_search');
    this.tituloLista = page.locator('.features_items h2.title');
    this.nomesProdutos = page.locator('.features_items .productinfo p');
    // Página de detalhes
    this.detalhes = page.locator('.product-information');
    this.campoQuantidade = page.locator('#quantity');
    this.botaoAdicionar = page.locator('button.cart');
    this.modalAdicionado = page.locator('#cartModal');
  }

  async acessar() {
    await this.page.goto('/products');
  }

  async buscar(termo) {
    await this.campoBusca.fill(termo);
    await this.botaoBuscar.click();
  }

  async abrirDetalhes(nomeProduto) {
    const id = produtos[nomeProduto];
    if (!id) throw new Error(`Produto "${nomeProduto}" não está em data/produtos.json`);
    await this.page.goto(`/product_details/${id}`);
    await expect(this.detalhes.locator('h2')).toHaveText(nomeProduto);
  }

  async lerPrecoDetalhes() {
    return valorEmRupias(await this.detalhes.locator('span > span').first().textContent());
  }

  async adicionarAoCarrinho(quantidade = 1) {
    await this.campoQuantidade.fill(String(quantidade));
    await this.botaoAdicionar.click();
    await expect(this.modalAdicionado).toBeVisible();
    await this.modalAdicionado.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(this.modalAdicionado).toBeHidden();
  }
}
