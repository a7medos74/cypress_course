import * as gv from 'D:\\cypress automation\\cypress\\e2e\\golobalvar.js'
describe('registrations', () => {
  it('register', () => {
    cy.visit(gv.wsl)
    cy.get('[data-testid="user-1"]').realHover()
    cy.get("a[href='/users/2']").click({force: true})
    cy.wait(5000)
    cy.get("div[class='col-md-9'] h2").should('have.text', 'Welcome user2 ')
  })
})
