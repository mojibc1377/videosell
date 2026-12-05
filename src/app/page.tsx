/* eslint-disable @typescript-eslint/no-unused-vars */

import CategoryCard from "../components/CategoryCard";
import PackageCard from "../components/PackageCard";
import { categories, getFeaturedPackages } from "../lib/data";
import Image from "next/image";
import MotionCard from "../components/anim/MotionCard";

export default function Home() {
  const featured = getFeaturedPackages();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 space-y-16">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">سفیران مهارت — پلتفرم فروش پکیج‌های آموزشی</h1>
          <p className="text-foreground/70 mt-3">آموزش‌های باکیفیت توسط معلمان، با دسترسی ساده، پرداخت امن و پیش‌نمایش رایگان.</p>
          <div className="mt-5 flex items-center gap-3 text-sm">
            <a href="#features" className="rounded-md bg-foreground text-background px-4 py-2">شروع یادگیری</a>
            <a href="#featured" className="rounded-md border border-black/[.08] dark:border-white/[.12] px-4 py-2">مشاهده پکیج‌ها</a>
          </div>
        </div>
        <MotionCard>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-black/[.08] dark:border-white/[.12] bg-black/5">
            <Image src="/window.jpeg" alt="BayRami hero" fill className="object-cover rounded-2xl" />
          </div>
        </MotionCard>
      </section>

      <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "پیش‌نمایش ۲۰ ثانیه‌ای", desc: "قبل از خرید، بخش‌هایی از دوره را رایگان ببینید.", icon: "/globe.svg" },
          { title: "پرداخت امن", desc: "با درگاه‌های معتبر، خریدی مطمئن داشته باشید.", icon: "/vercel.svg" },
          { title: "دسته‌بندی‌های متنوع", desc: "از ریاضی تا فیزیک و شیمی؛ هرچه می‌خواهید.", icon: "/file.svg" },
        ].map((f, i) => (
          <MotionCard key={f.title} delay={i * 0.05}>
            <div className="rounded-lg border border-subtle card border-black/[.08] dark:border-white/[.12] p-4 flex items-start gap-3">
              <div className="relative w-10 h-10 shrink-0">
                <Image src={f.icon} alt="" fill className="object-contain" />
              </div>
              <div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-foreground/70 mt-1">{f.desc}</p>
              </div>
            </div>
          </MotionCard>
        ))}
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">دسته‌بندی‌ها</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      <section id="featured">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">پکیج‌های ویژه</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {featured.map((p, i) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">نظرات کاربران</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["بسیار مفید و کاربردی بود.", "استاد تسلط عالی داشت.", "پشتیبانی سریع و حرفه‌ای."].map((t, i) => (
            <MotionCard key={i} delay={i * 0.05}>
              <div className="rounded-lg border border-black/[.08] dark:border-white/[.12] p-4 text-sm text-foreground/80">
                {t}
              </div>
            </MotionCard>
          ))}
        </div>
      </section>
    </div>
  );
}
