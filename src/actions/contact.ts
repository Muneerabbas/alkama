"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(2, "Please add a subject."),
  message: z.string().min(10, "Please tell us a little more."),
});

export type ContactInput = z.infer<typeof schema>;

export interface ContactResult {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactInput, string>>;
}

export async function sendContactMessage(input: ContactInput): Promise<ContactResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[issue.path[0] as string] = issue.message;
    }
    return { ok: false, message: "Please correct the highlighted fields.", fieldErrors };
  }

  // Simulate sending to your CRM / inbox.
  await new Promise((r) => setTimeout(r, 700));

  return {
    ok: true,
    message: "Thank you — a member of our atelier will respond within one business day.",
  };
}
