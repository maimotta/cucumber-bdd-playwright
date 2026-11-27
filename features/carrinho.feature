# language: pt
@carrinho
Funcionalidade: Carrinho de compras
  Como cliente
  Quero montar meu carrinho com segurança
  Para pagar exatamente pelo que escolhi

  Regra: O total de cada item é o preço unitário multiplicado pela quantidade

    @smoke
    Esquema do Cenário: Total do item de acordo com a quantidade
      Dado que estou nos detalhes do produto "<produto>"
      Quando adiciono <quantidade> unidades ao carrinho
      E abro o carrinho
      Então o produto "<produto>" aparece com quantidade <quantidade>
      E o total do item é o preço unitário vezes a quantidade

      Exemplos:
        | produto       | quantidade |
        | Blue Top      | 1          |
        | Men Tshirt    | 3          |
        | Sleeveless Dress | 5       |

  Regra: O cliente pode corrigir o carrinho antes de comprar

    Cenário: Remover um produto do carrinho
      Dado que adicionei os produtos ao carrinho:
        | produto    |
        | Blue Top   |
        | Men Tshirt |
      Quando removo o produto "Blue Top" do carrinho
      Então o carrinho contém apenas:
        | produto    |
        | Men Tshirt |

  Regra: Só cliente logado chega ao checkout

    Cenário: Checkout sem login pede para entrar ou se cadastrar
      Dado que adicionei os produtos ao carrinho:
        | produto  |
        | Blue Top |
      Quando sigo para o checkout
      Então sou avisado que preciso entrar ou me cadastrar para continuar

    Cenário: Checkout logado mostra endereço e total do pedido
      Dado que tenho uma conta cadastrada
      E estou logado
      E adicionei os produtos ao carrinho:
        | produto    |
        | Blue Top   |
        | Men Tshirt |
      Quando sigo para o checkout
      Então o endereço de entrega é o do meu cadastro
      E o valor total do pedido é a soma dos itens
