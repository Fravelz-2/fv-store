import { NextResponse } from "next/server";
import { z } from "zod";

import { estimateShippingAmount } from "@/lib/shipping/colombia";

const quoteSchema = z.object({
  departmentCode: z.string().min(1),
  city: z.string().min(1),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  return NextResponse.json({
    estimated: true,
    amount: estimateShippingAmount(parsed.data.departmentCode),
    currency: "COP",
    source: "local",
    message: "Valor estimado de envío nacional.",
  });
}
