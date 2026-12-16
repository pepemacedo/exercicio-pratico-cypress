/// <reference types="cypress" />
describe("Funcionalidade: catalogo de produtos", () => {
  beforeEach(() => {
    // Usuário padrão da base do Hub, para não depender de cadastro anterior
    cy.visit("login.html");
    cy.get("#email").type("usuario@teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();
    cy.url().should("include", "dashboard");
  });

  beforeEach(() => {
    cy.visit("catalog.html");
  });

  it("Deve clicar no botão de Ver Detalhes do produto 'Cem anos de solidão' ", () => {
    cy.get(
      ":nth-child(7) > .card > .card-body > .mt-auto > .d-grid > .btn-outline-info",
    ).click();

    //Resultado esperado >
    cy.url().should("include", "book-details.html?id=13");
    cy.get("#book-title").should("have.text", "Cem Anos de Solidão");
  });

  it("Deve clicar no botao de adicionar à cesta o livro que foi visto os detalhes", () => {
    cy.visit("book-details.html?id=13");
    cy.get("#book-title").should("have.text", "Cem Anos de Solidão");
    cy.get("#add-to-cart-btn").click();

    //Resultado esperado >
    cy.get("#add-to-cart-btn").should("contain", "Adicionado!");
    cy.get("#cart-count").should("contain", 1);

    cy.visit("basket.html");
    cy.get("#cart-list").should("contain", "Cem Anos de Solidão");
  });

  it("Deve acessar o pedido no carrinho e finalizar o pedido com sucesso", () => {
    cy.visit("book-details.html?id=13");
    cy.get("#add-to-cart-btn").click();

    cy.visit("basket.html");
    cy.get("#checkout-btn").click();
    cy.get("#terms-agreement").click();
    cy.get(".card-body > .d-grid").click();

    //resultado esperado >

    cy.get('.confirmation-card > h2').should('contain', "Reservas Confirmadas")
  });
});
