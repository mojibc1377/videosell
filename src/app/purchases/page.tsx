"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PackageCard from "../../components/PackageCard";
import { getPackageBySlug, type Package } from "../../lib/data";

export default function PurchasesPage() {
  const [items, setItems] = useState<Package[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("bayrami-purchases");
      const slugs: string[] = raw ? JSON.parse(raw) : [];
      const pkgs = slugs.map((s) => getPackageBySlug(s)).filter(Boolean) as Package[];
      setItems(pkgs);
    } catch {}
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">خریدهای من</h1>
      {items.length === 0 ? (
        <p className="text-sm text-foreground/70">هنوز خریدی انجام نداده‌اید. <Link className="underline" href="/">مشاهده پکیج‌ها</Link></p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      )}
    </div>
  );
} 