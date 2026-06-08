import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/lib/types";
import { ManagedForm } from "./ManagedForm";
import styles from "./site.module.css";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className={styles.siteFooter}>
      <section className={styles.newsletter}>
        <div>
          <span className={styles.eyebrow}>Stay connected</span>
          <h2>Hear about sessions, opportunities and events.</h2>
        </div>
        <ManagedForm kind="newsletter" />
      </section>
      <div className={styles.footerGrid}>
        <div>
          <Image
            src="/brand/unsigned-pathway-logo.png"
            width={150}
            height={100}
            alt="Unsigned Pathway"
          />
          <p>{settings.footerStatement}</p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/artists">Artist pathways</Link>
          <Link href="/access-programme">ACCESS Programme</Link>
          <Link href="/partnership">Partnership</Link>
          <Link href="/apply">Apply</Link>
        </div>
        <div>
          <strong>Connect</strong>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={settings.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={settings.tiktok} target="_blank" rel="noreferrer">
            TikTok
          </a>
          <Link href="/contact">Contact form</Link>
        </div>
        <div>
          <strong>Information</strong>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/accessibility">Accessibility</Link>
          {settings.companyNumber && <span>CIC {settings.companyNumber}</span>}
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 Unsigned Pathway. All rights reserved.</span>
        <span>Artist-led. No gatekeeping.</span>
      </div>
    </footer>
  );
}
