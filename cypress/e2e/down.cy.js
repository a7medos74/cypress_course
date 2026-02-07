describe('registrations', () => {
  it('register', () => {
    cy.visit('https://practice.expandtesting.com/dropdown?utm_source=chatgpt.com')
    cy.get('[name="country"]').select("Egypt")
    cy.get("#elementsPerPageSelect").select(1)
  })
})
