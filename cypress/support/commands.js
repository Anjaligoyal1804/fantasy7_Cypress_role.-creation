import 'cypress-clipboard';
const otplib = require('otplib');
const { authenticator } = require("otplib");
const speakeasy = require('speakeasy');
const CryptoJS = require('crypto-js');

const environment = Cypress.env('environment') || 'dev';  // Default to 'dev'
const b2bUrl = Cypress.env(environment).b2b;
const b2cUrl = Cypress.env(environment).b2c;

Cypress.Commands.add('login', (username, password) => {
    cy.request({
        url: b2bUrl,
        auth: {
            username: 'b2badmin',
            password: 'b2badmin'
        },
        failOnStatusCode: false
    }).then((response) => {
        // Ensure the response is successful and has the correct content type
        expect(response.status).to.eq(200);
        expect(response.headers['content-type']).to.include('text/html');

        // Now visit the page with Cypress
        cy.visit(b2bUrl, {
            auth: {
                username: 'b2badmin',
                password: 'b2badmin'
            }
        });
    });
    cy.log(username);
    cy.log(password);
    cy.get('[data-testid="Username"]').type(username);
    cy.get('[data-testid="Password"]').type(password);
    cy.get('.ant-btn').dblclick();

    
});

Cypress.Commands.add('B2Clogin', (username, password) => {
    cy.request({
        url: b2cUrl,
        auth: {
            username: 'b2cbettor',
            password: 'b2cbettor'
        },
        failOnStatusCode: false
    }).then((response) => {
        // Ensure the response is successful and has the correct content type
        expect(response.status).to.eq(200);
        expect(response.headers['content-type']).to.include('text/html');
        // Now visit the page with Cypress
        cy.visit(b2cUrl, {
            auth: {
                username: 'b2cbettor',
                password: 'b2cbettor'
            }
        });
    });

    cy.log(username);
    cy.log(password);
    cy.wait(1000); // waits for 1 second

    // Ensure the username input is not disabled before typing
    cy.get('#login_username').type(username);
    cy.get('#login_password').type(password);
    cy.get('label.ant-checkbox-wrapper input[type="checkbox"]').check();
    cy.get('.dIVnnC', { timeout: 10000 }).click();
});

Cypress.Commands.add('createUserMGR', (name, username, password, role) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
    
    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
    // Check for the error message if the username already exists
   /* cy.get('.ant-form-item-explain-error')
    .should('be.visible') // Ensure the error message is visible
    .and('contain.text', 'Username already exists'); */

    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `SuccessManager ${username} has been successfully created`);
      
});
Cypress.Commands.add('createUserGO', (name, username, password, role) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
   //cy.get('#transaction_code').type("853448");NewMGR
   cy.get('#transaction_code').type("173517")
    
    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
    // Check for the error message if the username already exists
   /* cy.get('.ant-form-item-explain-error')
    .should('be.visible') // Ensure the error message is visible
    .and('contain.text', 'Username already exists'); */

    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `SuccessGroup Owner ${username} has been successfully created`);
      
});
Cypress.Commands.add('createUserEmp', (name, username, password, role) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
    cy.get('#transaction_code').type("173517");

    
    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
    // Check for the error message if the username already exists
   /* cy.get('.ant-form-item-explain-error')
    .should('be.visible') // Ensure the error message is visible
    .and('contain.text', 'Username already exists'); */

    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `SuccessEmployee ${username} has been successfully created`);
      
});
Cypress.Commands.add('createUserSA', (name, username, password, role) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
    
    //cy.get('#transaction_code').type("853448");NewMGR
    cy.get('#transaction_code').type("173517") 
    cy.get('#group_owner_id').click();
    cy.wait(500);
    
    cy.get('.ant-select-dropdown').should('be.visible')
        .then(($options) => {
            const randomIndex = 1;
            cy.wrap($options[randomIndex]).click();  // Click on the random option
        });
    
    cy.get('#whitelabel_id').click();
    cy.get('.ant-select-dropdown').should('be.visible');
    cy.get('.ant-select-item-option').contains('Fantasy7').click();
    
    cy.get('#betfair_username').click();
    cy.get('.ant-select-dropdown').should('be.visible');
   // cy.get('.ant-select-item-option').contains('Modern09').click(); //for dev
    
   // cy.get(':nth-child(2) > .ant-form-item > .ant-row > .ant-form-item-control > .ant-form-item-control-input > .ant-form-item-control-input-content > .ant-input-affix-wrapper').type("Arab@5055");
    cy.get('.ant-select-item-option').contains('Satfair14').click(); //for UAT
    
    cy.get(':nth-child(2) > .ant-form-item > .ant-row > .ant-form-item-control > .ant-form-item-control-input > .ant-form-item-control-input-content > .ant-input-affix-wrapper').type("Arab@5566");
    
    cy.get('#local_currency_id').click();
    cy.get('.ant-select-dropdown', { timeout: 10000 }).should('be.visible');
    cy.get('.ant-select-item-option').contains('dollar').click();
    
    cy.get('[data-testid="currency-rate-input"]').type("50");

    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `SuccessSuper Admin ${username} has been successfully created`);
});

Cypress.Commands.add('createUserClientroles', (name, username, password, role, Message) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
    
    //cy.get('#transaction_code').type("394712");NewSA
    cy.get('#transaction_code').type("560393");
    if(role != "Operator (OP)"){
    cy.get('[data-testid="currency-rate-input"]').type("50");
    }
    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `Success${Message} ${username} has been successfully created`);
});


