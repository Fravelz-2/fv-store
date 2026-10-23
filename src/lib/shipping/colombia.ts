import {
  colombiaCitiesByDepartment,
  colombiaDepartments,
  type ColombiaDepartment,
} from "@/data/colombia-places";

export function listColombiaDepartments(): ColombiaDepartment[] {
  return colombiaDepartments;
}

export function listCitiesByDepartment(departmentCode: string): string[] {
  return colombiaCitiesByDepartment[departmentCode] ?? [];
}

export function getDepartmentName(code: string): string | undefined {
  return colombiaDepartments.find((department) => department.code === code)
    ?.name;
}

export function estimateShippingAmount(departmentCode: string): number {
  const baseFreight = 15_000;
  const remoteSurcharge = ["AMZ", "GUA", "GUV", "VAU", "VIC", "PUT"].includes(
    departmentCode,
  )
    ? 8_000
    : 0;

  return baseFreight + remoteSurcharge;
}
