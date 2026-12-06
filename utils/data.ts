export function uniqueEmployeeId(): string {
  return Math.floor(Math.random() * 1_000_000_000).toString();
}
export function getEmpNumberFromUrl(url: string): number {
  return Number(url.split('/').pop());
}