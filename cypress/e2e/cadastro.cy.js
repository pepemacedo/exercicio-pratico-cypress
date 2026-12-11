/// <reference types="cypress" />

import { faker } from "@faker-js/faker";

describe("Funcionalidade: Teste de cadastro", () => {
  beforeEach(() => {
    cy.visit("register.html");
  });

  it("deve abrir a pagina de cadastro e realizar cadastro com sucesso", () => {

    let nome = faker.person.fullName();
    let email = faker.internet.email();
    let telefone = "119" + faker.string.numeric(8);
    let senha = faker.internet.password();


    cy.get('#name').type(nome);
    cy.get('#email').type(email);
    cy.get('#phone').type(telefone);
    cy.get('#password').type(senha);
    cy.get('#confirm-password').type(senha);
    cy.get('#terms-agreement').click();
    cy.get('#register-btn').click();


    //Resultado esperado >
    cy.url().should('include', 'dashboard');
    cy.get('#user-name').should('have.text', nome);

});
});
