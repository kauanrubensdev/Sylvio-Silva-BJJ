"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/icons/Instagram";
import { contato, doar, nav, site } from "@/lib/config";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ativo, setAtivo] = useState("#inicio");
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...nav.map(([, h]) => h), contato[1]].map((h) => h.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setAtivo(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      document.documentElement.style.overflow = "hidden";
      firstLinkRef.current?.focus();
    } else {
      document.documentElement.style.overflow = "";
      if (wasOpen.current) {
        wasOpen.current = false;
        menuBtnRef.current?.focus();
      }
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mq.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b border-white/10 transition-colors duration-300 ${
          scrolled || open
            ? "bg-black/95 backdrop-blur-md"
            : "bg-black/88 backdrop-blur-md"
        }`}
      >
        <div className="wrap flex h-full items-center justify-between gap-2 sm:gap-4">
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <Logo size={42} alt="" eager />
            <span className="leading-none">
              <span className="block font-display text-xl tracking-wide text-white md:text-2xl">
                Sylvio Silva
              </span>
              <span className="mt-0.5 block text-[0.65rem] font-semibold whitespace-nowrap uppercase tracking-[0.06em] text-ouro min-[400px]:tracking-[0.14em] sm:tracking-[0.2em] md:text-[0.6875rem]">
                Projeto Social
              </span>
            </span>
            <span className="sr-only"> — ir para o início</span>
          </a>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-3.5 lg:flex xl:gap-6"
          >
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={ativo === href ? "location" : undefined}
                className={`relative whitespace-nowrap py-2 text-[0.8125rem] font-medium tracking-wide transition-colors hover:text-ouro xl:text-sm ${
                  ativo === href ? "text-ouro" : "text-white/90"
                }`}
              >
                {label}
                {ativo === href && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-ouro"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
            <a
              href={doar[1]}
              className="btn btn-ouro min-h-10 whitespace-nowrap px-3.5 py-2 text-xs xl:px-5 xl:text-sm"
            >
              {doar[0]}
            </a>
            <a
              href={contato[1]}
              aria-current={ativo === contato[1] ? "location" : undefined}
              className="btn btn-linha min-h-10 whitespace-nowrap px-3.5 py-2 text-xs xl:px-5 xl:text-sm"
            >
              Fale conosco
            </a>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={doar[1]}
              onClick={() => setOpen(false)}
              className="btn btn-ouro min-h-9 px-3 py-1.5 text-xs whitespace-nowrap sm:min-h-10 sm:px-4"
            >
              {doar[0]}
            </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="grid size-11 place-items-center text-white transition-colors hover:text-ouro lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>
          </div>
        </div>
      </header>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu móvel"
          className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-black px-6 py-8 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {nav.map(([label, href], idx) => (
              <li key={href}>
                <a
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={href}
                  aria-current={ativo === href ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block py-4 font-display text-4xl tracking-wide transition-colors hover:text-ouro ${
                    ativo === href ? "text-ouro" : "text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4">
            <a
              href={doar[1]}
              onClick={() => setOpen(false)}
              className="btn btn-ouro w-full"
            >
              {doar[0]}
            </a>
            <a
              href={contato[1]}
              onClick={() => setOpen(false)}
              className="btn btn-linha w-full"
            >
              Fale conosco
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 text-sm font-medium text-nevoa transition-colors hover:text-ouro"
            >
              <InstagramIcon size={18} />
              <span>{site.instagramHandle}</span>
            </a>
          </div>
        </nav>
      )}
    </>
  );
}
