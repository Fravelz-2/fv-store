import { NextResponse } from "next/server";

import {
  listCitiesByDepartment,
  listColombiaDepartments,
} from "@/lib/shipping/colombia";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const department = searchParams.get("department");

  if (department) {
    return NextResponse.json({
      department,
      cities: listCitiesByDepartment(department),
    });
  }

  return NextResponse.json({
    departments: listColombiaDepartments(),
  });
}
