import { expect, type APIRequestContext } from "@playwright/test";
import { uniqueEmployeeId } from "../utils/data";

const EMPLOYEES_URL = "/web/index.php/api/v2/pim/employees";

export class EmployeeApi {
  constructor(private request: APIRequestContext) {}

  async createEmployee(
    firstName: string,
    lastName: string,
    employeeId: string = uniqueEmployeeId(),
  ): Promise<number> {
    //console.log("createEmployee:", { firstName, lastName, employeeId });
    const response = await this.request.post(EMPLOYEES_URL, {
      data: {
        firstName,
        middleName: "",
        lastName,
        employeeId,
        empPicture: null,
      },
    });
    expect(
      response.ok(),
      `Tạo nhân viên thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
    const body = await response.json();
    return body.data.empNumber;
  }
  async delete(empNumbers: number[]) {
    const response = await this.request.delete(EMPLOYEES_URL, {
      data: { ids: empNumbers },
    });
    if (!response.ok()) {
      throw new Error(
        `Xóa nhân viên thất bại: ${response.status()} ${await response.text()}`,
      );
    }
  }
}
