const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/Loginpage');
const { PIMPage } = require('../Pages/PIMPage');

const loginData = require('../Test_Data/Login.json');
const pimData = require('../Test_Data/PIM.json');

test('TC05 - Verify PIM Employee Management E2E Flow', async ({ page }, testInfo) => {

    // Overall E2E test timeout
    test.setTimeout(120000);

    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    // STEP 1: LOGIN
    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    await expect(pimPage.dashboardHeading).toBeVisible({
        timeout: 15000
    });

    await testInfo.attach('01_LoginSuccessful.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await testInfo.attach('02_Dashboard.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 2: NAVIGATE TO PIM
    await pimPage.navigateToPIM();

    // Verify PIM URL first
    await expect(page).toHaveURL(
        /\/pim\/viewEmployeeList/,
        { timeout: 15000 }
    );

    // Verify PIM heading
    await expect(pimPage.pimHeading).toBeVisible({
        timeout: 15000
    });

    await testInfo.attach('03_PIMPage.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 3: ADD EMPLOYEE
    await pimPage.openAddEmployee();

    await expect(pimPage.addEmployeeHeading).toBeVisible({
        timeout: 15000
    });

    await testInfo.attach('04_AddEmployee.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 4: ENTER EMPLOYEE DETAILS
    await pimPage.enterEmployeeDetails(
        pimData.employee.firstName,
        pimData.employee.middleName,
        pimData.employee.lastName
    );

    const employeeId = await pimPage.getEmployeeId();

    // STEP 5: SAVE EMPLOYEE
    await pimPage.saveEmployee();

    // Verify Personal Details URL first
    await expect(page).toHaveURL(
        /\/pim\/viewPersonalDetails\/empNumber\/\d+/,
        { timeout: 15000 }
    );

    // Verify Personal Details heading
    await expect(pimPage.personalDetailsHeading).toBeVisible({
        timeout: 15000
    });

    await testInfo.attach('05_EmployeeCreated.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 6: SEARCH EMPLOYEE
    await pimPage.openEmployeeList();

    await expect(page).toHaveURL(
        /\/pim\/viewEmployeeList/,
        { timeout: 15000 }
    );

    await pimPage.searchEmployeeById(employeeId);

    await expect(pimPage.employeeRow(employeeId))
        .toContainText(employeeId);

    await expect(pimPage.employeeRow(employeeId))
        .toContainText(pimData.employee.firstName);

    await expect(pimPage.employeeRow(employeeId))
        .toContainText(pimData.employee.lastName);

    await testInfo.attach('06_EmployeeSearch.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 7: VERIFY EMPLOYEE DETAILS
    await pimPage.openEmployeeRecord(employeeId);

    await expect(page).toHaveURL(
        /\/pim\/viewPersonalDetails\/empNumber\/\d+/,
        { timeout: 15000 }
    );

    await expect(pimPage.personalDetailsHeading).toBeVisible({
        timeout: 15000
    });

    await expect(pimPage.firstName)
        .toHaveValue(pimData.employee.firstName);

    await expect(pimPage.lastName)
        .toHaveValue(pimData.employee.lastName);

    await testInfo.attach('07_EmployeeDetails.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    // STEP 8: LOGOUT
    await pimPage.logout();

    await expect(loginPage.username).toBeVisible({
        timeout: 15000
    });

    await expect(page).toHaveURL(
        /\/web\/index\.php\/auth\/login$/,
        { timeout: 15000 }
    );

    await testInfo.attach('08_Logout.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

});