describe('registrations', () => {
  it('register', () => {
    cy.visit('https://qatester1320.github.io/Demo-AutomationTesting-Website-with-all-elements/?utm_source=chatgpt.com')
    cy.get("div > input#single-file-input").scrollIntoView()
    cy.get("div > input#single-file-input").selectFile('D://Family//ahmed.jpg',{force:true})
    cy.get('#multiple-file-input').selectFile(["D://Family//ahmed.jpg","D://Family//me.jpg"])
  })
})
