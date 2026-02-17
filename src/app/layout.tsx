import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";
import { MotionRoot } from "../components/anim/MotionRoot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "سفیران مهارت | فروش پکیج‌های ویدیویی آموزشی",
  description: "پلتفرم فروش پکیج‌های ویدیویی آموزشی برای معلمان - سفیران مهارت",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <NavBar />
          <MotionRoot>
            <main className="flex-1">
              {children}
            </main>
          </MotionRoot>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
