"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/projets", label: "Projets" },
  { href: "/transparence", label: "Transparence" },
  { href: "/blog", label: "Actualités" },
  { href: "/contact", label: "Contact" },
  { href: "/demande-aide", label: "Demande d'aide" },
];

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative flex h-16 w-16 items-center justify-center">
            {/* Place le fichier logo dans /public/jp-logo.png */}
            <Image
              src="/jp-logo.png"
              alt="Logo JP Jeunesse et Progrès"
              width={72}
              height={72}
              className="object-contain"
              priority
            />
          </span>
          <span className="text-sm font-semibold text-[#004B9B] md:text-base">
            Jeunesse et Progrès
          </span>
        </Link>

        <button
          className="inline-flex items-center justify-center rounded md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
        >
          <span className="h-0.5 w-6 bg-slate-900" />
        </button>

        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  active
                    ? "text-[#004B9B]"
                    : "text-slate-600 hover:text-[#004B9B]"
                }
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/don"
            className="rounded-full bg-[#F7B500] px-4 py-1.5 text-sm font-semibold text-[#003366] shadow hover:bg-[#ffca26]"
          >
            Faire un don
          </Link>
        </nav>
      </div>

      {open && (
        <nav className="border-t bg-white px-4 pb-4 pt-2 text-sm font-medium md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-700"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/don"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#F7B500] px-4 py-1.5 text-sm font-semibold text-[#003366] shadow hover:bg-[#ffca26]"
            >
              Faire un don
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}


