import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('que estou na página de produtos', async function () {
  await this.paginas.produtos.acessar();
});

When('busco por {string}', async function (termo) {
  await this.paginas.produtos.buscar(termo);
});

When('abro os detalhes do produto {string}', async function (produto) {
  await this.paginas.produtos.abrirDetalhes(produto);
});

Then('vejo o título {string}', async function (titulo) {
  await expect(this.paginas.produtos.tituloLista).toHaveText(titulo, { ignoreCase: true });
});

Then('vejo pelo menos {int} produtos', async function (minimo) {
  const { nomesProdutos } = this.paginas.produtos;
  await expect(nomesProdutos.first()).toBeVisible();
  expect(await nomesProdutos.count()).toBeGreaterThanOrEqual(minimo);
});

Then('o produto {string} está entre os resultados', async function (produto) {
  await expect(this.paginas.produtos.nomesProdutos.filter({ hasText: new RegExp(`^${produto}$`) })).toHaveCount(1);
});

Then('nenhum produto é exibido', async function () {
  await expect(this.paginas.produtos.nomesProdutos).toHaveCount(0);
});

Then(
  'vejo o nome {string}, o preço {string} e a disponibilidade em estoque',
  async function (nome, preco) {
    const { detalhes } = this.paginas.produtos;
    await expect(detalhes.locator('h2')).toHaveText(nome);
    await expect(detalhes).toContainText(preco);
    await expect(detalhes).toContainText('Availability: In Stock');
  },
);
