import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "There are no dress rehearsals for life.",
  description: "Sam Kim - Photography, writing, and life.",
};

function Navigation() {
  const links = [
    { href: "/golf", label: "GOLF" },
    { href: "/", label: "HOME" },
    { href: "/thinking-out-loud", label: "THINKING OUT LOUD" },
    { href: "/about", label: "ABOUT" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <nav className="flex flex-wrap justify-center gap-6 md:gap-10 py-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-xs tracking-[0.2em] text-white/80 hover:text-white transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#1a1a1a] text-white font-[family-name:var(--font-inter)]">
        {/* Header */}
        <header className="text-center py-10 px-4">
          <h1 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl tracking-wide mb-6">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              THERE ARE NO DRESS REHEARSALS FOR LIFE.
            </Link>
          </h1>
          <Navigation />
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="py-12 px-4 text-center text-white/40 text-xs tracking-wider">
          <p>Photography courtesy of Sam Kim</p>
        </footer>
      </body>
    </html>
  );
}
