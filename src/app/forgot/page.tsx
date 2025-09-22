"use client";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">بازیابی رمز عبور</h1>
        <p className="text-muted text-sm mt-1">ایمیل خود را وارد کنید تا لینک بازیابی برای شما ارسال شود.</p>
        <form className="mt-5 space-y-3">
          <div>
            <label className="text-sm">ایمیل</label>
            <input className="mt-1 w-full rounded-md border border-subtle px-3 py-2" placeholder="example@email.com" />
          </div>
          <button className="w-full rounded-md btn-accent px-4 py-2">ارسال لینک بازیابی</button>
        </form>
        <p className="text-sm text-muted mt-4"><Link href="/login" className="underline">بازگشت به ورود</Link></p>
      </div>
    </div>
  );
} 