import { NextResponse } from "next/server";

import { getProducts } from "@/lib/products/repository";
import { toPublicProducts } from "@/lib/products/public-product";

export const revalidate = 300;

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products: toPublicProducts(products) });
}
