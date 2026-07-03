import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Providers from "./providers";


export const metadata: Metadata = {
  title: "Movie Tracker",
  description: "Track your favorite movies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/search">Search</Link>
            <Link href="/watchlist">Watchlist</Link>
          </nav>
        </header>
        <main>
          <Providers>
            {children}
          </Providers>
        </main>
        <footer>Footer</footer>
      </body>
    </html>
  );
}
