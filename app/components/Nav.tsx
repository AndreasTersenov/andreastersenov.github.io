"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SpikeMark from "./SpikeMark";
import ThemeToggle from "./ThemeToggle";

const items = [
  { href: "/",             label: "about" },
  { href: "/publications", label: "publications" },
  { href: "/repositories", label: "repositories" },
  { href: "/cv",           label: "cv" },
  { href: "/presentations", label: "presentations" },
  { href: "/teaching",     label: "teaching" },
  { href: "/academy",      label: "academy" },
  { href: "/blog",         label: "blog" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the small-screen menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav-shell">
      <div className="container-1200 nav-row">
        <Link href="/" className="nav-brand" aria-label="Andreas Tersenov — home">
          <SpikeMark />
          <span className="name">Andreas Tersenov</span>
        </Link>
        <nav id="site-nav" className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {items.map((it) => {
            const active = it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={`nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {it.label}
              </Link>
            );
          })}
          <Link href="/contact" className="nav-link nav-link-contact" onClick={() => setOpen(false)}>
            get in touch
          </Link>
        </nav>
        <div className="nav-cta">
          <ThemeToggle />
          <Link className="btn btn-primary" href="/contact">
            Get in touch
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
