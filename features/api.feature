# language: pt
@api
Funcionalidade: API da loja
  Como sistema que consome a API da loja
  Quero respostas corretas e consistentes
  Para exibir produtos e autenticar clientes

  Observação: esta API sempre responde HTTP 200 e informa o resultado real
  no campo "responseCode" do corpo. Por isso os cenários validam o corpo,
  e não só o status HTTP.

  @smoke
  Cenário: Listar todos os produtos
    Quando consulto a lista de produtos
    Então o código de resposta no corpo é 200
    E cada produto tem id, nome, preço, marca e categoria

  Esquema do Cenário: Buscar produtos por termo
    Quando busco na API pelo termo "<termo>"
    Então o código de resposta no corpo é 200
    E todos os produtos retornados contêm "<termo>" no nome ou na categoria

    Exemplos:
      | termo  |
      | top    |
      | jean   |

  Cenário: Busca sem informar o termo é recusada
    Quando busco na API sem informar o termo
    Então o código de resposta no corpo é 400
    E a mensagem é "Bad request, search_product parameter is missing in POST request."

  Cenário: Método não suportado na lista de produtos
    Quando envio um POST para a lista de produtos
    Então o código de resposta no corpo é 405
    E a mensagem é "This request method is not supported."

  Cenário: Validar login de cliente cadastrado
    Dado que tenho uma conta cadastrada
    Quando valido o login com meu e-mail e senha pela API
    Então o código de resposta no corpo é 200
    E a mensagem é "User exists!"

  Cenário: Validar login de cliente inexistente
    Quando valido o login com o e-mail "nao.existe@teste.com.br" e a senha "qualquer123" pela API
    Então o código de resposta no corpo é 404
    E a mensagem é "User not found!"
