import type { Metadata } from "next";
import Link from "next/link";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const serif = Source_Serif_4({
  variable: "--font-source-serif",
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

const NAV = [
  { href: "/", label: "Rankings" },
  { href: "/methodology", label: "Methodology" },
  { href: "/about", label: "About" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="mx-auto w-full max-w-5xl px-5 pt-5 sm:px-8">
          <nav className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-[3px] border-double border-foreground pb-3">
            <Link href="/" className="font-serif text-xl font-bold tracking-tight hover:text-accent sm:text-2xl">
              City Market Cap
            </Link>
            <div className="flex gap-5 text-[15px]">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} className="py-2 text-muted hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 sm:py-10">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="flex flex-wrap justify-between gap-2 border-t border-foreground py-5 text-sm text-muted">
            <p>Estimates, not prices. A city cannot be bought at these numbers.</p>
            <p>
              <Link href="/methodology" className="link">
                How every number is calculated
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
