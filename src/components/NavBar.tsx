"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const links = [
  { href: "/", label: "خانه" },
  { href: "/categories", label: "دسته‌بندی‌ها" },
  { href: "/purchases", label: "خریدهای من" },
  { href: "/about", label: "درباره" },
  { href: "/contact", label: "تماس" },
  { href: "/faq", label: "سوالات متداول" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-subtle backdrop-blur">
      <div className="bg-[rgba(255,255,255,0.7)] dark:bg-[rgba(15,23,42,0.6)]">
        <div className="relative mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4 pl-12 md:pl-4">
          <button
            className="md:hidden absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-md border border-subtle p-2"
            aria-label="منو"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
              <Image
              src={"/faraja-TarhPro.ir.png"}
              width={35}
              height={35}
              alt="logo"
              />
              <span>سفیران مهارت</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-5 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:underline underline-offset-4 ${pathname === link.href ? "font-semibold" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <Link href="/login" className="rounded-md btn-accent px-3 py-1.5 text-sm">
              ورود
            </Link>
          </nav>
        </div>
        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden border-t border-subtle overflow-hidden"
            >
              <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3 text-sm">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-3 py-2 hover:bg-black/[.04] dark:hover:bg-white/[.06] ${pathname === link.href ? "font-semibold" : ""}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex items-center gap-3">
                  <ThemeToggle />
                  <Link href="/login" className="rounded-md btn-accent px-3 py-1.5 text-sm">
                    ورود
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <div className="h-px bg-transparent shadow-[0_1px_8px_rgba(2,6,23,0.06)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)]" />
    </header>
  );
} 