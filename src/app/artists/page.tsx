import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Callout } from "@/components/Callout";
import { PageHero } from "@/components/PageHero";
import { PathwayCard } from "@/components/PathwayCard";
import { Reveal } from "@/components/Reveal";
import { getPage, getPathways } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("artists");
export const metadata: Metadata = pageMetadata(page, "/artists");

export default function ArtistsPage() {
  const pathways = getPathways();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="studio"
        actions={<ButtonLink href="/apply">Apply as an Artist</ButtonLink>}
      />
      <section className={styles.section}>
        <Reveal className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Progression model</span>
          <h2>Start open. Progress with intention.</h2>
          <p>
            UP: Sessions is the accessible entry point. Hub, Festival and
            Mentoring are selected stages based on readiness, fit and available
            opportunities.
          </p>
        </Reveal>
        <div className={styles.pathwaysGrid}>
          {pathways.map((pathway, index) => (
            <Reveal key={pathway.slug} delay={index * 0.07}>
              <PathwayCard pathway={pathway} index={index} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className={`${styles.section} ${styles.eligibility}`}>
        <Reveal>
          <span className={styles.eyebrow}>Who can apply?</span>
          <h2>You bring the music. Not a perfect CV.</h2>
        </Reveal>
        <div className={styles.checkList}>
          {[
            "Solo artists, duos, bands, DJs, producers and collectives",
            "Every genre and creative direction",
            "Artists aged 16+; every participating group member must be 16+",
            "Scotland-first opportunities with applications welcomed across the UK",
            "No participation fee for any artist pathway",
          ].map((item) => (
            <Reveal key={item}>
              <p>{item}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Callout
        title="Not sure which pathway fits?"
        description="Apply once and tell us where you are now. We will use that context when suitable opportunities open."
        primaryLabel="Apply as an Artist"
        primaryHref="/apply"
        secondaryLabel="Read the FAQ"
        secondaryHref="/faq"
      />
    </>
  );
}
