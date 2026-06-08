import type { Metadata } from "next";
import { ManagedForm } from "@/components/ManagedForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("contact");
export const metadata: Metadata = pageMetadata(page, "/contact");

export default function ContactPage() {
  const settings = getSiteSettings();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="community"
      />
      <section className={`${styles.section} ${styles.formSection}`}>
        <Reveal className={styles.formIntro}>
          <span className={styles.eyebrow}>Direct contact</span>
          <h2>Use the route that works for you.</h2>
          <p>
            The form is best for a structured enquiry. You can also email us
            directly or follow current activity on social media.
          </p>
          <div className={styles.contactLinks}>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <a href={settings.instagram} target="_blank" rel="noreferrer">
              Instagram @unsignedpathway
            </a>
            <a href={settings.tiktok} target="_blank" rel="noreferrer">
              TikTok @unsignedpathway
            </a>
          </div>
        </Reveal>
        <Reveal className={styles.formPanel} delay={0.08}>
          <ManagedForm kind="contact" />
        </Reveal>
      </section>
    </>
  );
}
