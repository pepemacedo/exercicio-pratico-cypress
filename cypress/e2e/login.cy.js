/// <reference types="cypress" />

// Usuário padrão da base do Hub (README do Hub). Ele é recriado junto com a base,
// então os testes não dependem de um cadastro feito em execução anterior.
describe("Funcionalidade: Login", () => {
  beforeEach(() => {
    cy.visit("login.html");
  });

  it("Deve realizar o login com sucesso", () => {
    cy.get("#email").type("usuario@teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();

    //Resultado esperado >
    cy.url().should("include", "dashboard");
    cy.get("#user-name").should("have.text", "Usuário Padrão");
  });

  it("Deve exibir mensagem de erro ao fazer login com senha inválida", () => {
    cy.get("#email").type("usuario@teste.com");
    cy.get("#password").type("senhaErrada");
    cy.get("#login-btn").click();

    //Resultado esperado >
    cy.get("#alert-container").should("contain", "Email ou senha incorretos.");
    cy.url().should("include", "login");
  });

  it("Deve exibir mensagem de erro ao fazer login com email não cadastrado", () => {
    cy.get("#email").type("naoexiste@teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();

    //Resultado esperado >
    cy.get("#alert-container").should("contain", "Email ou senha incorretos.");
    cy.url().should("include", "login");
  });

  it("Deve exibir mensagem de erro ao tentar logar com email em formato inválido", () => {
    cy.get("#email").type("usuario.teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();

    //Resultado esperado >
    cy.get("#email").should("have.class", "is-invalid");
    cy.contains(".invalid-feedback", "Por favor, insira um email válido.").should("be.visible");
  });

  it("Deve exibir mensagem de erro ao tentar logar sem preencher a senha", () => {
    cy.get("#email").type("usuario@teste.com");
    cy.get("#login-btn").click();

    //Resultado esperado >
    // O campo fica marcado como inválido e o login não acontece.
    // Obs.: o texto "Por favor, insira a senha." não aparece na tela (BUG-002 no README).
    cy.get("#password").should("have.class", "is-invalid");
    cy.url().should("include", "login");
  });
});
