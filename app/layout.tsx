import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Магазин техніки",
  description: "Інтернет-магазин техніки",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <header className="header">
          <Link href="/" className="logo">
            TechStore
          </Link>

          <nav className="nav">
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог</Link>
            <Link href="/catalog/smartphones">Смартфони</Link>
            <Link href="/catalog/laptops">Ноутбуки</Link>
            <Link href="/contacts">Контакти</Link>
          </nav>
        </header>

        {children}

        <footer className="footer">
          © 2026 Магазин техніки
        </footer>
      </body>
    </html>
  );
}