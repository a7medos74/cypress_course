describe('registrations', () => {
  it('register', () => {
    cy.visit('https://practice.expandtesting.com/radio-buttons')
    cy.get("input[type='radio']:not(:disabled)").check()
    cy.get("input[type='radio']").check(['red', 'football'])

  })
})
