const { Password } = require("@mui/icons-material")
const { includes } = require("lodash")

describe('Sign Up Fail', () => {
  it('Must register a new user with invalid information', () => {

  const signUpPage = {
    FirstNameField: '#firstName',
    LastNameField: '#lastName',
    FirstName: 'Ted',
    LastName: 'Parisian',
    UserNameField: '#username',
    UserName: 'Heath93',
    PasswordField: '#password',
    Password: 's3cret',
    ConfirmPassword: '#confirmPassword',
    signUpButton: '.MuiButton-root',
    signUpLink: "[href='/signup']",
    signInPage: '.SignInForm-paper',
    erroPassword: 'erro',
    erroMessage: '#confirmPassword-helper-text'

  }

    cy.visit('http://localhost:3000/signin')
    cy.get(signUpPage.signUpLink).click()
    cy.get(signUpPage.FirstNameField)
    cy.get(signUpPage.LastNameField)
    cy.get(signUpPage.UserNameField)
    cy.get(signUpPage.PasswordField)
    cy.get(signUpPage.ConfirmPassword).type(signUpPage.erroPassword)
    cy.get(signUpPage.erroMessage).should('be.visible')


  })
})