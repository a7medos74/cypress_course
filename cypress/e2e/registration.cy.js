const x="rcvtest";
const y="test1234";
describe('registrations', () => {
  it('register', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm;jsessionid=1CE8CFAFCC7A249E1B0DD4CC664620CC')
    cy.get('#loginPanel > :nth-child(3) > a').click ()
    cy.get('[name="customer.firstName"]').type("ahmed")
    cy.get('[name="customer.lastName"]').type("osama")
    cy.get('[name="customer.address.street"]').type("rrrrrr")
    cy.get('[name="customer.address.city"]').type("sdef")
    cy.get('[name="customer.address.state"]').type("zsxdc")
    cy.get('[name="customer.address.zipCode"]').type("2345555")
    cy.get('[name="customer.phoneNumber"]').type("1010010101010")
    cy.get('[name="customer.ssn"]').type("333333")
    cy.get('[name="customer.username"]').type(x) 
    cy.get('[name="customer.password"]').type(y) 
    cy.get('[name="repeatedPassword"]').type(y) 
    cy.get('[colspan="2"] > .button').click()
    //cy.get("td > span.error").contains("This username")
    cy.get("td > span.error").should('have.text' , "This username already exists.")
})
 //it('testselectboxbutton', () => {
   // cy.get("a[href$='admin.htm']").click()
    //cy.get('[name="loanProvider"]').select("JMS")
    //cy.get('[name="loanProcessor"]').select("Combined")
    //cy.get('#adminForm > .button').click()
 //})
})