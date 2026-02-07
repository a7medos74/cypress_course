const x="rcvtest";
const y="test1234";
describe('login',() => {
    it('valid login', () =>{
    cy.visit('https://parabank.parasoft.com/parabank/index.htm;jsessionid=1CE8CFAFCC7A249E1B0DD4CC664620CC')
    //cy.get("input[name='username']").type(x)
   // cy.get('[name="password"]').type(y)
    //cy.get(':nth-child(5) > .button').click()
    //cy.get('tbody > :nth-child(1) > :nth-child(1) > a').click()
    cy.get('.leftmenu > :nth-child(6) > a').click()
    cy.get('[name="loanProvider"]').select("JMS")
    cy.get('[name="loanProcessor"]').select("Down Payment")
    cy.get('#adminForm > .button').click()
    cy.get('#rightPanel > p > b').should("have.text", "Settings saved successfully.")
 })
})