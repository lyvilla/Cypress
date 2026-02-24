///<reference types="cypress" />

describe('Inicio de sesión de usuarios', () => {
    it('Redirigir al usuario no autenticado a la pagina de inicio de sesión', () => {
    cy.visit('');
    cy.url().should('include', '/signin');
    });

    
    it('Redirigir a la página de inicio despues de iniciar sesión', () => {
    cy.visit('');
    cy.get('[data-test=signin-username').type('Heath93');
    cy.get('[data-test=signin-password]').type('s3cret');
    cy.get('[data-test=signin-submit]').click();
    cy.get('[data-test=sidenav-username]').should('have.text', '@Heath93');
    });

    it('Mostrar un error para un usuario no válido', () => {
    cy.visit('');
    cy.get('[data-test=signin-username]').type('usuarioInvalido');
    cy.get('[data-test=signin-password]').type('s3cret');
    cy.get('[data-test=signin-submit]').click();
    cy.get('[data-test=signin-error]').should('have.text', 'Username or password is invalid');
    });

    it('Mostrar un error para una contraseña no válida para un usuario existente', () =>  {
    cy.visit('');
    cy.get('[data-test=signin-username]').type('Heath93');
    cy.get('[data-test=signin-password]').type('contraseñaIncorrecta');
    cy.get('[data-test=signin-submit]').click();
    cy.get('[data-test=signin-error]').should('have.text', 'Username or password is invalid');  
    }
    )

    it('Permitir que un visitante se registre inicie sesión y cierre sesión', () => {
    cy.visit('');
    cy.get('[data-test=signup]').click();
    cy.get('[data-test=signup-first-name]').type('Maria');
    cy.get('[data-test=signup-last-name]').type('Gonzalez');
    cy.get('[data-test=signup-username]').type('MariaGonzalez');
    cy.get('[data-test=signup-password]').type('s3cret123');
    cy.get('[data-test=signup-confirmPassword]').type('s3cret123');
    cy.get('[data-test=signup-submit]').click();

    cy.get('[data-test=signin-username').type('MariaGonzalez');
    cy.get('[data-test=signin-password]').type('s3cret123');
    cy.get('[data-test=signin-submit]').click();
    //cy.get('[data-test=user-onboarding-next]').click();

   // cy.get('[data-test=bankaccount-bankName-input]').type('Banco de Prueba');
    //cy.get('[data-test=bankaccount-routingNumber-input]').type('123456789');
    //cy.get('[data-test=bankaccount-accountNumber-input').type('987654321');
    //cy.get('[data-test=bankaccount-submit]').click();

   // cy.get('[data-test="user-onboarding-next"]').click();
    cy.contains('Logout').click();


    });

});