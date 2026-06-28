import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-dvh place-items-center bg-surface-muted/40 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="font-serif text-3xl uppercase tracking-[0.28em]">{siteConfig.name}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.32em] text-muted">Atelier Admin</p>
        </div>
        <div className="border border-border bg-surface p-8 shadow-sm">
          <h1 className="font-serif text-2xl">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage your store.</p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-muted">
          Demo · admin@example.com / ChangeMe123!
        </p>
      </div>
    </div>
  );
}
