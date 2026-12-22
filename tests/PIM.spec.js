const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/Loginpage');
const { PIMPage } = require('../Pages/PIMPage');
const loginData = require('../Test_Data/Login.json');
const pimData = require('../Test_Data/PIM.json');

test('TC05 - Verify PIM Employee Management E2E Flow', async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    await loginPage.login(loginData.validUser.username, loginData.validUser.password);
    await expect(pimPage.dashboardHeading).toBeVisible();
    await testInfo.attach('01_LoginSuccessful.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });
    await testInfo.attach('02_Dashboard.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.navigateToPIM();
    await expect(pimPage.pimHeading).toBeVisible();
    await testInfo.attach('03_PIMPage.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.openAddEmployee();
    await expect(pimPage.addEmployeeHeading).toBeVisible();
    await testInfo.attach('04_AddEmployee.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.enterEmployeeDetails(
        pimData.employee.firstName,
        pimData.employee.middleName,
        pimData.employee.lastName
    );
    const employeeId = await pimPage.getEmployeeId();

    await pimPage.saveEmployee();
    await expect(pimPage.personalDetailsHeading).toBeVisible();
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    await testInfo.attach('05_EmployeeCreated.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.openEmployeeList();
    await pimPage.searchEmployeeById(employeeId);
    await expect(pimPage.employeeRow(employeeId)).toContainText(employeeId);
    await expect(pimPage.employeeRow(employeeId)).toContainText(pimData.employee.firstName);
    await expect(pimPage.employeeRow(employeeId)).toContainText(pimData.employee.lastName);
    await testInfo.attach('06_EmployeeSearch.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.openEmployeeRecord(employeeId);
    await expect(pimPage.personalDetailsHeading).toBeVisible();
    await expect(pimPage.firstName).toHaveValue(pimData.employee.firstName);
    await expect(pimPage.lastName).toHaveValue(pimData.employee.lastName);
    await testInfo.attach('07_EmployeeDetails.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });

    await pimPage.logout();
    await expect(loginPage.username).toBeVisible();
    await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login$/);
    await testInfo.attach('08_Logout.png', {
        body: await page.screenshot(),
        contentType: 'image/png'
    });
});
