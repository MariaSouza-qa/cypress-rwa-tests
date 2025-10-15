const { Password } = require("@mui/icons-material")
const { includes } = require("lodash")

describe('Sign Up Success', () => {
  it('Must register a new user with valid information', () => {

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
    signInPage: '.SignInForm-paper'

  }

    cy.visit('http://localhost:3000/signin')
    cy.get(signUpPage.signUpLink).click()
    cy.get(signUpPage.FirstNameField).type(signUpPage.FirstName)
    cy.get(signUpPage.LastNameField).type(signUpPage.LastName)
    cy.get(signUpPage.UserNameField).type(signUpPage.UserName)
    cy.get(signUpPage.PasswordField).type(signUpPage.Password)
    cy.get(signUpPage.ConfirmPassword).type(signUpPage.Password)
    cy.get(signUpPage.signUpButton).click()
    cy.get(signUpPage.signInPage).should('be.visible')


  })
})