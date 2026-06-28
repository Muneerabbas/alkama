"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AnimatePresence, motion } from "motion/react";
import { ConfirmDialog } from "./confirm-dialog";
import { categorySchema, type CategoryInput } from "@/schemas/category";
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
} from "@/actions/admin-categories";
import { slugify } from "@/lib/utils";
import type { AdminCategory } from "@/types/admin";

const input =
  "w-full border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-gold";
const label = "block text-xs uppercase tracking-[0.16em] text-muted mb-1.5";

export function CategoriesManager({ categories }: { categories: AdminCategory[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<AdminCategory | null | "new">(null);
  const [target, setTarget] = useState<AdminCategory | null>(null);
  const [pending, startTransition] = useTransition();

  const onDelete = () => {
    if (!target) return;
    startTransition(async () => {
      const res = await deleteCategoryAction(target.id);
      if (res.ok) toast.success("Category deleted.");
      else toast.error(res.error ?? "Delete failed.");
      setTarget(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl">Categories</h1>
          <p className="mt-1 text-sm text-muted">{categories.length} total</p>
        </div>
        <button
          onClick={() => setEditing("new")}
          className="flex items-center gap-2 bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-background hover:bg-walnut"
        >
          <Plus className="h-4 w-4" /> New category
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface-muted/50 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Group</th>
              <th className="px-4 py-3 text-left">Products</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map((c) => (
              <tr key={c.id} className="hover:bg-surface-muted/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-10 w-10 rounded object-cover bg-surface-muted" />
                    <div>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-xs text-muted">/{c.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{c.group}</td>
                <td className="px-4 py-3 tabular-nums">{c.productCount ?? 0}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wide ${
                      c.isActive ? "bg-forest/10 text-forest" : "bg-surface-muted text-muted"
                    }`}
                  >
                    {c.isActive ? "Active" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => setEditing(c)}
                      className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-surface-muted hover:text-foreground"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setTarget(c)}
                      className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {editing && (
          <CategoryModal
            category={editing === "new" ? null : editing}
            onClose={() => setEditing(null)}
            onSaved={() => {
              setEditing(null);
              router.refresh();
            }}
          />
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={!!target}
        title="Delete category?"
        description={`“${target?.name}” will be removed. Products keep their category slug.`}
        pending={pending}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

function CategoryModal({
  category,
  onClose,
  onSaved,
}: {
  category: AdminCategory | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [slugEdited, setSlugEdited] = useState(!!category);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema) as Resolver<CategoryInput>,
    defaultValues: {
      name: category?.name ?? "",
      slug: category?.slug ?? "",
      group: category?.group ?? "Apparel & Textiles",
      tagline: category?.tagline ?? "",
      description: category?.description ?? "",
      image: category?.image ?? "",
      order: category?.order ?? 0,
      isActive: category?.isActive ?? true,
    },
  });
  const name = watch("name");

  const onSubmit = (values: CategoryInput) =>
    startTransition(async () => {
      const res = category
        ? await updateCategoryAction(category.id, values)
        : await createCategoryAction(values);
      if (res.ok) {
        toast.success(category ? "Category updated." : "Category created.");
        onSaved();
      } else {
        toast.error(res.error ?? "Could not save.");
      }
    });

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/40" />
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-surface p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl">{category ? "Edit category" : "New category"}</h2>
          <button onClick={onClose} aria-label="Close">
            <X className="h-5 w-5 text-muted hover:text-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <label className="block">
            <span className={label}>Name</span>
            <input
              className={input}
              value={name}
              onChange={(e) => {
                setValue("name", e.target.value);
                if (!slugEdited) setValue("slug", slugify(e.target.value));
              }}
            />
            {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name.message}</span>}
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className={label}>Slug</span>
              <input
                className={input}
                {...register("slug")}
                onChange={(e) => {
                  setSlugEdited(true);
                  setValue("slug", e.target.value);
                }}
              />
              {errors.slug && <span className="mt-1 block text-xs text-red-500">{errors.slug.message}</span>}
            </label>
            <label className="block">
              <span className={label}>Group</span>
              <select className={input} {...register("group")}>
                <option>Apparel & Textiles</option>
                <option>Home & Craft</option>
                <option>Gourmet & Gifting</option>
                <option>Gifting</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className={label}>Tagline</span>
            <input className={input} {...register("tagline")} />
          </label>
          <label className="block">
            <span className={label}>Description</span>
            <textarea rows={3} className={input} {...register("description")} />
          </label>
          <label className="block">
            <span className={label}>Image URL</span>
            <input className={input} {...register("image")} placeholder="https://…" />
          </label>
          <label className="flex items-center justify-between text-sm">
            <span>Active (visible on storefront)</span>
            <input type="checkbox" className="h-4 w-4 accent-gold" {...register("isActive")} />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs uppercase tracking-widest text-muted hover:text-foreground">
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="flex items-center gap-2 bg-foreground px-5 py-2 text-xs uppercase tracking-widest text-background hover:bg-walnut disabled:opacity-60"
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {category ? "Save" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
