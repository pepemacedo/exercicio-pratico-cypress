/// <reference types="cypress" />
describe("Funcionalidade: catalogo de produtos", () => {
  beforeEach(() => {
    cy.visit("login.html");
    cy.get("#email").type("Okey_Walker22@gmail.com");
    cy.get("#password").type("55lulMPW1tG_5pj");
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
  });

  it("Deve clicar no botao de adicionar à cesta o livro que foi visto os detalhes", () => {
    cy.visit("book-details.html?id=13");
    cy.get("#add-to-cart-btn").click();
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
