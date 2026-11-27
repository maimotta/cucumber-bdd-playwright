import { expect } from '@playwright/test';

export class LoginPage {
  /** @param {import('playwright').Page} page */
  constructor(page) {
    this.page = page;
    this.campoEmail = page.locator('[data-qa="login-email"]');
    this.campoSenha = page.locator('[data-qa="login-password"]');
    this.botaoEntrar = page.locator('[data-qa="login-button"]');
    this.usuarioLogado = page.locator('li', { hasText: 'Logged in as' });
    this.linkSair = page.getByRole('link', { name: 'Logout' });
  }

  async acessar() {
    await this.page.goto('/login');
  }

  async entrar(email, senha) {
    await this.campoEmail.fill(email);
    await this.campoSenha.fill(senha);
    await this.botaoEntrar.click();
  }

  async validarLogadoComo(nome) {
    await expect(this.usuarioLogado).toContainText(`Logged in as ${nome}`);
  }

  async validarMensagem(texto) {
    await expect(this.page.getByText(texto)).toBeVisible();
  }

  async sair() {
    await this.linkSair.click();
  }
}
