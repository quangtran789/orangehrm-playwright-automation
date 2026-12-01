const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;


export interface LoginCase {
    id: string;
    description: string;
    username: string;
    password: string;
}

export interface RequiredCase {
    id: string;
    description: string;
    username: string;
    password: string;
    expectedCount: number;
}
export const invalidLoginCases: LoginCase[] = [
    { id: 'TC02', description: 'sai mật khẩu',                           username: ADMIN_USERNAME,  password: 'WrongPassword' },
    { id: 'TC04', description: 'sai username',                           username: 'wrongusername', password: ADMIN_PASSWORD },
    { id: 'TC05', description: 'sai cả username và password',            username: 'wrongusername', password: 'WrongPassword' },
    { id: 'TC08', description: 'mật khẩu viết thường toàn bộ',           username: ADMIN_USERNAME,  password: ADMIN_PASSWORD.toLowerCase() },
    { id: 'TC28', description: 'mật khẩu viết hoa toàn bộ',              username: ADMIN_USERNAME,  password: ADMIN_PASSWORD.toUpperCase() },
    { id: 'TC11', description: 'mật khẩu có khoảng trắng ở đầu và cuối', username: ADMIN_USERNAME,  password: ` ${ADMIN_PASSWORD} ` },
    { id: 'TC18', description: 'mật khẩu có khoảng trắng ở giữa',        username: ADMIN_USERNAME,  password: 'Admin @1234' },
    { id: 'TC12', description: 'username có ký tự đặc biệt',             username: 'Adm!n',         password: ADMIN_PASSWORD },
    { id: 'TC17', description: 'username có khoảng trắng ở giữa',        username: 'Ad min',        password: ADMIN_PASSWORD },
    { id: 'TC22', description: 'SQL Injection ở username',               username: "' OR '1'='1",   password: ADMIN_PASSWORD },
    { id: 'TC27', description: 'username rất dài (1000 ký tự)', username: 'a'.repeat(1000), password: ADMIN_PASSWORD },
    { id: 'TC33', description: 'password rất dài (1000 ký tự)', username: ADMIN_USERNAME,   password: 'a'.repeat(1000) },
];

export const requiredFieldCases: RequiredCase[]=[
    { id: 'TC03', description: 'để trống cả username và password', username: '', password: '', expectedCount: 2 },
    { id: 'TC06', description: 'để trống username', username: '', password: ADMIN_PASSWORD, expectedCount: 1 },
    { id: 'TC07', description: 'để trống password', username: ADMIN_USERNAME, password: '', expectedCount: 1 },
];
 