///<reference types="cypress"/>
import { commands } from '../support/commands';
import 'cypress-clipboard';



Cypress.on('uncaught:exception', (err, runnable) => {
    // Returning false here prevents Cypress from failing the test
    return false;
});


describe('User Authentication and Role Assignment Test', () => {
    it('should log in and create a manager user with a unique role', () => {
        let usernames = [];
        cy.fixture('credentials').then((creds) => {
            const DevMGRCredentials = creds.DevMGR;
        // Generate unique ID
        cy.generateUniqueId('SA').then(({ name, username }) => {
            const password = 'Test@1234';

            // Perform CO login
            cy.login(DevMGRCredentials.username, DevMGRCredentials.password);
 
           // Create user
            cy.createUserSA(name, username, password , "Super Admin (SA)");
            cy.log(username);
            

            // Sign out
            cy.signOut();
            usernames.push(username);

            // Wait to ensure the page has fully loaded
            cy.wait(5000); // Wait for 5 seconds, adjust as needed

            // Log in with new user with increased timeout
            cy.login(username, password, { timeout: 10000 }); // Increase timeout to 10 seconds

            // Change password
            cy.changePassword(password, 'Test@123');
            // Assertions can be added here to verify the password change
            cy.Transactioncode(username,'Test@123'); 

        });
    });
    // After all users are created, log the usernames
    cy.then(() => {
        cy.logUsernames(usernames);
    });
});

});

