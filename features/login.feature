# language: pt
@login
Funcionalidade: Login na loja
  Como cliente cadastrado
  Quero entrar na minha conta
  Para acompanhar minhas compras

  Contexto:
    Dado que estou na página de login

  @smoke
  Cenário: Login com dados válidos
    Dado que tenho uma conta cadastrada
    Quando entro com meu e-mail e senha
    Então vejo que estou logado com o meu nome

  Esquema do Cenário: Login recusado com dados inválidos
    Quando entro com o e-mail "<email>" e a senha "<senha>"
    Então vejo a mensagem de login "Your email or password is incorrect!"

    Exemplos:
      | email                      | senha        |
      | nao.existe@teste.com.br    | qualquer123  |
      | cliente@exemplo.com.br     | senhaerrada  |

  Cenário: Logout encerra a sessão
    Dado que tenho uma conta cadastrada
    E entro com meu e-mail e senha
    Quando saio da conta
    Então volto para a página de login
