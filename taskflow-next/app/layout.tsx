import type { Metadata } from "next";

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
  title: "TaskFlow",
  description: "Gestion de projets collaboratifs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/10 bg-white px-6 py-4 dark:border-white/10 dark:bg-black">
          <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
            <div className="font-semibold tracking-tight">TaskFlow</div>
            <nav className="flex items-center gap-4 text-sm">
              <a className="underline underline-offset-4" href="/dashboard">
                Dashboard
              </a>
              <a className="underline underline-offset-4" href="/login">
                Login
              </a>
            </nav>
          </div>
        </header>

        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}
