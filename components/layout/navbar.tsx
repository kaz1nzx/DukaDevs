"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { navigation } from "@/content/site";
import { cx } from "@/lib/cx";

/** Seção visível no momento, para marcar o item do menu. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Se a janela crescer com o menu aberto, ele fecha (o menu normal volta a aparecer).
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => dialogRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-line bg-ink" : "border-transparent",
      )}
    >
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link href="/#inicio" aria-label="Duka Devs, ir para o início">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigation.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    aria-current={current ? "location" : undefined}
                    className={cx(
                      "relative block px-4 py-2 text-[0.9375rem] transition-colors duration-200 hover:text-paper",
                      current ? "text-paper" : "text-mist",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "slash absolute -bottom-0.5 left-1/2 w-7 -translate-x-1/2 bg-signal transition-[scale,opacity] duration-400 ease-cut [--slash-h:4px]",
                        current ? "opacity-100" : "scale-x-0 opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ButtonLink href="/#contato" size="sm" className="max-sm:hidden">
            Solicitar orçamento
          </ButtonLink>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Abrir menu"
            className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center lg:hidden"
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-electric to-signal"
      />

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-ink text-paper backdrop:bg-transparent"
      >
        <div className="flex min-h-full flex-col">
          <div className="shell flex h-18 shrink-0 items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fechar menu"
              className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav
            aria-label="Menu do celular"
            className="shell flex grow flex-col justify-between pt-6 pb-8"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) dialogRef.current?.close();
            }}
          >
            <ul className="border-b border-line">
              {navigation.map((item) => (
                <li key={item.id} className="border-t border-line">
                  <Link
                    href={`/#${item.id}`}
                    className="block py-4 text-3xl font-semibold tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/#contato" className="mt-8 w-full">
              Solicitar orçamento
            </ButtonLink>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
