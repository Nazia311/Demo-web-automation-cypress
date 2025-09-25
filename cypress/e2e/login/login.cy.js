
import Login from "../login/login.po";


describe('Web login test functionalities', () => {
    const ln = new Login()

    beforeEach(() => {
        // Clear cookies and storage
        //cy.clearCookies();
        //cy.clearLocalStorage();
        cy.window().then((win) => {
            win.sessionStorage.clear();
        });

        // Use cy.request() to programmatically load the page
        cy.request('http://localhost:3002/').then((response) => {
        // Ensure the page loads successfully
        expect(response.status).to.eq(200); 
        // Load the page after the request
        cy.visit('http://localhost:3002/');
        });
    });
    it('1. Verify user sign up', () => {
        //user sign up
        ln.signup()
       
      
    })
    
    it('2. Verify user logout', () => {
        //user will logout
        ln.loginuser()
        
    })
    it('3. Verify user login', () => {
        //user will login
        ln.loginuser()
        
    })
    it('4. Verify successful new board creation', () => {
        //create new board
        ln.newboard()
    })
    it('5. Verify successful addition of two list', () => {
        //add new two list
        ln.addlist1()
        ln.addlist2()
    })
    it('6. Verify successful deletion of one list', () => {
        //delete one list
        ln.deletelist()
    })
    it('7. Verify successful board deletion', () => {
        //delete borad
        ln.deleteboard()
    })
    it('8. Verify user logout', () => {
        //user will logout
        ln.userlogout()
       
})
})