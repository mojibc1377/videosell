import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-subtle bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="text-lg font-semibold">سفیران مهارت</div>
          <p className="text-sm text-muted mt-2">یادگیری راحت، پیشرفت سریع. پکیج‌های آموزشی باکیفیت برای همه.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">محصول</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/categories" className="hover:underline">دسته‌بندی‌ها</Link></li>
            <li><Link href="/purchases" className="hover:underline">خریدهای من</Link></li>
            <li><Link href="/faq" className="hover:underline">سوالات متداول</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">شرکت</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:underline">درباره ما</Link></li>
            <li><Link href="/contact" className="hover:underline">تماس با ما</Link></li>
            <li><Link href="/privacy" className="hover:underline">حریم خصوصی</Link></li>
            <li><Link href="/terms" className="hover:underline">شرایط استفاده</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">خبرنامه</div>
          <p className="text-sm text-muted">برای دریافت تازه‌ها، ایمیل خود را وارد کنید:</p>
          <form className="mt-3 flex items-center gap-2">
            <input className="flex-1 rounded-md border border-subtle px-3 py-2" placeholder="ایمیل شما" />
            <button className="rounded-md btn-accent px-3 py-2 text-sm">عضویت</button>
          </form>
          <div className="mt-4 flex items-center gap-3 text-sm">
            <a className="hover:underline" href="#" aria-label="Twitter">توییتر</a>
            <a className="hover:underline" href="#" aria-label="Instagram">اینستاگرام</a>
            <a className="hover:underline" href="#" aria-label="LinkedIn">لینکدین</a>
          </div>
        </div>
      </div>
      <div className="border-t border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted flex items-center justify-between">
          <p>© {new Date().getFullYear()} معاونت آموزش . همه حقوق محفوظ است.</p>
          <p>ساخته‌شده با عشق برای آموزش</p>
        </div>
      </div>
    </footer>
  );
} 