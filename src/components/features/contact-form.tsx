"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { sendContactMessage } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(2, "Please add a subject."),
  message: z.string().min(10, "Please tell us a little more."),
});
type FormValues = z.infer<typeof schema>;

const fieldClass =
  "w-full border-b border-foreground/25 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-gold";

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: FormValues) =>
    startTransition(async () => {
      const res = await sendContactMessage(values);
      if (res.ok) {
        setDone(res.message);
        reset();
      }
    });

  if (done) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-surface-muted/40 p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-white">
          <Check className="h-6 w-6" />
        </span>
        <p className="font-serif text-2xl">Message received</p>
        <p className="text-sm text-muted">{done}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} placeholder="Your name" className={fieldClass} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} type="email" placeholder="you@email.com" className={fieldClass} />
        </Field>
      </div>
      <Field label="Subject" error={errors.subject?.message}>
        <input {...register("subject")} placeholder="How can we help?" className={fieldClass} />
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell us about your enquiry…"
          className={cn(fieldClass, "resize-none")}
        />
      </Field>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow">{label}</span>
      <div className="mt-1">{children}</div>
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