Cypress.Commands.add('createUserBettor', (name, username, password, role) => {
    if (environment == "dev" || environment == "uat") {
        cy.get('span.ant-menu-title-content').contains('Create Account').click();
        cy.get('span.ant-menu-title-content')
            .find('a[href="/users/create"]')
            .contains('Create Account').dblclick();
    } else {
        cy.get(':nth-child(2) > .ant-menu-submenu-title', { timeout: 10000 }).trigger('mouseover');
        cy.get('a[href="/users/create"]', { timeout: 20000 }).dblclick();
    }
    cy.get('[data-testid="name-input"]', { timeout: 20000 }).type(name);
    cy.get('#accountRole').click();
    cy.get('.ant-select-dropdown .ant-select-item-option').contains(role).click();
    cy.get('[data-testid="username-input"]').type(username);
    cy.get('[data-testid="password-input"]').first().type(password);
    cy.get('[data-testid="confirm-password-input"]').type(password);
    

    cy.get('.ant-space > :nth-child(2) > .ant-btn').click();
   
    cy.get('.ant-notification-notice')
        .should('be.visible')  // Ensure the notification is visible
        .and('contain.text', `SuccessUser ${username} has been successfully created`);
      
});

Cypress.Commands.add('signOut', () => {
    cy.wait(2000)
    cy.get('.ant-notification-notice').should('not.exist');
    cy.get('.ant-dropdown-trigger > :nth-child(2) > .ant-typography').trigger('mouseover');
    cy.contains('span', 'Sign Out').click();
    cy.get('.ant-modal-footer > .ant-btn-primary').click();
});

Cypress.Commands.add('changePassword', (oldPassword, newPassword) => {
    cy.get('[data-testid="Old Password"]').type(oldPassword);
    cy.get('[data-testid="New Password"]').type(newPassword);
    cy.get('[data-testid="Confirm Password"]').type(newPassword);
    cy.get('.ant-btn > span').click();
});

Cypress.Commands.add('generateUniqueId', (role) => {
    const timestamp = Date.now().toString();
    const shortTimestamp = timestamp.slice(-3); // Take the last 2 digits of the timestamp
    const uniqueId = {
        name: `${role}${shortTimestamp}`,
        username: `${role}${shortTimestamp}`
    };
    return cy.wrap(uniqueId);
});

Cypress.Commands.add('logUsernames', (usernames) => {
    // Check if usernames is an array
    if (Array.isArray(usernames)) {
        // Log each username
        usernames.forEach(username => {
            cy.log("The create user is ",username); // Print to the Cypress command log
            console.log(username); // Print to the browser's console
        });
    } else {
        throw new Error('Provided argument is not an array');
    }
});

Cypress.Commands.add('Transactioncode', (username,Password) => {
    cy.get('.TransactionCode_transactionCode__Klc0U')
        .invoke('text') // Extracts the text of the element
    .then((transactionCode) => {
      // Log the transaction code for debugging purposes
      cy.log(`Transaction Code: ${transactionCode}`);
      
      // You can now use the transaction code in other commands
      // Example: using it in an input field
      //cy.get('#transaction_code').type(transactionCode);
      cy.get('.ant-btn').click()
      cy.login(username,Password)      
      
    });
   /* cy.url().should('include', '/two-factor-auth');
     cy.wait(1000)
     // Click the Copy button
     cy.get('button.TwoFaSetupScreen_copyButton__CVf_2').click(); // Adjust the selector to match your button
  
     // Get the text from the input field and save it as an alias
     cy.get('.ant-input').invoke('val').as('copiedText'); // Using 'val()' instead of 'text()' for input elements
 
     // Access the saved text value and print it
     cy.get('@copiedText').then((copiedText) => {
       cy.log('Copied Setup Key: ' + copiedText); // Cypress log
       console.log('Copied Setup Key: ' + copiedText); // Browser console
       cy.get('.ant-form-item-control-input-content > .ant-btn').click()

       const secretKey =copiedText
       const encryptedSecretKey = secretKey; // Replace with your encrypted secret
       cy.generateTOTP2(encryptedSecretKey).then((token) => {
          // Generate OTP using otplib
     const otp = token;
 
     cy.log(`Generated OTP: ${otp}`); // Log the OTP for debugging

     // Loop through each digit of the OTP and input it into the respective field
     for (let i = 0; i < otp.length; i++) {
       const digit = otp[i]; // Get the current OTP digit
       const otpInputSelector = `[aria-label="Please enter OTP character ${i + 1}"]`; // Construct the selector dynamically
 
       cy.get(otpInputSelector).type(digit); // Type the digit into the corresponding input field
     }
  // Replace with actual input field selector for 2FA
     cy.get('.ant-btn').click(); 
      });
     
     }); */
}
)

  Cypress.Commands.add('generateTOTP2', (secretKey) => {
    // Decrypt the key using CryptoJS
  const decryptedBytes = CryptoJS.AES.decrypt(encryptedSecretKey, 'your-secret-passphrase');
  const decryptedKey = decryptedBytes.toString(CryptoJS.enc.Utf8);  // Convert to string
  
  // Check if decryption worked properly
  if (!decryptedKey) {
    throw new Error('Decryption failed. Invalid key or passphrase.');
  }

  // Generate TOTP using the decrypted secret key
  const token = speakeasy.totp({
    secret: decryptedKey,
    encoding: 'base32'
  });

  return token;
  });