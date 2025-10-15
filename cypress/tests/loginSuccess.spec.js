const { includes } = require("lodash")

describe('Login Success', () => {
  it('Must log in with a valid username', () => {

  const loginPage = {
    User: '#username',
    Password: '#password',
    passwordSuccess: 's3cret',
    loginSuccess: 'Heath93',
    signInButton: '[type="submit"]',
    mainPage: '.MuiTabs-fixed'

  }

    cy.visit('http://localhost:3000/signin')
    cy.get(loginPage.User).type(loginPage.loginSuccess)
    cy.get(loginPage.Password).type(loginPage.passwordSuccess)
    cy.get(loginPage.signInButton).click()
    cy.get(loginPage.mainPage).should('be.visible')


  })
})