# Descritivo de Casos de Teste - Locadora de Veiculos

## Ambiente e ferramentas
- Sistema operacional: Windows 11
- Backend: Node.js 18+, Express, TypeScript, Prisma
- Banco de dados: PostgreSQL 14+
- Frontend: React, Vite
- Navegador: Google Chrome ou Microsoft Edge

## CT01 - Login com sucesso
Pre-condicao: usuario cadastrado no banco.  
Passos: acessar a tela de login, informar email e senha validos e clicar em Entrar.  
Resultado esperado: sistema redireciona para a tela principal e exibe o nome do usuario logado.

## CT02 - Login com email inexistente
Passos: informar email nao cadastrado e senha qualquer.  
Resultado esperado: sistema exibe mensagem informando que o email nao esta cadastrado.

## CT03 - Login com senha incorreta
Passos: informar email cadastrado e senha invalida.  
Resultado esperado: sistema exibe mensagem informando senha incorreta e permanece na tela de login.

## CT04 - Logout
Passos: na tela principal, clicar em Sair.  
Resultado esperado: sistema remove a sessao e retorna para a tela de login.

## CT05 - Cadastro de veiculo valido
Passos: preencher todos os campos de veiculo com dados validos e salvar.  
Resultado esperado: veiculo e cadastrado e aparece na listagem.

## CT06 - Cadastro de veiculo invalido
Passos: deixar campos obrigatorios vazios ou informar numeros invalidos.  
Resultado esperado: sistema exibe alerta com os erros de validacao.

## CT07 - Busca de veiculo
Passos: informar modelo, marca ou cor no campo de busca e confirmar.  
Resultado esperado: tabela mostra apenas os registros correspondentes ao termo.

## CT08 - Edicao de veiculo
Passos: clicar em Editar, alterar dados validos e salvar.  
Resultado esperado: sistema atualiza o registro e mostra mensagem de sucesso.

## CT09 - Exclusao de veiculo
Passos: clicar em Excluir e confirmar a operacao.  
Resultado esperado: veiculo e removido da listagem.

## CT10 - Listagem alfabetica de disponibilidade
Passos: acessar Disponibilidade de Veiculos.  
Resultado esperado: veiculos aparecem em ordem alfabetica por modelo.

## CT11 - Movimentacao de entrada
Passos: selecionar veiculo, escolher Entrada, informar data e registrar.  
Resultado esperado: quantidade disponivel aumenta em uma unidade e o historico registra responsavel e data.

## CT12 - Movimentacao de saida
Passos: selecionar veiculo com estoque disponivel, escolher Saida, informar data e registrar.  
Resultado esperado: quantidade disponivel diminui em uma unidade e o historico registra responsavel e data.

## CT13 - Saida sem estoque
Passos: tentar registrar saida para veiculo com quantidade disponivel igual a zero.  
Resultado esperado: sistema bloqueia a operacao e informa que nao ha veiculos disponiveis.

## CT14 - Alerta de estoque minimo
Passos: registrar saida que deixe a quantidade abaixo do estoque minimo.  
Resultado esperado: sistema salva a movimentacao e exibe alerta de estoque minimo.
