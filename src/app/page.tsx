import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Callout } from "@/components/Callout";
import { EditorialVisual } from "@/components/EditorialVisual";
import { PathwayCard } from "@/components/PathwayCard";
import { Reveal } from "@/components/Reveal";
import { getPage, getPathways } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("home");

export const metadata: Metadata = pageMetadata(page, "/");

export default function Home() {
  const pathways = getPathways();

  return (
    <>
      <section className={styles.homeHero}>
        <Reveal className={styles.homeHeroCopy}>
          <span className={styles.eyebrow}>{page.eyebrow}</span>
          <h1>
            Creating
            <br />
            Pathways.
            <em>Changing Outcomes.</em>
          </h1>
          <p>{page.description}</p>
          <div className={styles.heroActions}>
            <ButtonLink href="/apply">Apply as an Artist</ButtonLink>
            <ButtonLink href="/partnership" variant="secondary">
              Partner with us
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className={styles.homeVisual} delay={0.15}>
          <Image
            className={styles.homeHeroArtwork}
            src="/images/artist dolective2.png"
            alt="Five emerging artists in a gritty blue and black painted collage"
            width={1448}
            height={1086}
            priority
            sizes="(max-width: 860px) 112vw, 58vw"
          />
        </Reveal>
      </section>

      <section className={styles.section}>
        <Reveal className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Our pathways</span>
          <h2>
            Four pathways. <em>One ecosystem.</em>
          </h2>
          <p>
            Enter where you are. Progress when you are ready. Every stage is
            artist-led and free to access.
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

      <section className={`${styles.section} ${styles.impactSection}`}>
        <Reveal className={styles.impactVisual}>
          <Image
            className={styles.impactImage}
            src="/images/image 2.png"
            alt="A live showcase crowd under cobalt stage lights"
            width={1448}
            height={1086}
            sizes="(max-width: 860px) 100vw, 38vw"
          />
        </Reveal>
        <Reveal className={styles.impactCopy}>
          <span className={styles.eyebrow}>Why it matters</span>
          <h2>The benefits of Unsigned Pathway.</h2>
          <p>
            Talent is everywhere. Access, confidence and credible opportunity
            are not. We build the conditions artists need to move forward.
          </p>
          <div className={styles.benefitList}>
            <Benefit title="Real opportunities" number="01">
              Live stages, wider audiences and practical routes into the next
              part of your career.
            </Benefit>
            <Benefit title="Creative development" number="02">
              Honest guidance around your sound, confidence, performance and
              artist identity.
            </Benefit>
            <Benefit title="Community and support" number="03">
              A network of artists, mentors and partners who understand the
              journey.
            </Benefit>
            <Benefit title="Access and inclusion" number="04">
              Free pathways designed to reduce gatekeeping rather than repeat
              it.
            </Benefit>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} ${styles.splitFeature}`}>
        <Reveal>
          <span className={styles.eyebrow}>Young people</span>
          <h2>ACCESS creates the room before asking young people to perform.</h2>
          <p>
            A structured workshop series for ages 11–18, delivered with schools
            and organisations and ending in a meaningful showcase.
          </p>
          <ButtonLink href="/access-programme" variant="secondary">
            Explore ACCESS
          </ButtonLink>
        </Reveal>
        <Reveal className={styles.featurePanel} delay={0.1}>
          <EditorialVisual
            variant="access"
            label="Young people collaborating in an artist-led creative workshop"
          />
        </Reveal>
      </section>

      <Callout
        title="Ready to make your next move?"
        description="Apply as an artist or help us create the next opportunity."
        primaryLabel="Apply as an Artist"
        primaryHref="/apply"
        secondaryLabel="Partner with us"
        secondaryHref="/partnership"
      />
    </>
  );
}

function Benefit({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className={styles.benefit}>
      <span>{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </article>
  );
}
