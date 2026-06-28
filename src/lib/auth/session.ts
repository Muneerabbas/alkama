import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { signSession, verifySession, SESSION_COOKIE, type SessionPayload } from "./jwt";

const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/** Issue an HTTP-only session cookie for the given admin. */
export async function createSession(admin: { id: string; email: string; role: string }) {
  const token = await signSession({ sub: admin.id, email: admin.email, role: admin.role });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Read + verify the current admin session. Cached per request. */
export const getSession = cache(async (): Promise<SessionPayload | null> => {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
});

/** Throws-free guard for server actions / route handlers. */
export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}
