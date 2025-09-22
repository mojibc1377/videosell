"use client";
import { useMemo, useState } from "react";
import RatingStars from "./RatingStars";
import { AnimatePresence, motion } from "framer-motion";

export type Review = {
  id: string;
  user: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export default function Reviews({ packageSlug }: { packageSlug: string }) {
  const storageKey = `bayrami-reviews:${packageSlug}`;
  const [items, setItems] = useState<Review[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as Review[]) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const average = useMemo(() => {
    if (items.length === 0) return 0;
    return items.reduce((acc, r) => acc + r.rating, 0) / items.length;
  }, [items]);

  function submit() {
    if (!name.trim() || !comment.trim()) return;
    const next: Review = {
      id: `${Date.now()}`,
      user: name.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    const updated = [next, ...items];
    setItems(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setName("");
    setComment("");
    setRating(5);
  }

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">نظرات کاربران</h2>
        <div className="flex items-center gap-2 text-sm text-foreground/80">
          <RatingStars value={average} count={items.length} />
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {items.length === 0 ? (
          <li className="text-sm text-foreground/70">هنوز نظری ثبت نشده است.</li>
        ) : (
          <AnimatePresence initial={false}>
            {items.map((r) => (
              <motion.li
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-lg border border-black/[.08] dark:border-white/[.12] p-3"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{r.user}</span>
                  <RatingStars value={r.rating} size={14} />
                </div>
                <p className="text-sm text-foreground/80 mt-1 whitespace-pre-line">{r.comment}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        )}
      </ul>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="mt-6 rounded-lg border border-black/[.08] dark:border-white/[.12] p-4 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
          <input
            className="md:col-span-2 rounded-md border border-black/[.08] dark:border-white/[.12] px-3 py-2"
            placeholder="نام شما"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="rounded-md border border-black/[.08] dark:border-white/[.12] px-3 py-2"
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>{r} ستاره</option>
            ))}
          </select>
          <button type="submit" className="rounded-md btn-accent px-4 py-2">ثبت نظر</button>
        </div>
        <textarea
          className="w-full rounded-md border border-black/[.08] dark:border-white/[.12] px-3 py-2"
          rows={3}
          placeholder="نظر شما"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </form>
    </div>
  );
} 