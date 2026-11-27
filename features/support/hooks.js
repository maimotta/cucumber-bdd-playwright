import { BeforeAll, AfterAll, Before, After, Status } from '@cucumber/cucumber';
import { chromium, request } from 'playwright';
import { LoginPage } from '../../pages/LoginPage.js';
import { ProdutosPage } from '../../pages/ProdutosPage.js';
import { CarrinhoPage } from '../../pages/CarrinhoPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { apagarConta } from './conta.js';

const BASE_URL = 'https://automationexercise.com';

// O site tem muitos anúncios, que deixam os testes lentos e instáveis. Bloqueio na rede.
const ANUNCIOS = /googlesyndication|doubleclick|googleadservices|google-analytics|googletagmanager|adservice|fundingchoicesmessages/;

let navegador;

BeforeAll(async function () {
  navegador = await chromium.launch({ headless: !process.env.HEADED });
});

AfterAll(async function () {
  await navegador?.close();
});

Before(async function () {
  this.api = await request.newContext({ baseURL: BASE_URL });
});

// Só os cenários de interface abrem navegador; os de @api usam apenas this.api
Before({ tags: 'not @api' }, async function () {
  this.contexto = await navegador.newContext({ baseURL: BASE_URL });
  await this.contexto.route(ANUNCIOS, (rota) => rota.abort());
  this.page = await this.contexto.newPage();
  this.paginas = {
    login: new LoginPage(this.page),
    produtos: new ProdutosPage(this.page),
    carrinho: new CarrinhoPage(this.page),
    checkout: new CheckoutPage(this.page),
  };
});

After(async function ({ result }) {
  // Evidência: screenshot anexado ao relatório quando o cenário falha
  if (result?.status === Status.FAILED && this.page) {
    const imagem = await this.page.screenshot({ fullPage: true });
    this.attach(imagem, 'image/png');
  }
  if (this.conta) {
    await apagarConta(this.api, this.conta);
  }
  await this.contexto?.close();
  await this.api?.dispose();
});
