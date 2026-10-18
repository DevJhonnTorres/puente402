import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Puente402 — Cobra a agentes de IA en USDC",
  description:
    "Convierte tu API en un servicio que los agentes de IA pagan por uso, en USDC, con el protocolo x402. Hecho desde LATAM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="sticky top-0 z-50 border-b border-line/80 bg-background/80 backdrop-blur">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-brand font-mono text-xs text-black">
                402
              </span>
              Puente402
            </Link>
            <div className="hidden items-center gap-8 text-sm text-muted md:flex">
              <Link href="/#como-funciona" className="hover:text-foreground">Cómo funciona</Link>
              <Link href="/#paso-a-paso" className="hover:text-foreground">Paso a paso</Link>
              <Link href="/#demo" className="hover:text-foreground">Demo en vivo</Link>
              <Link href="/#faq" className="hover:text-foreground">Preguntas</Link>
            </div>
            <Link
              href="/dashboard"
              className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-black transition hover:bg-brand-strong"
            >
              Abrir dashboard
            </Link>
          </nav>
        </header>
        {children}
        <footer className="border-t border-line py-10 text-center text-sm text-muted">
          Puente402 · Hecho desde LATAM · Hoy funciona en testnet (Base Sepolia), sin dinero real.
        </footer>
      </body>
    </html>
  );
}
