import { type APIRequestContext, expect } from "@playwright/test";

const STATUSES_URL = "/web/index.php/api/v2/admin/employment-statuses";

export class EmploymentStatusApi {
  constructor(private readonly request: APIRequestContext) {}

  async createEmploymentStatus(name: string): Promise<number> {
    const response = await this.request.post(STATUSES_URL, {
      data: {
        name,
      },
    });
    expect(
      response.ok(),
      `Tạo status thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
    const body = await response.json();
    return body.data.id;
  }
  async deleteEmploymentStatuses(ids: number[]) {
    const response = await this.request.delete(STATUSES_URL, {
      data: { ids },
    });
    expect(
      response.ok(),
      `Xóa status thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
  }
}
