import { NextResponse } from "next/server";
import { z } from "zod";

import { fetchServerCart, saveServerCart } from "@/lib/cart/server";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getRequestUser } from "@/lib/firebase/server-auth";

const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(99),
  size: z.string().min(1).optional(),
});

const cartBodySchema = z.object({
  items: z.array(cartItemSchema),
});

export async function GET(request: Request) {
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

  try {
    const items = await fetchServerCart(user.uid);
    return NextResponse.json({ items });
  } catch (error) {
    console.error("Failed to load cloud cart:", error);
    return NextResponse.json(
      { error: "No se pudo cargar el carrito." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = cartBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  try {
    await saveServerCart(user.uid, parsed.data.items);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to save cloud cart:", error);
    return NextResponse.json(
      { error: "No se pudo guardar el carrito." },
      { status: 500 },
    );
  }
}
