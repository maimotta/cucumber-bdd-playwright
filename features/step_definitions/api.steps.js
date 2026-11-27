import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

/** Guarda status HTTP e corpo da última chamada para os steps "Então" */
async function guardarResposta(world, resposta) {
  world.resposta = { status: resposta.status(), corpo: await resposta.json() };
}

When('consulto a lista de produtos', async function () {
  await guardarResposta(this, await this.api.get('/api/productsList'));
});

When('busco na API pelo termo {string}', async function (termo) {
  await guardarResposta(this, await this.api.post('/api/searchProduct', { form: { search_product: termo } }));
});

When('busco na API sem informar o termo', async function () {
  await guardarResposta(this, await this.api.post('/api/searchProduct'));
});

When('envio um POST para a lista de produtos', async function () {
  await guardarResposta(this, await this.api.post('/api/productsList'));
});

When('valido o login com meu e-mail e senha pela API', async function () {
  const { email, password } = this.conta;
  await guardarResposta(this, await this.api.post('/api/verifyLogin', { form: { email, password } }));
});

When('valido o login com o e-mail {string} e a senha {string} pela API', async function (email, password) {
  await guardarResposta(this, await this.api.post('/api/verifyLogin', { form: { email, password } }));
});

Then('o código de resposta no corpo é {int}', function (codigo) {
  // A API responde HTTP 200 em todos os casos; o resultado real vem no corpo
  expect(this.resposta.status).toBe(200);
  expect(this.resposta.corpo.responseCode).toBe(codigo);
});

Then('a mensagem é {string}', function (mensagem) {
  expect(this.resposta.corpo.message).toBe(mensagem);
});

Then('cada produto tem id, nome, preço, marca e categoria', function () {
  const { products } = this.resposta.corpo;
  expect(products.length).toBeGreaterThan(0);
  for (const produto of products) {
    expect(produto).toEqual({
      id: expect.any(Number),
      name: expect.any(String),
      price: expect.stringMatching(/^Rs\. \d+$/),
      brand: expect.any(String),
      category: {
        usertype: { usertype: expect.any(String) },
        category: expect.any(String),
      },
    });
  }
});

Then('todos os produtos retornados contêm {string} no nome ou na categoria', function (termo) {
  const { products } = this.resposta.corpo;
  expect(products.length).toBeGreaterThan(0);
  const termoMinusculo = termo.toLowerCase();
  for (const { name, category } of products) {
    const texto = `${name} ${category.category}`.toLowerCase();
    expect(texto, `"${name}" não tem "${termo}" no nome nem na categoria`).toContain(termoMinusculo);
  }
});
