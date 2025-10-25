import { Loginpage } from "../pages/Login_pages.cy"
const loginPage=new Loginpage()


  it('successfully loads', () => {
    loginPage.navigate()
    loginPage.enterUserName()
    loginPage.enterPassword()
    loginPage.clickLogin()


  })