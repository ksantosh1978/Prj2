export class Loginpage{

    LoginPage_username='#uname'
    Loginpage_password='#pwd'
    Loginpage_loginbutton='[type="submit"]'

navigate(){
 cy.visit('/')
}
enterUserName(){
 cy.get(this.LoginPage_username).type('test')
}
enterPassword(){
cy.get(this.Loginpage_password).type('test')
}

clickLogin(){
cy.get(this.Loginpage_loginbutton).click()

}

}