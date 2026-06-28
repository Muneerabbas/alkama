"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save, Plus, Trash2, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { homepageSchema, type HomepageInput } from "@/schemas/homepage";
import { updateHomepageAction } from "@/actions/admin-homepage";
import { ImageUploader } from "./image-uploader";
import type { HomepageContent } from "@/services/homepage";

const input =
  "w-full border border-border bg-surface px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-gold";
const label = "block text-xs uppercase tracking-[0.16em] text-muted mb-1.5";

export function HomepageEditor({ initial }: { initial: HomepageContent }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [heroImage, setHeroImage] = useState<string[]>(
    initial.hero.image ? [initial.hero.image] : [],
  );
  const [announcements, setAnnouncements] = useState<string[]>(
    initial.announcements.length ? initial.announcements : [""],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HomepageInput>({
    resolver: zodResolver(homepageSchema) as Resolver<HomepageInput>,
    defaultValues: { hero: initial.hero, announcements: initial.announcements },
  });

  const onSubmit = (values: HomepageInput) => {
    const payload: HomepageInput = {
      hero: { ...values.hero, image: heroImage[0] ?? "" },
      announcements: announcements.map((a) => a.trim()).filter(Boolean),
    };
    startTransition(async () => {
      const res = await updateHomepageAction(payload);
      if (res.ok) {
        toast.success("Homepage updated. Changes are live on the store.");
        router.refresh();
      } else {
        toast.error(res.error ?? "Could not save.");
      }
    });
  };

  const setAnnouncement = (i: number, v: string) =>
    setAnnouncements((a) => a.map((x, idx) => (idx === i ? v : x)));
  const addAnnouncement = () => setAnnouncements((a) => [...a, ""]);
  const removeAnnouncement = (i: number) =>
    setAnnouncements((a) => (a.length === 1 ? a : a.filter((_, idx) => idx !== i)));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl">Homepage</h1>
          <p className="mt-1 text-sm text-muted">
            Edit the hero and announcement bar shown across the store.
          </p>
        </div>
        <button
          type="submit"
          disabled={pending}
          className="flex items-center gap-2 bg-foreground px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-background hover:bg-walnut disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save changes
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Hero */}
        <section className="space-y-4 rounded-lg border border-border bg-surface p-6">
          <h2 className="font-serif text-lg">Hero section</h2>
          <label className="block">
            <span className={label}>Eyebrow</span>
            <input className={input} {...register("hero.eyebrow")} />
          </label>
          <label className="block">
            <span className={label}>Title</span>
            <input className={input} {...register("hero.title")} />
            {errors.hero?.title && (
              <span className="mt-1 block text-xs text-red-500">{errors.hero.title.message}</span>
            )}
          </label>
          <label className="block">
            <span className={label}>Subtitle</span>
            <textarea rows={3} className={input} {...register("hero.subtitle")} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Primary button text</span>
              <input className={input} {...register("hero.primaryCtaText")} />
            </label>
            <label className="block">
              <span className={label}>Primary button link</span>
              <input className={input} {...register("hero.primaryCtaLink")} />
            </label>
            <label className="block">
              <span className={label}>Secondary button text</span>
              <input className={input} {...register("hero.secondaryCtaText")} />
            </label>
            <label className="block">
              <span className={label}>Secondary button link</span>
              <input className={input} {...register("hero.secondaryCtaLink")} />
            </label>
          </div>
          <div>
            <span className={label}>Hero image</span>
            <ImageUploader value={heroImage} onChange={(v) => setHeroImage(v.slice(-1))} />
          </div>
        </section>

        {/* Announcements */}
        <section className="space-y-4 rounded-lg border border-border bg-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg">Announcement bar</h2>
            <button
              type="button"
              onClick={addAnnouncement}
              className="flex items-center gap-1 text-xs uppercase tracking-widest text-gold hover:underline"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
          <p className="text-xs text-muted">
            These scroll across the top of every page. Leave none to use defaults.
          </p>
          <ul className="space-y-2">
            {announcements.map((a, i) => (
              <li key={i} className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 shrink-0 text-muted" />
                <input
                  className={input}
                  value={a}
                  onChange={(e) => setAnnouncement(i, e.target.value)}
                  placeholder="Announcement message"
                />
                <button
                  type="button"
                  onClick={() => removeAnnouncement(i)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded text-muted hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </form>
  );
}
