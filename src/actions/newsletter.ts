"use server";

import { z } from "zod";

const schema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export interface ActionResult {
  ok: boolean;
  message: string;
}

export async function subscribeToNewsletter(email: string): Promise<ActionResult> {
  const parsed = schema.safeParse({ email });
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }

  // Simulate persistence / ESP call. Swap for your provider (Klaviyo, etc.).
  await new Promise((r) => setTimeout(r, 600));

  return {
    ok: true,
    message: "Welcome to the atelier. Look out for our first letter.",
  };
}
