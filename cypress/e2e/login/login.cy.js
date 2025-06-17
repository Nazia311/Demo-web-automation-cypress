
import Login from "../login/login.po";


describe('Web login test functionalities', () => {
    const ln = new Login();

    beforeEach(() => {
        cy.window().then(win => win.sessionStorage.clear());
        cy.clearCookies();
        cy.clearLocalStorage();
        cy.visit('https://dev-provider.primefocushealth.com/#/login')
    })
    it('1. Verify should login with valid password', () => {
        //will login
        ln.loginToPortal()
        
      
    })
    it('2. Verify should not login with invalid user ID and password', () => {
        //It won't login with invalid user id though valid password is given
        
    })

})