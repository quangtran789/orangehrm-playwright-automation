import { type APIRequestContext } from '@playwright/test';

const EMPLOYEES_URL = '/web/index.php/api/v2/pim/employees';

export class EmployeeApi{
    constructor(private request: APIRequestContext){}

    async delete( empNumbers: number[]){
        const response= await this.request.delete(EMPLOYEES_URL,{
            data: {ids: empNumbers},
        });
        if(!response.ok()){
            throw new Error(`Xóa nhân viên thất bại: ${response.status()} ${await response.text()}`);
        }
    }
}