class Login {
    signup() {
        
        cy.fixture('example.json').then((user) => {
            cy.wait(3000)
            //click on login
            cy.get('[data-cy="login-menu"] > .pr-2').click({ force: true });
            //click signup
            cy.get('.mt-4').click()

            //read username from json fixture file
            cy.get('[data-cy="signup-email"]').click()
            cy.get('[data-cy="signup-email"]').type(user.email)
            //click password field
            cy.get('[data-cy="signup-password"]').click();
            //read password from json file
            cy.get('[data-cy="signup-password"]').type(user.password)
            //click on welcome
            cy.get('.mr-2').click()
            //click on login 
            cy.get('[data-cy="signup-submit"]').click()
            cy.wait(3000)
        })
    }
    loginuser(){
        cy.fixture('example.json').then((sign) => {
        cy.wait(3000)
        //click on login
        cy.get('[data-cy="login-menu"] > .pr-2').click({ force: true });
        cy.get('[data-cy="login-email"]').click()
        //enter email
        cy.get('[data-cy="login-email"]').type(sign.email)
        //enter password
        cy.get('[data-cy="login-password"]').click()
        cy.get('[data-cy="login-password"]').type(sign.password)
        //click login
        cy.get('[data-cy="login-submit"]').click()


    })
}
logout(){
    cy.fixture('example.json').then((sign) => {
        cy.wait(3000)
        //click on login
        cy.get('[data-cy="login-menu"] > .pr-2').click({ force: true });
        cy.get('[data-cy="login-email"]').click()
        //enter email
        cy.get('[data-cy="login-email"]').type(sign.email)
        //enter password
        cy.get('[data-cy="login-password"]').click()
        cy.get('[data-cy="login-password"]').type(sign.password)
        //click login
        cy.get('[data-cy="login-submit"]').click()
     //click logout
     cy.wait(3000)
     cy.get('[data-cy="logged-user"] > .inline-block').click()

})
}
newboard(){
    //create new board
    cy.wait(3000)
    cy.get('[data-cy="create-board"] > h1').click()
    //type board name
    cy.get('[data-cy="new-board-input"]').type('newboard1')
    //click create board
    cy.get('[data-cy="new-board-create"]').click()
    cy.wait(2000)

}
addlist1(){
    cy.get('#board-2 > h2').click()
    //add new list
    cy.get('[data-cy="add-list-input"]').click()
    cy.get('[data-cy="add-list-input"]').type('list1')
    cy.get('.grid > div > .py-1').click()
    cy.wait(2000)
}
addlist2(){
    //add new list 2
    //cy.get('[data-cy="create-list"]').click()
    cy.wait(2000)
    cy.get('[data-cy="add-list-input"]').click()
    cy.get('[data-cy="add-list-input"]').type('list2')
    //click add list
    cy.get('.grid > div > .py-1').click()
    cy.wait(2000)
}
deletelist(){
    cy.wait(2000)
    cy.get('#board-2').click()
    cy.wait(1000)
    cy.get(':nth-child(2) > [data-cy="list"] > .flex > [data-cy="list-options"] > .inline-block > path').click()
    cy.wait(2000)
    cy.get('[data-cy="delete-list"]').click()
    cy.wait(2000)
}
deleteboard(){

    cy.wait(2000)
    cy.get('#board-2').click()
    cy.wait(1000)
    cy.get('[data-cy="board-options"]').click()
    cy.wait(1000)
    cy.get('[data-cy="delete-board"]').click()
    cy.wait(2000)
}
userlogout(){
    cy.wait(2000)
    cy.get('[data-cy="logged-user"] > .inline-block').click()
    cy.wait(2000)
    
}
}


export default Login;
