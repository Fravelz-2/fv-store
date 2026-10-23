import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";

import { FIREBASE_SESSION_COOKIE } from "@/lib/firebase/config";
import { getAdminAuth } from "@/lib/firebase/admin";
import { isFirebaseAdminConfigured } from "@/lib/firebase/config";

export async function getSessionUser(): Promise<DecodedIdToken | null> {
  if (!isFirebaseAdminConfigured()) return null;

  const cookieStore = await cookies();
  const session = cookieStore.get(FIREBASE_SESSION_COOKIE)?.value;
  if (!session) return null;

  try {
    return await getAdminAuth().verifySessionCookie(session, true);
  } catch {
    return null;
  }
}

async function verifyBearerToken(
  request: Request,
): Promise<DecodedIdToken | null> {
  if (!isFirebaseAdminConfigured()) return null;

  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice("Bearer ".length).trim();
  if (!token) return null;

  try {
    return await getAdminAuth().verifyIdToken(token);
  } catch {
    return null;
  }
}

export async function getRequestUser(
  request: Request,
): Promise<DecodedIdToken | null> {
  return (await getSessionUser()) ?? (await verifyBearerToken(request));
}
