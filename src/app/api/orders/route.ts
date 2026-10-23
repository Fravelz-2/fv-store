import { NextResponse } from "next/server";
import { z } from "zod";

import { getClientIp, isRateLimited } from "@/lib/api/rate-limit";
import {
  isFirebaseAdminConfigured,
  isFirebaseConfigured,
} from "@/lib/firebase/config";
import { getRequestUser } from "@/lib/firebase/server-auth";
import { createStoreOrder } from "@/lib/orders/repository";
import { getProducts } from "@/lib/products/repository";
import { resolveProductImageUrl } from "@/lib/products/resolve-image";
import { getDepartmentName } from "@/lib/shipping/colombia";
import type { Product } from "@/types/product";
import type { StoreOrderLine } from "@/types/order";

const MAX_QUANTITY_PER_LINE = 10;

function getAvailableStock(product: Product, size?: string): number {
  if (size) {
    const sizeEntry = product.sizes?.find((entry) => entry.label === size);
    if (typeof sizeEntry?.stock === "number") return sizeEntry.stock;
  }

  return MAX_QUANTITY_PER_LINE;
}

function buildSizeNotes(
  lines: Array<{ productId: string; quantity: number; size?: string }>,
  productMap: Map<string, Product>,
): string {
  const parts: string[] = [];

  for (const line of lines) {
    if (!line.size) continue;
    const product = productMap.get(line.productId);
    const title = product?.title ?? line.productId;
    parts.push(`${title}: talla ${line.size} × ${line.quantity}`);
  }

  return parts.join("; ");
}

const lineSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(MAX_QUANTITY_PER_LINE),
  size: z.string().min(1).optional(),
});

const orderSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(7),
  email: z.union([z.email(), z.literal("")]).optional(),
  departmentCode: z.string().min(1),
  city: z.string().min(1),
  address: z.string().min(5),
  neighborhood: z.string().optional(),
  notes: z.string().optional(),
  shippingAmount: z.number().nonnegative().optional(),
  paymentMethod: z.enum(["mercadopago"]).default("mercadopago"),
  lines: z.array(lineSchema).min(1),
  acceptTerms: z.literal(true),
});

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(`store-orders:${clientIp}`)) {
    return NextResponse.json(
      { error: "Demasiados intentos. Espera un momento e inténtalo de nuevo." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const authUser = isFirebaseConfigured()
    ? await getRequestUser(request)
    : null;
  const products = await getProducts();
  const productMap = new Map(products.map((product) => [product.id, product]));

  const storeLines: StoreOrderLine[] = [];
  let subtotal = 0;

  for (const line of data.lines) {
    const product = productMap.get(line.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Producto no disponible: ${line.productId}` },
        { status: 400 },
      );
    }

    if (!product.inStock) {
      return NextResponse.json(
        { error: `Sin stock: ${product.title}` },
        { status: 400 },
      );
    }

    if (product.sizes?.length && !line.size) {
      return NextResponse.json(
        { error: `Selecciona una talla para ${product.title}` },
        { status: 400 },
      );
    }

    if (
      line.size &&
      product.sizes?.length &&
      !product.sizes.some((entry) => entry.label === line.size)
    ) {
      return NextResponse.json(
        { error: `Talla no disponible para ${product.title}` },
        { status: 400 },
      );
    }

    const availableStock = getAvailableStock(product, line.size);
    if (line.quantity > availableStock) {
      return NextResponse.json(
        { error: `Cantidad no disponible para ${product.title}` },
        { status: 400 },
      );
    }

    const unitPrice = product.price;
    subtotal += unitPrice * line.quantity;

    storeLines.push({
      productId: product.id,
      title: line.size
        ? `${product.title} — Talla ${line.size}`
        : product.title,
      quantity: line.quantity,
      unitPrice,
      currency: product.currency,
      size: line.size,
      imageUrl: product.images?.[0]
        ? resolveProductImageUrl(product.images[0])
        : undefined,
    });
  }

  const departmentName =
    getDepartmentName(data.departmentCode) ?? data.departmentCode;
  const shippingAmount = data.shippingAmount ?? 0;
  const total = subtotal + shippingAmount;
  const shopOrderId = authUser
    ? `fv-${authUser.uid.slice(0, 8)}-${Date.now()}`
    : `fv-${Date.now()}`;
  const sizeNotes = buildSizeNotes(data.lines, productMap);
  const orderNotes = [data.notes, sizeNotes].filter(Boolean).join("\n\n");
  const uid = authUser?.uid ?? "guest";

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Firebase no configurado. No se puede registrar el pedido en la tienda.",
      },
      { status: 503 },
    );
  }

  try {
    const storeOrderId = await createStoreOrder({
      uid,
      shopOrderId,
      status: "pending_confirmation",
      paymentMethod: data.paymentMethod,
      paymentStatus: "pending",
      lines: storeLines,
      shipping: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email || authUser?.email || undefined,
        departmentCode: data.departmentCode,
        departmentName,
        city: data.city,
        address: data.address,
        neighborhood: data.neighborhood,
      },
      subtotal,
      shippingAmount,
      total,
      currency: storeLines[0]?.currency ?? "COP",
      notes: orderNotes || data.notes,
    });

    return NextResponse.json({
      ok: true,
      shopOrderId,
      storeOrderId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "No se pudo crear el pedido";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
