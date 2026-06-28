"use client";

import { useRef, useState } from "react";
import { UploadCloud, X, Link2, GripVertical, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Upload {
  id: string;
  progress: number;
  name: string;
}

/**
 * Controlled gallery uploader. Stores only Cloudinary (or pasted) URLs.
 * Supports drag & drop, multiple upload with progress, delete, reorder, and a
 * paste-URL fallback for when Cloudinary credentials aren't configured.
 */
export function ImageUploader({
  value,
  onChange,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const dragIndex = useRef<number | null>(null);

  const uploadFile = (file: File) =>
    new Promise<void>((resolve) => {
      const id = crypto.randomUUID();
      setUploads((u) => [...u, { id, progress: 0, name: file.name }]);

      const form = new FormData();
      form.append("file", file);
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/admin/upload");
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const progress = Math.round((e.loaded / e.total) * 100);
          setUploads((u) => u.map((x) => (x.id === id ? { ...x, progress } : x)));
        }
      };
      xhr.onload = () => {
        setUploads((u) => u.filter((x) => x.id !== id));
        try {
          const res = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300 && res.url) {
            onChange([...value, res.url]);
          } else {
            toast.error(res.error ?? "Upload failed.");
          }
        } catch {
          toast.error("Upload failed.");
        }
        resolve();
      };
      xhr.onerror = () => {
        setUploads((u) => u.filter((x) => x.id !== id));
        toast.error("Upload failed.");
        resolve();
      };
      xhr.send(form);
    });

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    for (const file of Array.from(files)) await uploadFile(file);
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  const reorder = (from: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    try {
      new URL(url);
      onChange([...value, url]);
      setUrlInput("");
    } catch {
      toast.error("Enter a valid URL.");
    }
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "grid cursor-pointer place-items-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors",
          dragOver ? "border-gold bg-gold/5" : "border-border hover:border-foreground/30",
        )}
      >
        <UploadCloud className="h-7 w-7 text-muted" strokeWidth={1.4} />
        <p className="text-sm font-medium">Drag &amp; drop images, or click to browse</p>
        <p className="text-xs text-muted">JPG, PNG, WEBP or AVIF · up to 8 MB each</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* In-flight uploads */}
      {uploads.map((u) => (
        <div key={u.id} className="space-y-1">
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Loader2 className="h-3 w-3 animate-spin" /> {u.name}
            </span>
            <span>{u.progress}%</span>
          </div>
          <div className="h-1 w-full bg-surface-muted">
            <div className="h-1 bg-gold transition-all" style={{ width: `${u.progress}%` }} />
          </div>
        </div>
      ))}

      {/* Gallery (reorderable) */}
      {value.length > 0 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {value.map((url, i) => (
            <li
              key={url + i}
              draggable
              onDragStart={() => (dragIndex.current = i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex.current !== null) reorder(dragIndex.current, i);
                dragIndex.current = null;
              }}
              className="group relative aspect-square overflow-hidden rounded-md border border-border bg-surface-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
              {i === 0 && (
                <span className="absolute left-1 top-1 rounded bg-foreground/85 px-1.5 py-0.5 text-[0.55rem] uppercase tracking-wide text-background">
                  Cover
                </span>
              )}
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label="Remove image"
                className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <span className="absolute bottom-1 left-1 cursor-grab text-white/70 opacity-0 group-hover:opacity-100">
                <GripVertical className="h-4 w-4" />
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* URL fallback */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addUrl())}
            placeholder="…or paste an image URL"
            className="w-full border border-border bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-gold"
          />
        </div>
        <button
          type="button"
          onClick={addUrl}
          className="border border-border px-4 py-2 text-xs uppercase tracking-widest hover:bg-surface-muted"
        >
          Add
        </button>
      </div>
    </div>
  );
}
