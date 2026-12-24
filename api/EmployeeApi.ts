import { JobTitleApi } from "./JobTitleApi";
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
  async setEmploymentStatus(empNumber: number, statusId: number) {
    const response = await this.request.put(
      `${EMPLOYEES_URL}/${empNumber}/job-details`,
      {
        data: {
          joinedDate: null,
          empStatusId: statusId,
        },
      },
    );
    expect(
      response.ok(),
      `Gán status thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
  }
  async setJobTitle(empNumber: number, jobTitleId: number) {
    const response = await this.request.put(
      `${EMPLOYEES_URL}/${empNumber}/job-details`,
      {
        data: {
          joinedDate: null,
          jobTitleId,
        },
      },
    );
    expect(
      response.ok(),
      `Gán Job Title thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
  }
  async terminateEmployee(empNumber: number) {
    const today = new Date().toISOString().slice(0, 10);

    const response = await this.request.post(
      `${EMPLOYEES_URL}/${empNumber}/terminations`,
      {
        data: {
          date: today,
          note: null,
          terminationReasonId: 10,
        },
      },
    );
    expect(
      response.ok(),
      `Cho nghỉ việc thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
  }
}
