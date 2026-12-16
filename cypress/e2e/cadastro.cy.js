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

  it("deve exibir mensagem de erro ao cadastrar com email em formato inválido", () => {
    cy.get('#name').type(faker.person.fullName());
    cy.get('#email').type("email.invalido.com");
    cy.get('#password').type("123456");
    cy.get('#confirm-password').type("123456");
    cy.get('#terms-agreement').click();
    cy.get('#register-btn').click();

    //Resultado esperado >
    cy.get('#email').should('have.class', 'is-invalid');
    cy.contains('.invalid-feedback', 'Email válido é obrigatório').should('be.visible');
    cy.url().should('include', 'register');
  });

  it("deve exibir mensagem de erro ao cadastrar com senhas diferentes", () => {
    cy.get('#name').type(faker.person.fullName());
    cy.get('#email').type(faker.internet.email());
    cy.get('#password').type("123456");
    cy.get('#confirm-password').type("654321");
    cy.get('#terms-agreement').click();
    cy.get('#register-btn').click();

    //Resultado esperado >
    cy.get('#confirm-password').should('have.class', 'is-invalid');
    cy.contains('.invalid-feedback', 'Senhas não coincidem').should('be.visible');
    cy.url().should('include', 'register');
  });

  it("deve exibir mensagem de erro ao cadastrar com senha menor que 6 caracteres", () => {
    cy.get('#name').type(faker.person.fullName());
    cy.get('#email').type(faker.internet.email());
    cy.get('#password').type("123");
    cy.get('#confirm-password').type("123");
    cy.get('#terms-agreement').click();
    cy.get('#register-btn').click();

    //Resultado esperado >
    // Obs.: a mensagem de erro da senha não aparece na tela (BUG-002 no README),
    // o usuário só vê o campo em vermelho.
    cy.get('#password').should('have.class', 'is-invalid');
    cy.url().should('include', 'register');
  });

  it("deve exibir mensagem de erro ao cadastrar sem aceitar os termos de uso", () => {
    cy.get('#name').type(faker.person.fullName());
    cy.get('#email').type(faker.internet.email());
    cy.get('#password').type("123456");
    cy.get('#confirm-password').type("123456");
    cy.get('#register-btn').click();

    //Resultado esperado >
    // Obs.: a mensagem "Você deve aceitar os termos de uso" não aparece na tela (BUG-002 no README)
    cy.get('#terms-agreement').should('have.class', 'is-invalid');
    cy.url().should('include', 'register');
  });

  it("deve exibir mensagem de erro ao cadastrar com email já existente", () => {
    // usuario@teste.com já existe na base padrão do Hub
    cy.get('#name').type(faker.person.fullName());
    cy.get('#email').type("usuario@teste.com");
    cy.get('#password').type("123456");
    cy.get('#confirm-password').type("123456");
    cy.get('#terms-agreement').click();
    cy.get('#register-btn').click();

    //Resultado esperado >
    // Obs.: a API responde "Email já está sendo usado por outro usuário.",
    // mas a tela mostra só uma mensagem genérica (BUG-003 no README)
    cy.get('#alert-container').should('be.visible').and('contain', 'Erro ao criar conta. Tente novamente.');
    cy.url().should('include', 'register');
  });
});
