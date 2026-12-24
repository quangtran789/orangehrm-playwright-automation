import { EmploymentStatusApi } from "./../api/EmploymentStatusApi";
import { EmployeeListPage } from "./../pages/EmployeeListPage";
import { test as base, type Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AddEmployeePage } from "../pages/AddEmployeePage";
import { PersonalDetailsPage } from "../pages/PersonalDetailsPage";
import { EmployeeApi } from "../api/EmployeeApi";
import { JobTitleApi } from "../api/JobTitleApi";

type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  addEmployeePage: AddEmployeePage;
  personalDetailsPage: PersonalDetailsPage;
  employeeListPage: EmployeeListPage;
  guestPage: Page;
  employeeApi: EmployeeApi;
  employeesToDelete: number[];
  employmentStatusApi: EmploymentStatusApi;
  statusesToDelete: number[];
  jobTitleApi: JobTitleApi;
  jobTitlesToDelete: number[];
};

export const test = base.extend<PageFixtures>({
  guestPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      baseURL: process.env.BASE_URL,
      storageState: { cookies: [], origins: [] },
    });
    const newPage = await context.newPage();
    await use(newPage);
    await context.close();
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },

  personalDetailsPage: async ({ page }, use) => {
    await use(new PersonalDetailsPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  employeeApi: async ({ page }, use) => {
    await use(new EmployeeApi(page.request));
  },
  employeesToDelete: async ({ employeeApi }, use) => {
    const empNumbers: number[] = [];
    await use(empNumbers);
    if (empNumbers.length > 0) {
      await employeeApi.delete(empNumbers);
    }
  },

  employmentStatusApi: async ({ page }, use) => {
    await use(new EmploymentStatusApi(page.request));
  },

  statusesToDelete: async ({ employmentStatusApi }, use) => {
    const ids: number[] = [];
    await use(ids);
    if (ids.length > 0) {
      await employmentStatusApi.deleteEmploymentStatuses(ids);
    }
  },
  jobTitleApi: async({page}, use)=>{
    await use(new JobTitleApi(page.request));
  },
  jobTitlesToDelete: async ({jobTitleApi}, use)=>{
    const ids: number[] = [];
    await use(ids);
    if(ids.length>0){
      await jobTitleApi.deleteJobTitles(ids);
    }
  },
});

export { expect } from "@playwright/test";
