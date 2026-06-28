"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Trash2, Star } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "./confirm-dialog";
import { setReviewApprovalAction, deleteReviewAction } from "@/actions/admin-reviews";
import { cn } from "@/lib/utils";
import type { AdminReview } from "@/types/admin";

export function ReviewsManager({ reviews }: { reviews: AdminReview[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");
  const [target, setTarget] = useState<AdminReview | null>(null);
  const [pending, startTransition] = useTransition();

  const visible = reviews.filter((r) =>
    filter === "all" ? true : filter === "pending" ? !r.approved : r.approved,
  );
  const pendingCount = reviews.filter((r) => !r.approved).length;

  const toggle = (r: AdminReview) =>
    startTransition(async () => {
      const res = await setReviewApprovalAction(r.id, !r.approved);
      if (res.ok) toast.success(r.approved ? "Review unpublished." : "Review approved & live.");
      else toast.error(res.error ?? "Failed.");
      router.refresh();
    });

  const onDelete = () => {
    if (!target) return;
    startTransition(async () => {
      const res = await deleteReviewAction(target.id);
      if (res.ok) toast.success("Review deleted.");
      else toast.error(res.error ?? "Failed.");
      setTarget(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl">Reviews</h1>
          <p className="mt-1 text-sm text-muted">
            {reviews.length} total · {pendingCount} awaiting approval
          </p>
        </div>
        <div className="flex gap-1 rounded-lg border border-border p-1">
          {(["all", "pending", "approved"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded px-3 py-1.5 text-xs uppercase tracking-wide capitalize",
                filter === f ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="grid place-items-center rounded-lg border border-dashed border-border py-20 text-center">
          <p className="font-serif text-xl">No {filter === "all" ? "" : filter} reviews</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => (
            <li key={r.id} className="rounded-lg border border-border bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn("h-3.5 w-3.5", i < r.rating ? "fill-gold text-gold" : "text-border")}
                        />
                      ))}
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[0.6rem] uppercase tracking-wide",
                        r.approved ? "bg-forest/10 text-forest" : "bg-amber-100 text-amber-700",
                      )}
                    >
                      {r.approved ? "Live" : "Pending"}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg">{r.title || "Review"}</p>
                  <p className="mt-1 text-sm text-muted">{r.body}</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-muted">
                    {r.author}
                    {r.location ? ` · ${r.location}` : ""} · on {r.productSlug}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggle(r)}
                    disabled={pending}
                    className={cn(
                      "flex items-center gap-1.5 rounded px-3 py-2 text-xs uppercase tracking-wide",
                      r.approved
                        ? "border border-border text-muted hover:text-foreground"
                        : "bg-forest text-white hover:bg-forest/90",
                    )}
                  >
                    {r.approved ? <X className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
                    {r.approved ? "Unpublish" : "Approve"}
                  </button>
                  <button
                    onClick={() => setTarget(r)}
                    className="grid h-9 w-9 place-items-center rounded text-muted hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!target}
        title="Delete review?"
        description="This review will be permanently removed."
        pending={pending}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}
