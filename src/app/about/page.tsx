import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Callout } from "@/components/Callout";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("about");
export const metadata: Metadata = pageMetadata(page, "/about");

const principles = [
  ["Artist-led", "The model is shaped by real creative experience, not distant assumptions about what artists need."],
  ["No gatekeeping", "The entry point is clear, the language is plain and access does not depend on knowing the right people."],
  ["Progress with purpose", "Every stage should build confidence, evidence, relationships or a credible next opportunity."],
  ["Community over competition", "Artists grow further when knowledge, stages and support move through the community."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="community"
        actions={<ButtonLink href="/artists">See the pathway</ButtonLink>}
      />
      <section className={`${styles.section} ${styles.editorialColumns}`}>
        <Reveal>
          <span className={styles.eyebrow}>Our purpose</span>
          <h2>Make the route visible.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className={styles.lead}>
            Unsigned Pathway exists because ability alone does not create
            access. Emerging artists also need somewhere to begin, trusted
            feedback, real stages, time to develop and people willing to open
            the next door.
          </p>
          <p>
            We connect those pieces through a pathway that begins with
            open-entry live sessions and can progress into structured
            development, wider platforms and artist-led mentoring.
          </p>
        </Reveal>
      </section>
      <section className={styles.darkSection}>
        <Reveal className={styles.sectionHeader}>
          <span className={styles.eyebrow}>How we work</span>
          <h2>Clear principles. Practical action.</h2>
        </Reveal>
        <div className={styles.principlesGrid}>
          {principles.map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className={`${styles.section} ${styles.registration}`}>
        <Reveal>
          <span className={styles.eyebrow}>Accountability</span>
          <h2>A registered Community Interest Company.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            Unsigned Pathway C.I.C. is designed to create community benefit
            through artist development, youth creativity and credible
            opportunity.
          </p>
        </Reveal>
      </section>
      <Callout
        title="Find the stage that fits where you are now."
        description="You do not need to arrive finished. You need a real place to begin."
        primaryLabel="Explore artist pathways"
        primaryHref="/artists"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
