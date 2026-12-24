import { expect, type APIRequestContext } from "@playwright/test";

const JOBTITLES_URL = "/web/index.php/api/v2/admin/job-titles";

export class JobTitleApi {
  constructor(private readonly request: APIRequestContext) {}
  async createJobTitle(title: string): Promise<number> {
    const response = await this.request.post(JOBTITLES_URL, {
      data: {
        title,
        description: "",
        specification: null,
        note: "",
      },
    });
    expect(
      response.ok(),
      `Tạo Job Title thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
    const body = await response.json();
    return body.data.id;
  }
  async deleteJobTitles(ids: number[]) {
    const response = await this.request.delete(JOBTITLES_URL, {
      data: {
        ids,
      },
    });
    expect(
      response.ok(),
      `Xóa Job Title thất bại: ${response.status()} - ${await response.text()}`,
    ).toBeTruthy();
  }
}
