import { NextResponse } from "next/server";

import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getRequestUser } from "@/lib/firebase/server-auth";
import { listStoreOrdersByUid } from "@/lib/orders/repository";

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
    const orders = await listStoreOrdersByUid(user.uid);
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Failed to list store orders:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar los pedidos." },
      { status: 500 },
    );
  }
}
