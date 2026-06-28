"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { Search, Plus, Pencil, Trash2, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "./confirm-dialog";
import { deleteProductAction } from "@/actions/admin-products";
import { formatPrice } from "@/lib/utils";
import type { AdminProduct, Paginated } from "@/types/admin";

const col = createColumnHelper<AdminProduct>();

export function ProductsTable({
  data,
  query,
  status,
}: {
  data: Paginated<AdminProduct>;
  query: string;
  status: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [search, setSearch] = useState(query);
  const [target, setTarget] = useState<AdminProduct | null>(null);
  const [pending, startTransition] = useTransition();

  const setParam = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    if (!("page" in patch)) next.set("page", "1");
    router.push(`/admin/products?${next.toString()}`);
  };

  const onDelete = () => {
    if (!target) return;
    startTransition(async () => {
      const res = await deleteProductAction(target.id);
      if (res.ok) toast.success(`“${target.name}” deleted.`);
      else toast.error(res.error ?? "Delete failed.");
      setTarget(null);
      router.refresh();
    });
  };

  const columns = [
    col.accessor("name", {
      header: "Product",
      cell: (c) => (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.row.original.thumbnail} alt="" className="h-11 w-11 rounded object-cover" />
          <div className="min-w-0">
            <p className="truncate font-medium">{c.getValue()}</p>
            <p className="text-xs text-muted">{c.row.original.sku || c.row.original.slug}</p>
          </div>
        </div>
      ),
    }),
    col.accessor("category", { header: "Category", cell: (c) => <span className="capitalize">{c.getValue().replace(/-/g, " ")}</span> }),
    col.accessor("price", { header: "Price", cell: (c) => <span className="tabular-nums">{formatPrice(c.getValue())}</span> }),
    col.accessor("stock", {
      header: "Stock",
      cell: (c) => {
        const p = c.row.original;
        const low = p.stock <= p.lowStockAlert;
        return (
          <span className={`tabular-nums ${low ? "text-amber-600" : ""}`}>
            {p.stock}
            {low && " ⚠"}
          </span>
        );
      },
    }),
    col.display({
      id: "flags",
      header: "Flags",
      cell: (c) => {
        const p = c.row.original;
        return (
          <div className="flex gap-1">
            {p.featured && <Star className="h-3.5 w-3.5 fill-gold text-gold" />}
            {p.bestSeller && <Badge>Best</Badge>}
            {p.newArrival && <Badge>New</Badge>}
          </div>
        );
      },
    }),
    col.accessor("status", {
      header: "Status",
      cell: (c) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wide ${
            c.getValue() === "published" ? "bg-forest/10 text-forest" : "bg-surface-muted text-muted"
          }`}
        >
          {c.getValue()}
        </span>
      ),
    }),
    col.display({
      id: "actions",
      header: "",
      cell: (c) => (
        <div className="flex justify-end gap-1">
          <Link
            href={`/admin/products/${c.row.original.id}`}
            className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-surface-muted hover:text-foreground"
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setTarget(c.row.original)}
            className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-red-50 hover:text-red-600"
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    }),
  ];

  const table = useReactTable({ data: data.items, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl">Products</h1>
          <p className="mt-1 text-sm text-muted">{data.total} total</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-background hover:bg-walnut"
        >
          <Plus className="h-4 w-4" /> New product
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setParam({ q: search || null });
          }}
          className="relative flex-1 min-w-56"
        >
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU, slug…"
            className="w-full border border-border bg-surface py-2.5 pl-9 pr-3 text-sm outline-none focus:border-gold"
          />
        </form>
        <select
          value={status}
          onChange={(e) => setParam({ status: e.target.value === "all" ? null : e.target.value })}
          className="border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-gold"
        >
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {data.items.length === 0 ? (
          <div className="grid place-items-center gap-3 py-20 text-center">
            <p className="font-serif text-xl">No products found</p>
            <p className="text-sm text-muted">Try a different search, or create a new product.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted/50">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => (
                    <th key={h.id} className="px-4 py-3 text-left text-xs uppercase tracking-wide text-muted">
                      {flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-border">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-surface-muted/40">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {data.pages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">
            Page {data.page} of {data.pages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={data.page <= 1}
              onClick={() => setParam({ page: String(data.page - 1) })}
              className="flex items-center gap-1 border border-border px-3 py-2 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <button
              disabled={data.page >= data.pages}
              onClick={() => setParam({ page: String(data.page + 1) })}
              className="flex items-center gap-1 border border-border px-3 py-2 disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!target}
        title="Delete product?"
        description={`“${target?.name}” will be permanently removed. This cannot be undone.`}
        pending={pending}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-surface-muted px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wide text-muted">
      {children}
    </span>
  );
}
