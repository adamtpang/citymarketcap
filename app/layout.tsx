import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://citymarketcap.vercel.app"),
  title: {
    default: "citymarketcap: the world's cities ranked by estimated wealth",
    template: "%s | citymarketcap",
  },
  description:
    "A ranked list of the world's largest cities by estimated household wealth, with every input, formula and source shown.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              citymarketcap
            </Link>
            <div className="flex gap-5 text-sm">
              <Link href="/" className="hover:text-accent">
                Rankings
              </Link>
              <Link href="/methodology" className="hover:text-accent">
                Methodology
              </Link>
              <Link href="/about" className="hover:text-accent">
                About
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-6 text-xs text-muted">
            <p>Estimates, not prices. A city cannot be bought at these numbers.</p>
            <p>
              <Link href="/methodology" className="underline">
                How every number is calculated
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
