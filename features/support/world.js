import { setWorldConstructor, World, setDefaultTimeout } from '@cucumber/cucumber';

setDefaultTimeout(60 * 1000);

/**
 * O "World" é o estado compartilhado entre os steps de UM cenário.
 * Cada cenário recebe um World novo, então os cenários não interferem entre si.
 */
class LojaWorld extends World {
  constructor(options) {
    super(options);
    this.page = null;        // página do Playwright
    this.api = null;         // contexto de requisições HTTP
    this.paginas = {};       // Page Objects
    this.conta = null;       // conta criada para o cenário
    this.resposta = null;    // última resposta da API
    this.produtoAtual = null;
  }
}

setWorldConstructor(LojaWorld);
