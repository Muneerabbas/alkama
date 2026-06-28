"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import { subscribeToNewsletter } from "@/actions/newsletter";
import { cn } from "@/lib/utils";

const schema = z.object({ email: z.string().email("Enter a valid email") });
type FormValues = z.infer<typeof schema>;

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      const res = await subscribeToNewsletter(values.email);
      if (res.ok) {
        setDone(res.message);
        reset();
      }
    });
  };

  if (done) {
    return (
      <p className="flex items-center gap-2 text-sm text-forest">
        <Check className="h-4 w-4" /> {done}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div
        className={cn(
          "flex items-center border-b pb-2",
          variant === "dark" ? "border-white/30" : "border-foreground/30",
        )}
      >
        <input
          {...register("email")}
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
          className={cn(
            "w-full bg-transparent text-sm outline-none placeholder:text-muted",
            variant === "dark" && "text-white placeholder:text-white/50",
          )}
        />
        <button
          type="submit"
          disabled={pending}
          aria-label="Subscribe"
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center transition-opacity hover:opacity-60 disabled:opacity-40",
            variant === "dark" && "text-white",
          )}
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email.message}</p>}
    </form>
  );
}
