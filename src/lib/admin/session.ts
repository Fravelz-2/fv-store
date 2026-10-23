import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

import {
  ADMIN_SESSION_COOKIE,
  getAdminSecret,
  isAdminConfigured,
} from "@/lib/admin/config";

function hashSecret(secret: string): string {
  return createHash("sha256").update(secret).digest("hex");
}

export function createAdminSessionToken(secret: string): string {
  return hashSecret(`admin:${secret}`);
}

export function verifyAdminSecret(candidate: string): boolean {
  const secret = getAdminSecret();
  if (!secret) return false;

  const expected = secret.trim();
  const provided = candidate.trim();
  if (expected.length !== provided.length) return false;

  try {
    return timingSafeEqual(
      Buffer.from(expected, "utf8"),
      Buffer.from(provided, "utf8"),
    );
  } catch {
    return false;
  }
}

export async function isAdminSession(): Promise<boolean> {
  if (!isAdminConfigured()) return false;

  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const secret = getAdminSecret();
  if (!session || !secret) return false;

  const expected = createAdminSessionToken(secret);

  try {
    return timingSafeEqual(
      Buffer.from(expected, "utf8"),
      Buffer.from(session, "utf8"),
    );
  } catch {
    return false;
  }
}
