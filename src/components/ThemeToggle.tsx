"use client";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="rounded-md border border-black/[.08] dark:border-white/[.12] px-3 py-1.5 text-sm hover:bg-black/[.04] dark:hover:bg-white/[.06]"
      aria-label="تغییر تم"
      title="تغییر تم"
    >
      {theme === "dark" ? "☀️ حالت روشن" : "🌙 حالت تیره"}
    </button>
  );
} 