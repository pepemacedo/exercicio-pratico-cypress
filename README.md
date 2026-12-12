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
npx cypress open
```

## Cenários cobertos
| ID | Arquivo | Cenário |
|----|---------|---------|
| TC-001 | `cadastro.cy.js` | Pré-cadastro com sucesso usando dados do Faker |
| TC-002 | `login.cy.js` | Login com sucesso com usuário fixo |
| TC-003 | `produtos.cy.js` | Abrir os detalhes de um livro pelo catálogo |
| TC-004 | `produtos.cy.js` | Adicionar um livro à cesta |
| TC-005 | `produtos.cy.js` | Fluxo de reserva: login, cesta e confirmação |

## Autor
Pedro Macedo — [github.com/pepemacedo](https://github.com/pepemacedo)

## Notas
- Todos os dados de login são fictícios.
- O TC-005 confere a tela de confirmação. Em reexecuções, o servidor recusa a reserva repetida (`POST 400 /api/reservations`), mas a tela confirma mesmo assim. Comportamento em análise para um bug report futuro.
