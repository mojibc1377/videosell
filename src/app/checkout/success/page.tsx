"use client";
import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getPackageBySlug } from "../../../lib/data";

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-10">در حال بارگذاری…</div>}>
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const search = useSearchParams();
  const slug = search.get("package") || "";
  const pkg = getPackageBySlug(slug);

  useEffect(() => {
    if (!slug) return;
    try {
      const key = "bayrami-purchases";
      const raw = localStorage.getItem(key);
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(slug)) {
        list.push(slug);
        localStorage.setItem(key, JSON.stringify(list));
      }
    } catch {}
  }, [slug]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center">
      <h1 className="text-2xl font-bold mb-2">خرید شما با موفقیت انجام شد</h1>
      {pkg ? <p className="text-foreground/70 mb-4">پکیج {pkg.title} اکنون در دسترس شماست.</p> : null}
      <div className="flex items-center justify-center gap-4">
        <Link href="/" className="underline">بازگشت به خانه</Link>
        <Link href="/purchases" className="underline">مشاهده خریدهای من</Link>
        {pkg ? <Link href={`/packages/${pkg.slug}`} className="underline">مشاهده پکیج</Link> : null}
      </div>
    </div>
  );
} 