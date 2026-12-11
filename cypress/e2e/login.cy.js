/// <reference types="cypress" />

describe("Funcionalidade: Teste de login realizado a partir da conta criada", () => {
  beforeEach(() => {
    cy.visit("login.html");
  });

  it("Deve realizar o login com sucesso", () => {
    cy.get("#email").type("Okey_Walker22@gmail.com");
    cy.get("#password").type("55lulMPW1tG_5pj");
    cy.get("#login-btn").click();

    //Resultado esperado >
    cy.url().should("include", "dashboard");
    cy.get("#user-name").should("have.text", 'Franco Parker MD');
  });
});
