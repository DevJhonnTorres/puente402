"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThreeBarsIcon, XIcon } from "@primer/octicons-react";
import { ButtonLink, Wordmark } from "./ui";

const LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#paso-a-paso", label: "Paso a paso" },
  { href: "/#demo", label: "Demo en vivo" },
  { href: "/#faq", label: "Preguntas" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- cerrar el menú móvil al navegar
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1200px] items-center justify-between px-5 md:px-12">
        <Link href="/" className="no-underline" aria-label="Puente402 inicio">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="py-1 text-[15px] text-muted no-underline transition-colors duration-200 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <ButtonLink href="/dashboard" variant="box">
            Abrir dashboard
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-line bg-white text-ink md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <XIcon size={18} /> : <ThreeBarsIcon size={18} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-line bg-white transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-[460px] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Móvil">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="border-b border-line px-5 py-4 font-display text-[22px] tracking-[-0.02em] text-ink no-underline hover:bg-surface"
            >
              {l.label}
            </Link>
          ))}
          <div className="p-5">
            <ButtonLink href="/dashboard" size="lg" className="w-full">
              Abrir dashboard
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
