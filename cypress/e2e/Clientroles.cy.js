///<reference types="cypress"/>
import { commands } from '../support/commands';

Cypress.on('uncaught:exception', (err, runnable) => {
    // Returning false here prevents Cypress from failing the test
    return false;
});


describe('User Authentication and Role Assignment Test', () => {
    const roles = [
        "Admin (AD)",
        "Super Master (SM)",
       "Master (MS)",
       "Agent (AG)",
        "Operator (OP)"
    ];
    const UN = [
        "AD",
       "SM",
        "MS",
       "AG",
        "OP"
    ];

    const Message = [
        "Admin",
      "Super Master",
     "Master",
        "Agent",
        "Operator"
    ];

    roles.forEach((role, index) => {
        it(`should log in and create a user with the role: ${role}`, () => {
            let usernames = [];
            cy.fixture('credentials').then((creds) => {
                const DevSACredentials = creds.DevSA;
            // Generate unique ID for each user
            cy.generateUniqueId(UN[index]).then(({ name, username }) => {
                const password = 'Test@1234';

                // Perform login as an existing user
                cy.login(DevSACredentials.username, DevSACredentials.password);

                // Create user with specific role
                cy.createUserClientroles(name, username, password, role, Message[index]);
                cy.log(`Created user: ${username} with role: ${role}`);

                // Sign out
                cy.signOut();
                usernames.push(username);

                // Wait to ensure the page has fully loaded
                cy.wait(5000);

                // Log in with the newly created user
                cy.login(username, password, { timeout: 10000 });

                // Change the password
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
});

