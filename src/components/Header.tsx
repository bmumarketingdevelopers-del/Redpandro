"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { links, nav, site } from "@/config/site";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {nav.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={links.login} className={styles.login}>
            Log in
          </a>
          <a href={links.signup} className={`btn btn-dark ${styles.cta}`}>
            Start free
          </a>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={styles.menu} aria-label="Mobile" hidden={!open}>
        {[...nav, { label: "Log in", href: links.login }].map((item) => (
          <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
