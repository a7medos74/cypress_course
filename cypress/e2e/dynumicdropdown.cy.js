describe('registrations', () => {
  it('register', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.wait(5000)
    cy.get("input[placeholder='Username']").type('admin')
    cy.get("input[placeholder='Password']").type('admin123')
    cy.get("button[type='submit']").click()
    cy.wait(4000)
    cy.get('nav.oxd-navbar-nav ul li svg.oxd-icon.oxd-main-menu-item--icon').eq(0).dblclick()
    cy.wait(7000)
    cy.get("input[placeholder='Type for hints...']").click().clear().type("j",{delay: 400})
    cy.get("input[placeholder='Type for hints...'] > div.oxd-autocomplete-text-input--after").each(($el , index , $list) => {
      cy.log($el.text())
      if($el.text()== "James  Butler"){
        $el.eq(2).click()
      }
    })
  })
})
