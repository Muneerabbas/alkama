"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { productSchema, type ProductInput } from "@/schemas/product";
import { createProductAction, updateProductAction } from "@/actions/admin-products";
import { ImageUploader } from "./image-uploader";
import { slugify, cn } from "@/lib/utils";
import { CRAFTS, COLOR_OPTIONS, REGIONS } from "@/lib/constants";
import type { AdminCategory } from "@/types/admin";

const input =
  "w-full border border-border bg-surface px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold";
const label = "block text-xs uppercase tracking-[0.16em] text-muted mb-1.5";

interface RawProduct {
  _id?: string;
  [key: string]: unknown;
}

export function ProductForm({
  categories,
  initial,
}: {
  categories: AdminCategory[];
  initial?: RawProduct;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [images, setImages] = useState<string[]>(
    ((initial?.images as { src: string }[]) ?? []).map((i) => i.src),
  );
  const [slugEdited, setSlugEdited] = useState(!!initial);

  const toCsv = (v: unknown) => (Array.isArray(v) ? v.join(", ") : "");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema) as Resolver<ProductInput>,
    defaultValues: {
      name: (initial?.name as string) ?? "",
      slug: (initial?.slug as string) ?? "",
      sku: (initial?.sku as string) ?? "",
      category: (initial?.category as string) ?? categories[0]?.slug ?? "",
      craft: (initial?.craft as string) ?? "",
      shortDescription: (initial?.shortDescription as string) ?? "",
      description: (initial?.description as string) ?? "",
      technique: (initial?.technique as string) ?? "",
      price: (initial?.price as number) ?? 0,
      compareAtPrice: (initial?.compareAtPrice as number) ?? null,
      stock: (initial?.stock as number) ?? 0,
      lowStockAlert: (initial?.lowStockAlert as number) ?? 3,
      material: (initial?.material as string) ?? "",
      size: (initial?.size as string) ?? "",
      weight: (initial?.weight as string) ?? "",
      dimensions: (initial?.dimensions as string) ?? "",
      region: (initial?.region as string) ?? "Kashmir Valley, India",
      craftingTime: (initial?.craftingTime as string) ?? "",
      shippingInfo: (initial?.shippingInfo as string) ?? "",
      status: ((initial?.status as "draft" | "published") ?? "published"),
      featured: (initial?.featured as boolean) ?? false,
      bestSeller: (initial?.bestSeller as boolean) ?? false,
      newArrival: (initial?.newArrival as boolean) ?? false,
      seoTitle: (initial?.seoTitle as string) ?? "",
      seoDescription: (initial?.seoDescription as string) ?? "",
    },
  });

  // Colours: multi-select from the brand palette (plus any custom values already saved).
  const [colors, setColors] = useState<string[]>(
    (initial?.colors as string[]) ?? [],
  );
  const toggleColor = (name: string) =>
    setColors((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name]));

  // CSV-backed array fields kept outside RHF for simplicity.
  const [tags, setTags] = useState(toCsv(initial?.tags));
  const [care, setCare] = useState(toCsv(initial?.care));
  const [certificates, setCertificates] = useState(toCsv(initial?.certificates));

  const name = watch("name");

  const onNameChange = (v: string) => {
    setValue("name", v);
    if (!slugEdited) setValue("slug", slugify(v));
  };

  const splitCsv = (s: string) =>
    s.split(",").map((x) => x.trim()).filter(Boolean);

  const onSubmit = (values: ProductInput) => {
    const payload: ProductInput = {
      ...values,
      colors,
      tags: splitCsv(tags),
      care: splitCsv(care),
      certificates: splitCsv(certificates),
      images: images.map((src) => ({ src, alt: name })),
      thumbnail: images[0] ?? "",
      featuredImage: images[0] ?? "",
    };

    startTransition(async () => {
      const res = initial?._id
        ? await updateProductAction(initial._id as string, payload)
        : await createProductAction(payload);

      if (res.ok) {
        toast.success(initial ? "Product updated." : "Product created.");
        router.push("/admin/products");
        router.refresh();
      } else {
        toast.error(res.error ?? "Could not save product.");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/products" className="grid h-9 w-9 place-items-center rounded border border-border hover:bg-surface-muted">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="font-serif text-3xl">{initial ? "Edit product" : "New product"}</h1>
        </div>
        <button
          type="submit"
          disabled={pending}
          className="flex items-center gap-2 bg-foreground px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-background hover:bg-walnut disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {initial ? "Save changes" : "Create product"}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-6">
          <Card title="Basics">
            <Field label="Product name" error={errors.name?.message}>
              <input className={input} value={name} onChange={(e) => onNameChange(e.target.value)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Slug" error={errors.slug?.message}>
                <input
                  className={input}
                  {...register("slug")}
                  onChange={(e) => {
                    setSlugEdited(true);
                    setValue("slug", e.target.value);
                  }}
                />
              </Field>
              <Field label="SKU">
                <input className={input} {...register("sku")} />
              </Field>
            </div>
            <Field label="Short description">
              <input className={input} {...register("shortDescription")} />
            </Field>
            <Field label="Description / story">
              <textarea rows={5} className={input} {...register("description")} />
            </Field>
            <Field label="Craft technique">
              <textarea rows={2} className={input} {...register("technique")} />
            </Field>
          </Card>

          <Card title="Media">
            <ImageUploader value={images} onChange={setImages} />
          </Card>

          <Card title="Attributes">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Material">
                <input className={input} {...register("material")} />
              </Field>
              <Field label="Craft">
                <select className={input} {...register("craft")}>
                  <option value="">Select a craft…</option>
                  {CRAFTS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Size">
                <input className={input} {...register("size")} />
              </Field>
              <Field label="Weight">
                <input className={input} {...register("weight")} />
              </Field>
              <Field label="Dimensions">
                <input className={input} {...register("dimensions")} />
              </Field>
              <Field label="Region">
                <select className={input} {...register("region")}>
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Crafting time">
                <input className={input} {...register("craftingTime")} />
              </Field>
              <Field label="Tags (comma separated)">
                <input className={input} value={tags} onChange={(e) => setTags(e.target.value)} />
              </Field>
              <Field label="Certificates (comma separated)">
                <input className={input} value={certificates} onChange={(e) => setCertificates(e.target.value)} />
              </Field>
            </div>

            <div>
              <span className={label}>Colours</span>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((c) => {
                  const active = colors.includes(c.name);
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => toggleColor(c.name)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors",
                        active
                          ? "border-gold bg-gold/10 text-foreground"
                          : "border-border text-muted hover:border-foreground/40",
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-border"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  );
                })}
              </div>
              {colors.length > 0 && (
                <p className="mt-2 text-xs text-muted">Selected: {colors.join(", ")}</p>
              )}
            </div>

            <Field label="Care instructions (comma separated)">
              <input className={input} value={care} onChange={(e) => setCare(e.target.value)} />
            </Field>
            <Field label="Shipping information">
              <textarea rows={2} className={input} {...register("shippingInfo")} />
            </Field>
          </Card>

          <Card title="SEO">
            <Field label="SEO title">
              <input className={input} {...register("seoTitle")} />
            </Field>
            <Field label="SEO description">
              <textarea rows={2} className={input} {...register("seoDescription")} />
            </Field>
          </Card>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <Card title="Status">
            <Field label="Visibility">
              <select className={input} {...register("status")}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </Field>
            <div className="space-y-2.5 pt-1">
              <Toggle label="Featured product" {...register("featured")} />
              <Toggle label="Best seller" {...register("bestSeller")} />
              <Toggle label="New arrival" {...register("newArrival")} />
            </div>
          </Card>

          <Card title="Organisation">
            <Field label="Category" error={errors.category?.message}>
              <select className={input} {...register("category")}>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
          </Card>

          <Card title="Pricing">
            <Field label="Price (₹)" error={errors.price?.message}>
              <input type="number" className={input} {...register("price")} />
            </Field>
            <Field label="Compare-at price (₹)">
              <input type="number" className={input} {...register("compareAtPrice")} />
            </Field>
          </Card>

          <Card title="Inventory">
            <Field label="Stock" error={errors.stock?.message}>
              <input type="number" className={input} {...register("stock")} />
            </Field>
            <Field label="Low-stock alert">
              <input type="number" className={input} {...register("lowStockAlert")} />
            </Field>
          </Card>
        </div>
      </div>
    </form>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-surface p-6">
      <h2 className="mb-4 font-serif text-lg">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label: labelText,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={label}>{labelText}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

const Toggle = function Toggle({
  label: labelText,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-sm">
      <span>{labelText}</span>
      <input type="checkbox" className="h-4 w-4 accent-gold" {...rest} />
    </label>
  );
};
