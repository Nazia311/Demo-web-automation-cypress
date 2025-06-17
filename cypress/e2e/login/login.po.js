class Login {
    loginToPortal() {
        
        cy.fixture('example.json').then((user) => {
            //read username from json file
            cy.get('#email').type(user.username)
            //read password from json file
            cy.get('#password').type(user.password)
            //click on login 
            cy.get('#submit-button').click()
        })
    }
    
}

export default Login;
