describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
})

import userData from "../fixtures/user.json";

describe("Login Tests", function) () 
  beforeEach(function) {
  cy.fixture("user").as("users"); // carrega os dados do fixture antes de cada teste
};

it("1 - Verify Login with valid Details", function () ) {
  cy.login(this.users.validUser.email, this.users.validUser.password);
  cy.url().should("include", "/dashboard"); //ajuste para sua rota de sucesso
};

it("2 -Verify Login without email parameter", function() )
  cy.login(null, this.users.validUser.password);
  cy.get(".error-message"), should("contain", "Email is required"); //ajuste ao seu app
{};

it("3 - Delete to verify Login", function() ) 
   cy.login(this.users.validUser.email, this.users.validUser.password);

   //Simula Logout
   cy.get("button.logout).click();
   cy.url().should("include", "/login");
   
   //Tenta acessar área restrita novamente
   cy.visit("/dashboard");
   cy.url().should("include", "/login");
   });

 it("4 - Post to verify Login with invalid details", function () ) {
  cy.login(this.users.invalidUser.email, this.users.invalidUser.password);
  cy.get(".error-message").should("contain", "Invalid credentials"); ajuste ao seu app 
 };

{} 