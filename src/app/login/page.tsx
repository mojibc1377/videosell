/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="hidden md:block">
          <div className="card h-full overflow-hidden flex items-center justify-center">
            <img src="/window.jpeg" alt="ورود" className="w-full h-full object-contain p-10 rounded-2xl" />
          </div>
        </div>
        <div className="card p-6">
          <h1 className="text-2xl font-bold">ورود به سفیران مهارت</h1>
          <p className="text-muted text-sm mt-1">به حساب کاربری خود وارد شوید.</p>
          <form className="mt-5 space-y-3">
            <div>
              <label className="text-sm">ایمیل</label>
              <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" placeholder="example@email.com" />
            </div>
            <div>
              <label className="text-sm">رمز عبور</label>
              <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" type="password" placeholder="••••••••" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <Link href="/forgot" className="underline">فراموشی رمز عبور</Link>
            </div>
            <button className="w-full rounded-md btn-accent px-4 py-2">ورود</button>
          </form>
          <p className="text-sm text-muted mt-4">حساب کاربری ندارید؟ <Link href="/signup" className="underline">ثبت‌نام</Link></p>
        </div>
      </div>
    </div>
  );
} 