import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mon Francais -- DELF French Learning",
  description: "Learn French chapter by chapter for DELF exam preparation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-[family-name:var(--font-inter)]">
        <header className="border-b border-peach-100 bg-white/90 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <a href="/" className="text-lg sm:text-xl font-bold tracking-tight">
              <span className="text-iris-600">mon</span>{" "}
              <span className="text-peach-500">francais</span>
            </a>
            <nav className="flex items-center gap-3 sm:gap-5">
              <a href="/vocabulary" className="text-sm font-medium text-ink-light hover:text-iris-600 transition-colors">Vocabulary</a>
              <span className="text-xs font-semibold text-iris-400 tracking-wider uppercase hidden sm:inline">DELF Prep</span>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-peach-100 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 text-center text-sm text-ink-light">
            Learning French, one chapter at a time.
          </div>
        </footer>
      </body>
    </html>
  );
}
