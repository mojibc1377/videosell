import Link from "next/link";
import PackageCard from "../../../components/PackageCard";
import { getCategoryBySlug, getPackagesByCategory } from "../../../lib/data";

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-xl font-bold mb-2">دسته‌بندی یافت نشد</h1>
        <Link href="/categories" className="underline">بازگشت به دسته‌بندی‌ها</Link>
      </div>
    );
  }
  const list = getPackagesByCategory(category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{category.title}</h1>
        <p className="text-foreground/70 mt-1">{category.description}</p>
      </div>
      {list.length === 0 ? (
        <p>هیچ پکیجی برای این دسته‌بندی موجود نیست.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {list.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      )}
    </div>
  );
} 