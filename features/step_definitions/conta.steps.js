import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { criarConta } from '../support/conta.js';

// Usado em várias features: cria a conta pela API como pré-condição
Given('que tenho uma conta cadastrada', async function () {
  this.conta = await criarConta(this.api);
});

Given('que estou na página de login', async function () {
  await this.paginas.login.acessar();
});

Given('estou logado', async function () {
  await this.paginas.login.acessar();
  await this.paginas.login.entrar(this.conta.email, this.conta.password);
  await this.paginas.login.validarLogadoComo(this.conta.name);
});

When('entro com meu e-mail e senha', async function () {
  await this.paginas.login.entrar(this.conta.email, this.conta.password);
});

When('entro com o e-mail {string} e a senha {string}', async function (email, senha) {
  await this.paginas.login.entrar(email, senha);
});

When('saio da conta', async function () {
  await this.paginas.login.sair();
});

Then('vejo que estou logado com o meu nome', async function () {
  await this.paginas.login.validarLogadoComo(this.conta.name);
});

Then('vejo a mensagem de login {string}', async function (mensagem) {
  await this.paginas.login.validarMensagem(mensagem);
});

Then('volto para a página de login', async function () {
  await expect(this.page).toHaveURL(/\/login$/);
  await expect(this.paginas.login.botaoEntrar).toBeVisible();
  await expect(this.paginas.login.usuarioLogado).toHaveCount(0);
});
