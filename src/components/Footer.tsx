import Link from "next/link";
import { Wordmark } from "./ui";

const colTitle = "mb-5 font-mono text-[12px] uppercase tracking-[0.25em] text-label";
const colLink = "block py-1.5 text-[15px] text-muted no-underline transition-colors duration-200 hover:text-ink";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-white px-5 pb-8 pt-16 md:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-12">
          <div>
            <Link href="/" className="mb-3 inline-block no-underline" aria-label="Puente402 inicio">
              <Wordmark size="lg" />
            </Link>
            <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.2em] text-label">
              by{" "}
              <a href="https://zynexlabs.tech" target="_blank" rel="noopener noreferrer" className="text-ink no-underline hover:text-blue">
                Zynex Labs
              </a>
            </p>
            <p className="max-w-[360px] text-[16px] leading-[1.7] text-muted">
              Puente402 · Hecho desde LATAM · Hoy funciona en testnet (Base Sepolia), sin dinero real.
            </p>
          </div>

          <div>
            <div className={colTitle}>Producto</div>
            <Link href="/#como-funciona" className={colLink}>Cómo funciona</Link>
            <Link href="/#paso-a-paso" className={colLink}>Paso a paso</Link>
            <Link href="/#demo" className={colLink}>Demo en vivo</Link>
            <Link href="/#faq" className={colLink}>Preguntas</Link>
          </div>

          <div>
            <div className={colTitle}>Empezar</div>
            <Link href="/dashboard" className={colLink}>Abrir dashboard</Link>
            <a href="/api/trm" className={colLink}>/api/trm</a>
          </div>
        </div>

        <div className="border-t border-line pt-6 font-mono text-[12px] tracking-[0.1em] text-label">
          PUENTE402 · BASE SEPOLIA · LATAM → WORLD
        </div>
      </div>
    </footer>
  );
}
