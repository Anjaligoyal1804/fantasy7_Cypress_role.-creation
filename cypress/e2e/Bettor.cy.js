///<reference types="cypress"/>
import { commands } from '../support/commands';

Cypress.on('uncaught:exception', (err, runnable) => {
    // Returning false here prevents Cypress from failing the test
    return false;
});

describe('User Authentication and Role Assignment Test', () => {
    it('should log in and create a manager user with a unique role', () => {
        let usernames = [];

        cy.fixture('credentials').then((creds) => {
            const DevSACredentials = creds.DevSA;
        // Generate unique ID
        cy.generateUniqueId('Bettor').then(({ name, username }) => {
            const password = 'Test@1234';

            // Perform CO login
            //cy.login(DevSACredentials.username, DevSACredentials.password);
            cy.login("AD821", DevSACredentials.password);

            // Create user
            cy.createUserBettor(name, username, password , "Bettor");
            cy.log(username);

            // Sign out
            cy.signOut();
            usernames.push(username);


            // Wait to ensure the page has fully loaded
         cy.wait(2000); // Wait for 2 seconds, adjust as needed

            // Log in with new user with increased timeout
           cy.B2Clogin(username, password, { timeout: 10000 }); // Increase timeout to 10 seconds

            // Change password
            cy.changePassword(password, 'Test@123');
            // Assertions can be added here to verify the password change
        });
    });
     // After all users are created, log the usernames
     cy.then(() => {
        cy.logUsernames(usernames);
    });
});
});
