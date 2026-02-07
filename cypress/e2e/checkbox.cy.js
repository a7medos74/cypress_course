describe('registrations', () => {
  it('register', () => {
    cy.visit('https://practice.expandtesting.com/checkboxes')
    cy.get("label[for='checkbox2']").click()
    cy.get("input[type='checkbox']").click({ multiple: true })
  })
})
