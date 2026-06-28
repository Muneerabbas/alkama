"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { Admin } from "@/models/Admin";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/schemas/auth";

export interface LoginState {
  error?: string;
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // --- Rate limit by client IP (5 attempts / minute) ---
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    hdrs.get("x-real-ip") ||
    "local";
  const limit = rateLimit(`login:${ip}`, 5, 60_000);
  if (!limit.success) {
    return { error: "Too many attempts. Please wait a minute and try again." };
  }

  // --- Validate input ---
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  // --- Verify credentials ---
  await connectDB();
  const admin = await Admin.findOne({ email: parsed.data.email.toLowerCase() }).select(
    "+passwordHash",
  );
  // Constant-ish failure message — never reveal which field was wrong.
  if (!admin) {
    return { error: "Invalid email or password." };
  }
  const ok = await verifyPassword(parsed.data.password, admin.passwordHash);
  if (!ok) {
    return { error: "Invalid email or password." };
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  await createSession({
    id: String(admin._id),
    email: admin.email,
    role: admin.role,
  });

  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
