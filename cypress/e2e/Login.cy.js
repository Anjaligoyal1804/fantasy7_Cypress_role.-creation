///<reference types ="cypress"/>
Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from failing the test
    return false;
});

describe('My First login/register Test', () => {
    it('First cry register!', () => {
      cy.visit('https://firstcrystore.in/#/signup')
      cy.get('[name="firstname"]').type("Anjali")
      cy.get('[name="lastname"]').type("Goyal")
      cy.get('[type="email"]').type("Anjaligoyal24@yahoo.com")
      cy.get('[name="password"]').type('Anjali@1234')
      cy.get('[name="confirmpassword"]').type('Anjali@1234')
      cy.get('.submit-btn').dblclick()
    })
    it('First cry Login!', () => {
        cy.visit('https://firstcrystore.in/#/account')
        cy.get('[type="email"]').type("Anjaligoyal24@yahoo.com")
        cy.get('[name="password"]').type('Anjali@1234')
        cy.get('.submit-btn').dblclick()
        cy.get('a > img').should('be.visible')
        
      })
  })