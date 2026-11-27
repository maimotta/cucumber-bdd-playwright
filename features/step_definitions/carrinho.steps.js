import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('que estou nos detalhes do produto {string}', async function (produto) {
  await this.paginas.produtos.abrirDetalhes(produto);
  // Guardo o preço da vitrine para comparar depois com o carrinho
  this.produtoAtual = { nome: produto, preco: await this.paginas.produtos.lerPrecoDetalhes() };
});

When('adiciono {int} unidades ao carrinho', async function (quantidade) {
  await this.paginas.produtos.adicionarAoCarrinho(quantidade);
});

When('abro o carrinho', async function () {
  await this.paginas.carrinho.acessar();
});

// Aceita "Dado que adicionei..." e "E adicionei..." com a mesma implementação
Given(/^(?:que )?adicionei os produtos ao carrinho:$/, async function (tabela) {
  for (const { produto } of tabela.hashes()) {
    await this.paginas.produtos.abrirDetalhes(produto);
    await this.paginas.produtos.adicionarAoCarrinho(1);
  }
  await this.paginas.carrinho.acessar();
});

When('removo o produto {string} do carrinho', async function (produto) {
  await this.paginas.carrinho.remover(produto);
});

When('sigo para o checkout', async function () {
  await this.paginas.carrinho.irParaCheckout();
});

Then('o produto {string} aparece com quantidade {int}', async function (produto, quantidade) {
  const item = await this.paginas.carrinho.lerItem(produto);
  expect(item.quantidade).toBe(quantidade);
});

Then('o total do item é o preço unitário vezes a quantidade', async function () {
  const item = await this.paginas.carrinho.lerItem(this.produtoAtual.nome);
  // O preço no carrinho tem que ser o mesmo da vitrine
  expect(item.preco).toBe(this.produtoAtual.preco);
  expect(item.total).toBe(item.preco * item.quantidade);
});

Then('o carrinho contém apenas:', async function (tabela) {
  const esperados = tabela.hashes().map(({ produto }) => produto);
  await this.paginas.carrinho.validarProdutos(esperados);
});

Then('sou avisado que preciso entrar ou me cadastrar para continuar', async function () {
  const { modalCheckout } = this.paginas.carrinho;
  await expect(modalCheckout).toBeVisible();
  await expect(modalCheckout).toContainText('Register / Login account to proceed on checkout.');
  await expect(this.page).toHaveURL(/\/view_cart/);
});

Then('o endereço de entrega é o do meu cadastro', async function () {
  const { checkout } = this.paginas;
  await checkout.validarQueEstaNaPagina();
  const { title, firstname, lastname, address1, city, state, zipcode, country } = this.conta;
  for (const trecho of [`${title}. ${firstname} ${lastname}`, address1, `${city} ${state} ${zipcode}`, country]) {
    await expect(checkout.enderecoEntrega).toContainText(trecho);
  }
});

Then('o valor total do pedido é a soma dos itens', async function () {
  const { itens, total } = await this.paginas.checkout.lerTotais();
  expect(itens.length).toBeGreaterThan(0);
  expect(total).toBe(itens.reduce((soma, valor) => soma + valor, 0));
});
