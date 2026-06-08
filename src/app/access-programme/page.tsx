import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { ManagedForm } from "@/components/ManagedForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("access");
export const metadata: Metadata = pageMetadata(page, "/access-programme");

const stages = [
  ["Discover", "Create a safe, relevant introduction to music-making, performance and creative identity."],
  ["Develop", "Build confidence and practical skills through a connected series of artist-led workshops."],
  ["Share", "Work towards a live or recorded showcase that gives the group a meaningful finish line."],
];

export default function AccessProgrammePage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="access"
        actions={
          <ButtonLink href="#access-enquiry">Enquire about ACCESS</ButtonLink>
        }
      />
      <section className={`${styles.section} ${styles.editorialColumns}`}>
        <Reveal>
          <span className={styles.eyebrow}>For ages 11–18</span>
          <h2>Structured enough to progress. Flexible enough to fit the group.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className={styles.lead}>
            ACCESS is commissioned by schools, youth services and community
            organisations. Delivery is shaped around the setting while keeping
            a clear creative journey from first workshop to final sharing.
          </p>
          <p>
            Sessions can explore songwriting, performance, recording,
            confidence, collaboration and the wider creative industries.
            Safeguarding responsibilities and delivery logistics are agreed
            with the commissioning organisation before a programme begins.
          </p>
        </Reveal>
      </section>
      <section className={styles.processSection}>
        <Reveal className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Programme shape</span>
          <h2>Discover. Develop. Share.</h2>
        </Reveal>
        <div className={styles.processGrid}>
          {stages.map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="access-enquiry" className={`${styles.section} ${styles.formSection}`}>
        <Reveal className={styles.formIntro}>
          <span className={styles.eyebrow}>Programme enquiry</span>
          <h2>Tell us about your setting.</h2>
          <p>
            Share the group, location, timeframe and what you want young people
            to gain. We will use that information to explore a suitable delivery
            model.
          </p>
          <a href="mailto:hello@unsignedpathway.com">
            hello@unsignedpathway.com
          </a>
        </Reveal>
        <Reveal className={styles.formPanel} delay={0.08}>
          <ManagedForm kind="access-enquiry" />
        </Reveal>
      </section>
    </>
  );
}
