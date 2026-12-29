"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";
import { Logo } from "./ui/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Track scroll: shadow on the bar, and highlight the link for the section
  // whose top has passed 40% of the screen height (the one being read).
  useEffect(() => {
    const tracked = navLinks.flatMap((link) =>
      link.sections.map((section) => ({ section, link: link.id })),
    );

    const update = () => {
      setScrolled(window.scrollY > 8);

      const line = window.innerHeight * 0.4;
      let current = "";
      for (const { section, link } of tracked) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= line) current = link;
      }
      // At the very bottom, the last section is the one in view.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = tracked[tracked.length - 1].link;
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-white/85 shadow-[0_1px_0_rgba(15,23,42,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-tight text-ink">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === id
                    ? "bg-blue-50 font-medium text-brand"
                    : "text-slate-600 hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200/70 bg-white/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-slate-100 py-3.5 text-base ${
                    active === id ? "font-medium text-brand" : "text-slate-700"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
