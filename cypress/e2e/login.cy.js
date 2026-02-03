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


});