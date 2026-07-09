# Lista de Requisitos Funcionais - Locadora de Veiculos

## RF01 - Autenticar usuario
O sistema deve permitir que o usuario realize login informando email e senha cadastrados.

## RF02 - Informar falha de autenticacao
O sistema deve informar o motivo da falha quando o email nao existir, a senha estiver incorreta ou os campos obrigatorios nao forem preenchidos.

## RF03 - Exibir usuario logado
O sistema deve exibir o nome do usuario autenticado na interface principal.

## RF04 - Realizar logout
O sistema deve permitir que o usuario encerre a sessao e seja redirecionado para a tela de login.

## RF05 - Cadastrar veiculo
O sistema deve permitir o cadastro de veiculos com modelo, marca, cor, tipo, capacidade, valor de locacao, quantidade disponivel e estoque minimo.

## RF06 - Listar veiculos
O sistema deve listar automaticamente os veiculos cadastrados ao acessar a tela de cadastro de veiculos.

## RF07 - Buscar veiculos
O sistema deve permitir a busca de veiculos por modelo, marca ou cor.

## RF08 - Editar veiculo
O sistema deve permitir a alteracao dos dados de um veiculo cadastrado.

## RF09 - Excluir veiculo
O sistema deve permitir a exclusao de um veiculo cadastrado.

## RF10 - Validar dados de veiculo
O sistema deve validar campos obrigatorios e valores numericos antes de cadastrar ou editar um veiculo, exibindo alertas quando houver erro.

## RF11 - Listar disponibilidade em ordem alfabetica
O sistema deve listar veiculos por modelo em ordem alfabetica usando algoritmo de ordenacao implementado no sistema.

## RF12 - Registrar movimentacao de estoque
O sistema deve permitir registrar movimentacoes de entrada e saida para um veiculo selecionado.

## RF13 - Informar data da movimentacao
O sistema deve exigir a data da movimentacao no registro de entrada ou saida.

## RF14 - Registrar responsavel pela movimentacao
O sistema deve registrar o usuario autenticado como responsavel por cada movimentacao.

## RF15 - Alertar estoque abaixo do minimo
O sistema deve emitir alerta automatico quando uma saida deixar a quantidade disponivel abaixo do estoque minimo configurado.
