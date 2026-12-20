"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-[100] border-b border-[#292925] bg-night text-white transition-shadow ${
        scrolled ? "shadow-[0_12px_32px_rgba(0,0,0,0.38)]" : ""
      }`}
    >
      <div className="relative mx-auto flex min-h-[72px] w-full max-w-[1180px] items-center gap-6 px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          aria-label={`${profile.name}, inicio`}
          className="flex shrink-0 items-center gap-3 no-underline"
          onClick={() => setOpen(false)}
        >
          <span
            className="grid h-9 w-9 place-items-center rounded-[9px] bg-gold font-display text-[0.95rem] font-black text-night"
            aria-hidden="true"
          >
            {profile.initials}
          </span>
          <span className="font-display font-extrabold leading-tight tracking-tight">
            {profile.name}
            <small className="hidden font-mono text-[0.62rem] font-normal uppercase tracking-[0.08em] text-zinc-400 sm:block">
              {profile.role}
            </small>
          </span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="ml-auto grid h-11 w-11 place-items-center rounded-[9px] border border-[#3a3a36] text-xl transition hover:border-gold hover:bg-[#1a1a16] md:hidden"
          aria-expanded={open}
          aria-controls="navLinks"
          aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>

        <nav
          id="navLinks"
          aria-label="Secciones del portafolio"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col items-stretch gap-1 border-b border-[#292925] bg-night px-5 py-4 md:static md:ml-auto md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {navLinks.map((link) => {
            const isActive = active === link.href;

            if (link.cta) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-flex min-h-11 items-center rounded-lg bg-gold px-4 py-2 text-sm font-extrabold text-night no-underline transition hover:brightness-105 md:ml-2 md:mt-0"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`relative inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold no-underline transition md:min-h-10 ${
                  isActive
                    ? "bg-[#1d1d19] text-white shadow-[inset_3px_0_0_#f0c21a] md:bg-transparent md:shadow-none md:after:absolute md:after:inset-x-3 md:after:bottom-1 md:after:h-[2px] md:after:origin-left md:after:bg-gold md:after:content-['']"
                    : "text-zinc-200 hover:bg-[#22221f] hover:text-white md:hover:bg-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
