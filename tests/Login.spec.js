const{test,expect}=require('@playwright/test');
const{LoginPage}=require('../Pages/Loginpage')
const loginData=require('../Test_Data/Login.json')

//Tc01:Valid login
test('Valid login',async({page})=>{
    const loginpage=new LoginPage(page);

    await loginpage.navigatetoLoginpage();
    await loginpage.login(loginData.validUser.username,loginData.validUser.password);
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard\/index')
})

//TC02:Invalid login
test('TC02 - Verify Invalid Login',async({page})=>{
    const loginpage=new LoginPage(page);

    await loginpage.login(loginData.invalidUser.username,loginData.invalidUser.password);
    await expect(loginpage.errorMessage).toHaveText('Invalid credentials');
    await expect(loginpage.username).toBeVisible();
    await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login$/);
})

//TC03:Empty username validation
test('TC03 - Verify Empty Username Validation',async({page})=>{
    const loginpage=new LoginPage(page);

    await loginpage.login(loginData.emptyUsername.username,loginData.emptyUsername.password);
    await expect(loginpage.usernameRequiredMessage).toHaveText('Required');
    await expect(loginpage.username).toBeVisible();
    await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login$/);
    await expect(page).not.toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
})

//TC04:Empty password validation
test('TC04 - Verify Empty Password Validation',async({page})=>{
    const loginpage=new LoginPage(page);

    await loginpage.login(loginData.emptyPassword.username,loginData.emptyPassword.password);
    await expect(loginpage.passwordRequiredMessage).toHaveText('Required');
    await expect(loginpage.password).toBeVisible();
    await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login$/);
    await expect(page).not.toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
})