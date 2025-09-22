"use client";
import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getPackageBySlug } from "../../lib/data";

function formatToman(amount: number) {
  return amount.toLocaleString("fa-IR") + " تومان";
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-10">در حال بارگذاری…</div>}>
      <CheckoutInner />
    </Suspense>
  );
}

function CheckoutInner() {
  const search = useSearchParams();
  const router = useRouter();
  const slug = search.get("package") || "";
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-xl font-bold mb-2">سبد خرید خالی است</h1>
        <Link href="/" className="underline">بازگشت به خانه</Link>
      </div>
    );
  }

  const handlePay = () => {
    router.push(`/checkout/success?package=${pkg.slug}`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">پرداخت</h1>
      <div className="rounded-lg border border-black/[.08] dark:border-white/[.12] p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">{pkg.title}</div>
            <div className="text-sm text-foreground/70">{pkg.lessonsCount} درس</div>
          </div>
          <div className="text-lg font-bold">{formatToman(pkg.priceToman)}</div>
        </div>
        <button onClick={handlePay} className="mt-4 w-full rounded-md bg-foreground text-background px-4 py-2">پرداخت و تکمیل خرید</button>
      </div>
    </div>
  );
} 