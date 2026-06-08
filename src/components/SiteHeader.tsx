"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { SiteSettings } from "@/lib/types";
import styles from "./site.module.css";

const pathways = [
  ["UP: Sessions", "/artists/sessions"],
  ["UP: Hub", "/artists/hub"],
  ["UP: Festival", "/artists/festival"],
  ["UP: Mentoring", "/artists/mentoring"],
] as const;

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.siteHeader}>
      <Link
        href="/"
        className={styles.logoLink}
        aria-label="Unsigned Pathway home"
        onClick={closeMenu}
      >
        <Image
          src="/brand/unsigned-pathway-logo.png"
          width={180}
          height={120}
          alt="Unsigned Pathway"
          priority
        />
      </Link>
      <button
        className={styles.menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
        <span className={styles.srOnly}>Toggle navigation</span>
      </button>
      <nav
        id="site-navigation"
        aria-label="Primary navigation"
        className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          onClick={closeMenu}
        >
          About
        </Link>
        <details className={styles.navDropdown}>
          <summary>Artists</summary>
          <div className={styles.dropdownPanel}>
            <Link href="/artists" onClick={closeMenu}>
              Pathway overview
            </Link>
            {pathways.map(([label, href]) => (
              <Link key={href} href={href} onClick={closeMenu}>
                {label}
              </Link>
            ))}
          </div>
        </details>
        <Link
          href="/access-programme"
          aria-current={pathname === "/access-programme" ? "page" : undefined}
          onClick={closeMenu}
        >
          ACCESS Programme
        </Link>
        <Link
          href="/partnership"
          aria-current={pathname === "/partnership" ? "page" : undefined}
          onClick={closeMenu}
        >
          Partnership
        </Link>
        <details className={styles.navDropdown}>
          <summary>More</summary>
          <div className={styles.dropdownPanel}>
            <Link href="/faq" onClick={closeMenu}>
              FAQ
            </Link>
            <Link href="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </div>
        </details>
        <Link
          className={styles.headerCta}
          href={settings.globalCtaHref}
          onClick={closeMenu}
        >
          {settings.globalCtaLabel}
        </Link>
      </nav>
    </header>
  );
}
