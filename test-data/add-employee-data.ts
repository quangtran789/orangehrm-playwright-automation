export interface RequiredNameCase {
  id: string;
  description: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  expectedCount: number;
}
export interface MaxLengthCase {
  id: string;
  description: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  employeeId?: string;
  expectedError: string;
}

export const requiredNameCases: RequiredNameCase[] = [
  {
    id: "PIM03",
    description: "để trống First Name và Last Name",
    firstName: "",
    lastName: "",
    expectedCount: 2,
  },
  {
    id: "PIM13",
    description: "chỉ để trống First Name",
    firstName: "",
    lastName: "Tester",
    expectedCount: 1,
  },
  {
    id: "PIM14",
    description: "chỉ để trống Last Name",
    firstName: "Auto",
    lastName: "",
    expectedCount: 1,
  },
  {
    id: "PIM20",
    description: "First Name và Last Name chỉ có khoảng trắng",
    firstName: "   ",
    lastName: "   ",
    expectedCount: 2,
  },
];

export const maxLengthCases: MaxLengthCase[] = [
  {
    id: "PIM15",
    description: "First Name vượt 30 ký tự",
    firstName: "a".repeat(31),
    lastName: "Tester",
    expectedError: "Should not exceed 30 characters",
  },
  {
    id: "PIM16",
    description: "Middle Name vượt 30 ký tự",
    firstName: "Auto",
    middleName: "a".repeat(31),
    lastName: "Tester",
    expectedError: "Should not exceed 30 characters",
  },
  {
    id: "PIM17",
    description: "Last Name vượt 30 ký tự",
    firstName: "Auto",
    lastName: "a".repeat(31),
    expectedError: "Should not exceed 30 characters",
  },
  {
    id: "PIM18",
    description: "Employee Id vượt 10 ký tự",
    firstName: "Auto",
    lastName: "Tester",
    employeeId: "1".repeat(11),
    expectedError: "Should not exceed 10 characters",
  },
];
