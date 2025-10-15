const { includes } = require("lodash")

describe('Login Invalid', () => {
  it('Should display an error message when logging in with invalid credentials', () => {

  const loginPage = {
    User: '#username',
    Password: '#password',
    loginInvalid: 'test',
    signInButton: '[type="submit"]',
    errorMessage: '.MuiAlert-standardError',

  }

    cy.visit('http://localhost:3000/signin')
    cy.get(loginPage.User).type(loginPage.loginInvalid)
    cy.get(loginPage.Password).type('s3cret')
    cy.get(loginPage.signInButton).click()
    cy.get(loginPage.errorMessage).should('be.visible')


  })
})