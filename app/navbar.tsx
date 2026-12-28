"use client";

import { useEffect, useRef, useState } from "react";

const sections = ["Projects", "About", "Contact"];

export function Navbar({ sectionPrefix = "" }: { sectionPrefix?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 641px)");
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-scrolled={scrolled} data-open={open}>
      <nav className="site-nav" aria-label="Main navigation">
        <a href={`${sectionPrefix}#top`} className="wordmark" aria-label="Nicolas Angelo — back to top" onClick={() => setOpen(false)}>
          <span className="wordmark-initials" aria-hidden="true">
            N.A.<span className="wordmark-swash">l</span>
          </span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="menu-glyph" aria-hidden="true"><i /><i /><i /></span>
        </button>
        <ul id="site-links" className="site-links">
          {sections.map((section) => (
            <li key={section}>
              <a href={`${sectionPrefix}#${section.toLowerCase()}`} onClick={() => setOpen(false)}>{section}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
