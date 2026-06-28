import bcrypt from "bcryptjs";

// Note: bcryptjs (pure JS) is used instead of the native `bcrypt` module so the
// project builds cleanly on any Node version without a compile step. Hashes are
// fully compatible with the bcrypt format.

const SALT_ROUNDS = 12;

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
