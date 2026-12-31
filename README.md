<a href="https://pepemacedo.github.io"><picture><source media="(max-width: 600px)" srcset="assets/capa-celular.webp"><img src="assets/capa.webp" width="100%" alt="Capa do projeto exercicio-pratico-cypress, com link para o meu portfólio"></picture></a>

# Exercício prático: testes de UI com Cypress (Hub de Leitura)

> Projeto de **estudo** do curso de Qualidade de Software da EBAC.

## Visão geral
Testes automatizados de interface (E2E) do **Hub de Leitura**, sistema fictício de treinamento para QA usado no curso. O site roda local e fica em outra pasta. Este repositório contém só os testes.

## Objetivos
- Recriar os testes de Pré-cadastro, Login e Catálogo de produtos vistos em aula.
- Praticar massa de dados com Faker.
- Usar asserções que provam o resultado, e não só executar ações.

## Ferramentas
- Cypress 16.5.1
- @faker-js/faker
- Node.js e npm
- Git Bash e VS Code

## Como rodar
**Pré-requisito:** o Hub de Leitura na pasta vizinha `../hub-de-leitura-integrado`, com as dependências instaladas.

1. Clone o repositório e instale as dependências:
```bash
git clone https://github.com/pepemacedo/exercicio-pratico-cypress.git
cd exercicio-pratico-cypress
npm install
```
2. Em um terminal, suba o site:
```bash
npm run site
```
3. Em outro terminal, abra o Cypress:
```bash
npm run abrir   # modo interativo
npm test        # modo headless
```

## Cenários cobertos
| ID | Arquivo | Cenário | Tipo |
|----|---------|---------|------|
| TC-001 | `cadastro.cy.js` | Pré-cadastro com sucesso usando dados do Faker | Positivo |
| TC-006 | `cadastro.cy.js` | Cadastro com email em formato inválido | Negativo |
| TC-007 | `cadastro.cy.js` | Cadastro com senhas diferentes | Negativo |
| TC-008 | `cadastro.cy.js` | Cadastro com senha menor que 6 caracteres | Negativo |
| TC-009 | `cadastro.cy.js` | Cadastro sem aceitar os termos de uso | Negativo |
| TC-010 | `cadastro.cy.js` | Cadastro com email já existente | Negativo |
| TC-002 | `login.cy.js` | Login com sucesso com o usuário padrão da base | Positivo |
| TC-011 | `login.cy.js` | Login com senha inválida | Negativo |
| TC-012 | `login.cy.js` | Login com email não cadastrado | Negativo |
| TC-013 | `login.cy.js` | Login com email em formato inválido | Negativo |
| TC-014 | `login.cy.js` | Login sem preencher a senha | Negativo |
| TC-003 | `produtos.cy.js` | Abrir os detalhes de um livro pelo catálogo e conferir o título | Positivo |
| TC-004 | `produtos.cy.js` | Adicionar um livro à cesta e conferir o item na cesta | Positivo |
| TC-005 | `produtos.cy.js` | Fluxo de reserva: login, cesta e confirmação | Positivo |
| TC-015 | `bug-001.cy.js` | Reserva recusada pela API não deve ser confirmada na tela (falha por causa do BUG-001) | Negativo |

## Autor
Pedro Macedo — [github.com/pepemacedo](https://github.com/pepemacedo)

## Notas
- Os testes de login e de produtos usam o **usuário padrão da base** do Hub (`usuario@teste.com`, documentado no README do Hub). Assim eles não dependem de um usuário criado pelo Faker em uma execução anterior, que deixaria de existir se a base fosse reiniciada.
- Todos os dados de login são fictícios.

## Bugs encontrados
**BUG-001: a tela confirma uma reserva que a API recusou**
- **Passos:** logar, adicionar "Cem Anos de Solidão" à cesta e finalizar a reserva. Repetir o fluxo com o mesmo usuário.
- **Resultado obtido:** na segunda vez a API recusa a reserva (`POST /api/reservations` retorna `400`), mas a tela mostra "Reservas Confirmadas".
- **Resultado esperado:** a tela deveria mostrar um erro, já que a reserva não foi feita.
- **Impacto:** o usuário sai achando que reservou o livro, mas a reserva não existe. O problema não é o servidor aceitar duas vezes (ele recusa corretamente), e sim a interface confirmar algo que a API rejeitou.
- O TC-005 confere a tela de confirmação, por isso ele passa mesmo quando a reserva é recusada.
- O TC-015 (`bug-001.cy.js`) simula a recusa da API com `cy.intercept` e **falha enquanto o bug existir**.

**BUG-002: mensagens de erro de senha e de termos não aparecem na tela**
- No login (senha vazia) e no cadastro (senha curta ou termos não aceitos), o campo fica vermelho, mas o texto do erro ("Por favor, insira a senha.", "Por favor, crie uma senha com pelo menos 6 caracteres.", "Você deve aceitar os termos de uso.") continua escondido.
- Causa provável: no HTML, a `div.invalid-feedback` não fica logo depois do campo (a senha está dentro de um `input-group` e o `label` dos termos não é fechado), então o CSS do Bootstrap não a exibe.
- Os testes TC-008, TC-009 e TC-014 validam o que o usuário realmente vê (campo marcado como inválido).

**BUG-003: cadastro com email repetido mostra mensagem genérica**
- A API responde "Email já está sendo usado por outro usuário.", mas a tela mostra "Erro ao criar conta. Tente novamente.", sem dizer ao usuário qual é o problema.
