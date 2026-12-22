class LoginPage{
    constructor(page){
        this.page=page;

        //verified xpath locators
        this.username = page.locator("//input[@name='username']");

        this.password = page.locator("//input[@name='password']");

        this.loginButton = page.locator("//button[@type='submit' and contains(@class,'orangehrm-login-button')]");

        this.errorMessage = page.locator("//div[@role='alert']//p[contains(@class,'oxd-alert-content-text')]");

        this.usernameRequiredMessage = page.locator("//input[@name='username']/ancestor::div[contains(@class,'oxd-input-group')]//span[contains(@class,'oxd-input-field-error-message')]");

        this.passwordRequiredMessage = page.locator("//input[@name='password']/ancestor::div[contains(@class,'oxd-input-group')]//span[contains(@class,'oxd-input-field-error-message')]");

    }

    //Navigate to the OrangeHrm 
    async navigatetoLoginpage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/")
    }

    //Enter username
    async enterusername(username){
        await this.username.fill(username)
    }

    //Enter password
    async enterpassword(password){
        await this.password.fill(password)
    }

    //click on Login button
    async clickonLoginbutton(){
        await this.loginButton.click()
    }

    //Reusable login method
    async login(username,password){
        await this.navigatetoLoginpage();
        await this.enterusername(username)
        await this.enterpassword(password)
        await this.clickonLoginbutton()
    }
}

module.exports= {LoginPage};