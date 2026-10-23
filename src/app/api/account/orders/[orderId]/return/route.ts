import { NextResponse } from "next/server";
import { z } from "zod";

import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getRequestUser } from "@/lib/firebase/server-auth";
import {
  getStoreOrderForUser,
  requestOrderReturn,
} from "@/lib/orders/repository";
import { canRequestReturn } from "@/lib/orders/status";

const bodySchema = z.object({
  reason: z.string().min(10).max(500),
});

type RouteContext = {
  params: Promise<{ orderId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      { error: "Firebase no configurado" },
      { status: 503 },
    );
  }

  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { orderId } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Describe el motivo de la devolución (mínimo 10 caracteres)." },
      { status: 400 },
    );
  }

  const existing = await getStoreOrderForUser(orderId, user.uid);
  if (!existing) {
    return NextResponse.json(
      { error: "Pedido no encontrado" },
      { status: 404 },
    );
  }

  if (!canRequestReturn(existing.status)) {
    return NextResponse.json(
      { error: "Este pedido no admite devolución en su estado actual." },
      { status: 400 },
    );
  }

  const updated = await requestOrderReturn(
    orderId,
    user.uid,
    parsed.data.reason,
  );

  return NextResponse.json({ order: updated });
}
