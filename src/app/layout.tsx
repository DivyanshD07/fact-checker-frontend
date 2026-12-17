import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Atkinson_Hyperlegible, Young_Serif } from "next/font/google";
import "./globals.css";

const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });
const title = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Story Mode", template: "%s | Story Mode" },
  description: "Make the decisions of a real historical figure, then see what actually happened.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${title.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="wordmark">Story Mode</Link>
        </header>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
