///<reference types ="cypress"/>

Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from failing the test
    return false;
});

describe('Test suite', () => {
    it('authenticate alert', () => {
        cy.visit("https://the-internet.herokuapp.com/basic_auth", {
            auth: {
                username: "admin",
                password: "admin"
            },
            failOnStatusCode: false
        });
        cy.get('p').should('contain.text', "Congratulations!");
    });
});