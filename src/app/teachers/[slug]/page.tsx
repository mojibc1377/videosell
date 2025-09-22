import Image from "next/image";
import Link from "next/link";
import PackageCard from "../../../components/PackageCard";
import { getTeacherBySlug, getPackagesByTeacher } from "../../../lib/data";

export default async function TeacherPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const teacher = getTeacherBySlug(slug);
  if (!teacher) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-xl font-bold mb-2">معلم یافت نشد</h1>
        <Link href="/" className="underline">بازگشت به خانه</Link>
      </div>
    );
  }

  const list = getPackagesByTeacher(teacher.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-start gap-4">
        <div className="relative w-20 h-20 rounded-full overflow-hidden border border-black/[.08] dark:border-white/[.12] bg-black/5">
          {teacher.avatar ? (
            <Image src={teacher.avatar} alt={teacher.name} fill className="object-contain p-2" />
          ) : null}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{teacher.name}</h1>
          <p className="text-foreground/70 mt-1 max-w-2xl">{teacher.bio}</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-4">دوره‌های {teacher.name}</h2>
        {list.length === 0 ? (
          <p className="text-sm text-foreground/70">فعلاً دوره‌ای ثبت نشده است.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {list.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
} 