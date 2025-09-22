/* eslint-disable @next/next/no-async-client-component */

"use client";
import Link from "next/link";
import Image from "next/image";
import RatingStars from "../../../components/RatingStars";
import Reviews from "../../../components/Reviews";
import { getPackageBySlug } from "../../../lib/data";

function formatToman(amount: number) {
  return amount.toLocaleString("fa-IR") + " تومان";
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-xl font-bold mb-2">پکیج یافت نشد</h1>
        <Link href="/" className="underline">بازگشت به خانه</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div>
          {pkg.thumbnail ? (
            <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-black/[.08] dark:border-white/[.12]">
              <Image src={pkg.thumbnail} alt={pkg.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain bg-black/5" />
            </div>
          ) : null}
          {pkg.previewVideoUrl ? (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">پیش‌نمایش ۲۰ ثانیه‌ای</h3>
              <VideoPreview src={pkg.previewVideoUrl} durationSeconds={20} />
            </div>
          ) : null}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{pkg.title}</h1>
          <p className="text-foreground/70 mt-2">{pkg.description}</p>

          <div className="mt-3 flex items-center justify-between text-sm">
            <div className="text-sm">تعداد درس‌ها: {pkg.lessonsCount}</div>
            <div className="text-lg font-bold">{formatToman(pkg.priceToman)}</div>
          </div>

          <div className="mt-2 flex items-center justify-between text-sm text-foreground/80">
            <span>
              مدرس: {pkg.teacherSlug ? (
                <Link href={`/teachers/${pkg.teacherSlug}`} className="underline underline-offset-4">{pkg.teacherName}</Link>
              ) : (
                pkg.teacherName
              )}
            </span>
            <RatingStars value={pkg.ratingAverage} count={pkg.ratingCount} />
          </div>

          <Link href={`/checkout?package=${pkg.slug}`} className="inline-block mt-4 rounded-md bg-foreground text-background px-4 py-2">خرید پکیج</Link>

          <section className="mt-8">
            <h2 className="text-xl font-semibold mb-3">سرفصل‌ها</h2>
            <ul className="space-y-2">
              {pkg.lessons.map((l, idx) => (
                <li key={l.id} className="flex items-center justify-between rounded-md border border-black/[.08] dark:border-white/[.12] p-3">
                  <span>{idx + 1}. {l.title}</span>
                  <span className="text-sm text-foreground/70">{l.durationMinutes} دقیقه</span>
                </li>
              ))}
            </ul>
          </section>

          <Reviews packageSlug={pkg.slug} />
        </div>
      </div>
    </div>
  );
}

function VideoPreview({ src, durationSeconds }: { src: string; durationSeconds: number }) {
  return (
    <video
      src={src}
      className="w-full rounded-lg border border-black/[.08] dark:border-white/[.12]"
      controls
      onTimeUpdate={(e) => {
        const el = e.currentTarget as HTMLVideoElement;
        if (el.currentTime > durationSeconds) {
          el.currentTime = durationSeconds;
          el.pause();
        }
      }}
    />
  );
} 