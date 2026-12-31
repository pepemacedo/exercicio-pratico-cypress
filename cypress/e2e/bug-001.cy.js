/// <reference types="cypress" />

// BUG-001 (README): a tela confirma uma reserva que a API recusou.
// Este teste descreve o comportamento correto, então ele FALHA enquanto o bug existir.
describe("BUG-001: reserva recusada pela API", () => {
  it("não deve mostrar 'Reservas Confirmadas' quando a API responde 400", () => {
    // A recusa é simulada, para o teste não depender de uma reserva feita antes.
    cy.intercept("POST", "**/api/reservations*", {
      statusCode: 400,
      body: { message: "Reserva recusada (resposta simulada pelo teste)" },
    }).as("reserva");

    cy.visit("login.html");
    cy.get("#email").type("usuario@teste.com");
    cy.get("#password").type("user123");
    cy.get("#login-btn").click();
    cy.url().should("include", "dashboard");

    cy.visit("book-details.html?id=13");
    cy.get("#add-to-cart-btn").click();
    cy.get("#add-to-cart-btn").should("contain", "Adicionado!");

    cy.visit("basket.html");
    cy.get("#checkout-btn").click();
    cy.get("#terms-agreement").click();
    cy.get(".card-body > .d-grid").click();

    // Garante que a API foi mesmo chamada e recusou
    cy.wait("@reserva").its("response.statusCode").should("eq", 400);

    // Espera fixa de propósito: sem ela, o "não existe" abaixo passaria
    // antes de a tela de confirmação ter tempo de aparecer.
    cy.wait(2000);
    cy.contains("Reservas Confirmadas").should("not.exist");
  });
});
