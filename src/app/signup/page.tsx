/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="hidden md:block">
          <div className="card h-full overflow-hidden flex items-center justify-center">
            <img src="/window.jpeg" alt="ثبت‌نام" className="w-full h-full object-contain p-10" />
          </div>
        </div>
        <div className="card p-6">
          <h1 className="text-2xl font-bold">ایجاد حساب کاربری</h1>
          <p className="text-muted text-sm mt-1">در چند ثانیه عضو بای‌رامی شوید.</p>
          <form className="mt-5 space-y-3">
            <div>
              <label className="text-sm">نام</label>
              <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" placeholder="نام و نام خانوادگی" />
            </div>
            <div>
              <label className="text-sm">ایمیل</label>
              <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" placeholder="example@email.com" />
            </div>
            <div>
              <label className="text-sm">رمز عبور</label>
              <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" type="password" placeholder="••••••••" />
            </div>
            <button className="w-full rounded-md btn-accent px-4 py-2">ثبت‌نام</button>
          </form>
          <p className="text-sm text-muted mt-4">حساب دارید؟ <Link href="/login" className="underline">ورود</Link></p>
        </div>
      </div>
    </div>
  );
} 