# language: pt
@produtos
Funcionalidade: Busca de produtos
  Como cliente
  Quero buscar produtos pelo nome
  Para encontrar rapidamente o que quero comprar

  Contexto:
    Dado que estou na página de produtos

  # A busca considera o nome E a categoria do produto: buscar "Top" também
  # traz "Little Girls Mr. Panda Shirt", da categoria "Tops & Shirts".
  # Por isso o cenário valida produtos esperados, e não "todo nome contém o termo".
  @smoke
  Esquema do Cenário: Busca encontra os produtos relacionados ao termo
    Quando busco por "<termo>"
    Então vejo o título "Searched Products"
    E vejo pelo menos <minimo> produtos
    E o produto "<produto_esperado>" está entre os resultados

    Exemplos:
      | termo | minimo | produto_esperado    |
      | Top   | 10     | Blue Top            |
      | Jeans | 3      | Soft Stretch Jeans  |
      | Saree | 3      | Rust Red Linen Saree |

  Cenário: Busca sem resultados
    Quando busco por "produto-que-nao-existe"
    Então vejo o título "Searched Products"
    E nenhum produto é exibido

  Cenário: Detalhes do produto exibem as informações principais
    Quando abro os detalhes do produto "Blue Top"
    Então vejo o nome "Blue Top", o preço "Rs. 500" e a disponibilidade em estoque
