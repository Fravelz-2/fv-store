import type { StaticImageData } from "next/image";

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

export type ProductSize = {
  label: string;
  inStock?: boolean;
  stock?: number;
};

export type ProductImage = string | StaticImageData;

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  currency: string;
  categoryId: string;
  featured: boolean;
  inStock: boolean;
  tags: string[];
  images?: ProductImage[];
  /** Parallel alts for `images` (Camino A a11y). */
  imageAlts?: string[];
  sizes?: ProductSize[];
  compareAtPrice?: number;
  salePrice?: number;
};

export type CartItem = {
  productId: string;
  quantity: number;
  size?: string;
};
