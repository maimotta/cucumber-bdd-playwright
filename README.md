# Testes BDD com Cucumber e Playwright

[![Testes BDD](https://github.com/maimotta/cucumber-bdd-playwright/actions/workflows/bdd.yml/badge.svg)](https://github.com/maimotta/cucumber-bdd-playwright/actions/workflows/bdd.yml)

Projeto de automação no estilo **BDD (Behavior Driven Development)**. Os cenários são escritos em **Gherkin, em português**, numa linguagem que produto, negócio e desenvolvimento conseguem ler e validar. São executados com [Cucumber](https://cucumber.io/) e [Playwright](https://playwright.dev/) na loja de prática [Automation Exercise](https://automationexercise.com/).

📊 **[Ver o último relatório do Cucumber](https://maimotta.github.io/cucumber-bdd-playwright/)**, publicado automaticamente a cada execução.

## Exemplo de cenário

```gherkin
# language: pt
Funcionalidade: Carrinho de compras
  Como cliente
  Quero montar meu carrinho com segurança
  Para pagar exatamente pelo que escolhi

  Regra: O total de cada item é o preço unitário multiplicado pela quantidade

    Esquema do Cenário: Total do item de acordo com a quantidade
      Dado que estou nos detalhes do produto "<produto>"
      Quando adiciono <quantidade> unidades ao carrinho
      E abro o carrinho
      Então o produto "<produto>" aparece com quantidade <quantidade>
      E o total do item é o preço unitário vezes a quantidade

      Exemplos:
        | produto          | quantidade |
        | Blue Top         | 1          |
        | Men Tshirt       | 3          |
        | Sleeveless Dress | 5          |
```

## Funcionalidades cobertas: 22 cenários

| Feature | Cenários |
|---|---|
| [`login.feature`](features/login.feature) | login válido, dados inválidos (Esquema do Cenário), logout |
| [`produtos.feature`](features/produtos.feature) | busca por termo (3 exemplos), busca sem resultado, detalhes do produto |
| [`carrinho.feature`](features/carrinho.feature) | total por quantidade (3 exemplos), remover item, checkout sem login, **checkout logado com endereço e total do pedido** |
| [`api.feature`](features/api.feature) | listar produtos com validação de contrato, busca, erros 400 e 405, validação de login |

## Recursos de Gherkin e Cucumber usados

- **Gherkin em português** (`# language: pt`): Funcionalidade, Contexto, Regra, Cenário, Esquema do Cenário, Exemplos
- **Regra (`Rule`)** para agrupar cenários pela regra de negócio que eles protegem
- **Esquema do Cenário com Exemplos** para o mesmo comportamento com dados diferentes
- **Tabelas de dados** nos steps (`Dado que adicionei os produtos ao carrinho:`)
- **Tags** (`@smoke`, `@api`, `@carrinho`…) para rodar só uma parte da suíte
- **World** customizado: estado isolado por cenário
- **Hooks**: navegador só para cenários de interface, screenshot anexado ao relatório quando falha, limpeza dos dados de teste

## Boas práticas e decisões

- **Pré-condição pela API.** A conta do cliente é criada pela API antes do cenário, porque é mais rápido e estável do que passar pela tela de cadastro, e é **apagada no final**, sem deixar lixo no site.
- **Anúncios bloqueados na rede** (`context.route`). O site tem muitos anúncios, que deixavam os testes lentos e instáveis.
- **Validação do corpo da API, não só do status.** Essa API responde HTTP 200 até nos erros e informa o resultado real no campo `responseCode`. Um teste que olhasse só o status passaria sempre.
- **Cenários escritos a partir do comportamento real.** Ao escrever a busca, descobri que o site procura o termo no **nome e na categoria**: buscar "Top" traz "Little Girls Mr. Panda Shirt", da categoria "Tops & Shirts". Ajustei o cenário para documentar essa regra em vez de assumir uma regra que não existe.
- **Testes que falham quando devem.** Alterei valores esperados de propósito, e os cenários afetados falharam com mensagens claras.
- O fluxo de checkout **para antes do pagamento**. Nenhum dado de cartão é usado.

## Estrutura

```
features/
├── *.feature              # cenários em Gherkin
├── step_definitions/      # implementação de cada passo
└── support/
    ├── world.js           # estado de cada cenário
    ├── hooks.js           # navegador, bloqueio de anúncios, screenshot, limpeza
    └── conta.js           # criação e exclusão de conta pela API
pages/                     # Page Objects
data/                      # massa de dados
cucumber.js                # configuração e relatórios
```

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
npm install
npx playwright install chromium

npm test              # todos os cenários
npm run test:smoke    # só os marcados com @smoke
npm run test:api      # só a API
```

O relatório HTML fica em `reports/index.html`. Para ver o navegador durante a execução, defina a variável `HEADED=1`.

## Autora

**Maiara Motta**, Analista de Qualidade de Software · [LinkedIn](https://www.linkedin.com/in/maiara-costa-motta-477b34b5)
