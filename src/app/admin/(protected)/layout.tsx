import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { Sidebar } from "@/components/admin/sidebar";

// Admin is always dynamic (session-dependent).
export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Defence in depth: middleware already guards, but verify on the server too.
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-dvh bg-background text-foreground lg:flex-row flex-col">
      <Sidebar admin={{ email: session.email, role: session.role }} />
      <div className="flex-1">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">{children}</div>
      </div>
    </div>
  );
}
