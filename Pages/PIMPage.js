class PIMPage {
    constructor(page) {
        this.page = page;

        this.dashboardHeading = page.locator("//h6[normalize-space()='Dashboard']");
        this.pimNavigation = page.locator("//a[@href='/web/index.php/pim/viewPimModule']");
        this.pimHeading = page.locator("//h6[normalize-space()='PIM']");
        this.employeeListTab = page.locator("//a[normalize-space()='Employee List']");
        this.addEmployeeTab = page.locator("//a[normalize-space()='Add Employee']");
        this.addEmployeeHeading = page.locator("//h6[normalize-space()='Add Employee']");
        this.firstName = page.locator("//input[@name='firstName']");
        this.middleName = page.locator("//input[@name='middleName']");
        this.lastName = page.locator("//input[@name='lastName']");
        this.employeeId = page.locator("//label[normalize-space()='Employee Id']/following::input[1]");
        this.saveButton = page.locator("//button[@type='submit' and normalize-space()='Save']");
        this.personalDetailsHeading = page.locator("//h6[normalize-space()='Personal Details']");
        this.employeeIdSearch = page.locator("//label[normalize-space()='Employee Id']/following::input[1]");
        this.searchButton = page.locator("//button[@type='submit' and normalize-space()='Search']");
        this.employeeTable = page.locator("//div[@role='table']");
        this.profileDropdown = page.locator("//p[contains(@class,'oxd-userdropdown-name')]/ancestor::li");
        this.logoutOption = page.locator("//a[@role='menuitem' and normalize-space()='Logout']");
    }

    async navigateToPIM() {
        await this.pimNavigation.click();
    }

    async openAddEmployee() {
        await this.addEmployeeTab.click();
    }

    async enterEmployeeDetails(firstName, middleName, lastName) {
        await this.firstName.fill(firstName);
        await this.middleName.fill(middleName);
        await this.lastName.fill(lastName);
    }

    async getEmployeeId() {
        return this.employeeId.inputValue();
    }

    async saveEmployee() {
        await this.saveButton.click();
    }

    async openEmployeeList() {
        await this.employeeListTab.click();
    }

    async searchEmployeeById(employeeId) {
        await this.employeeIdSearch.fill(employeeId);
        await this.searchButton.click();
    }

    employeeRow(employeeId) {
        return this.page.locator(`//div[@role='table']//div[@role='row'][.//*[normalize-space()='${employeeId}']]`);
    }

    async openEmployeeRecord(employeeId) {
        await this.employeeRow(employeeId).locator('button').first().click();
    }

    async logout() {
        await this.profileDropdown.click();
        await this.logoutOption.click();
    }
}

module.exports = { PIMPage };
