"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/landing/icons";
import type { Copies } from "@/lib/copy";
import { ThemeToggle } from "./theme-toggle";
import "./header.css";

type Menu = Copies["menu"]["menu"];

/** The address of a new article is only known once someone opens it. */
export function SiteHeader({ menu }: { menu: Menu }) {
  return (
    <Suspense fallback={<Header menu={menu} pathname="" />}>
      <CurrentHeader menu={menu} />
    </Suspense>
  );
}

function CurrentHeader({ menu }: { menu: Menu }) {
  return <Header menu={menu} pathname={usePathname()} />;
}

function Header({ menu, pathname }: { menu: Menu; pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const close = () => setMenuOpen(false);
  function current(href: string) {
    if (href === pathname) return "page" as const;
    // Service pages sit under the "Services" link.
    if (href === "/#services" && pathname.startsWith("/services/")) {
      return menu.links.some((link) => link.href === pathname)
        ? undefined
        : true;
    }
    return undefined;
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="vd-container">
        <div className="vh-nav" ref={navRef}>
          <Link
            className="vh-brand"
            href="/"
            aria-label="Vibrancy Digital home"
            onClick={close}
          >
            <BrandMark className="vh-brand-mark" />
            Vibrancy Digital
          </Link>
          <nav className="vh-links" aria-label="Primary">
            {menu.links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                aria-current={current(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="vh-actions">
            <ThemeToggle className="vh-toggle" />
            <Link
              className="vh-contact"
              href="/contact"
              aria-current={current("/contact")}
            >
              {menu.contact}
            </Link>
            <Link className="vh-book" href="/contact">
              {menu.book}
            </Link>
            <button
              ref={menuBtnRef}
              className="vh-menu-btn"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2.5 5.5h13M2.5 12.5h13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="vh-sheet"
                aria-label="Mobile"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {menu.links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    aria-current={current(link.href)}
                    onClick={close}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  aria-current={current("/contact")}
                  onClick={close}
                >
                  {menu.contact}
                </Link>
                <Link className="vh-book" href="/contact" onClick={close}>
                  {menu.book}
                </Link>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
