
declare namespace Cypress {
    interface Chainable<Subject = any> {
        login(username: string, password: string): Chainable<void>;
        createUser(name: string, username: string, password: string,role:string): Chainable<void>;
        signOut(): Chainable<void>;
        changePassword(oldPassword: string, newPassword: string): Chainable<void>;
        generateUniqueId(role: string):Chainable<void>;
    }
}