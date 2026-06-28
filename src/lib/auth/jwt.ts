import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// jose is used (instead of jsonwebtoken) because it runs in the Edge runtime,
// which is required for verifying the session inside Next.js middleware.

export interface SessionPayload extends JWTPayload {
  sub: string; // admin id
  email: string;
  role: string;
}

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("Missing JWT_SECRET environment variable.");
  return new TextEncoder().encode(secret);
}

export async function signSession(payload: {
  sub: string;
  email: string;
  role: string;
}): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_EXPIRES_IN || "7d")
    .sign(getSecret());
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as SessionPayload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE = "alkama_session";
