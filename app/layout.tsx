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
      <body className="min-h-screen flex flex-col bg-gray-950 text-white">
        <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
          <nav className="max-w-6xl mx-auto flex gap-8">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
            <Link href="/search" className="text-gray-300 hover:text-white transition-colors">Search</Link>
            <Link href="/watchlist" className="text-gray-300 hover:text-white transition-colors">Watchlist</Link>
          </nav>
        </header>
        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
          <Providers>
            {children}
          </Providers>
        </main>
        <footer className="bg-gray-900 border-t border-gray-800 px-6 py-4 text-center text-gray-500 text-sm">Movie Tracker © 2026</footer>
      </body>
    </html>
  );
}
