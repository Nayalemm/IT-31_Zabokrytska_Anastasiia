
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoply — інтернет-магазин",
  description: "Зручний інтернет-магазин товарів Shoply",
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
            SHOPLY
          </Link>

          <nav className="navigation">
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог</Link>
            <Link href="/form">Замовлення</Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
