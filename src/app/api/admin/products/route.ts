import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth/session";
import { listProducts, createProduct, slugExists } from "@/services/admin-products";
import { productSchema } from "@/schemas/product";

export const runtime = "nodejs";

// GET /api/admin/products?page=&perPage=&q=&status=&category=
export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  const sp = req.nextUrl.searchParams;
  const data = await listProducts({
    page: Number(sp.get("page") ?? "1") || 1,
    perPage: Number(sp.get("perPage") ?? "10") || 10,
    search: sp.get("q") ?? undefined,
    status: (sp.get("status") as "draft" | "published" | "all") ?? "all",
    category: sp.get("category") ?? undefined,
  });
  return NextResponse.json(data);
}

// POST /api/admin/products
export async function POST(req: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }
  if (await slugExists(parsed.data.slug)) {
    return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
  }
  const created = await createProduct(parsed.data);
  return NextResponse.json(created, { status: 201 });
}
