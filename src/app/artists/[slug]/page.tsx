import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { Callout } from "@/components/Callout";
import { EditorialVisual } from "@/components/EditorialVisual";
import { Reveal } from "@/components/Reveal";
import { getPathway, getPathways } from "@/lib/content";
import styles from "@/components/site.module.css";

export function generateStaticParams() {
  return getPathways().map((pathway) => ({ slug: pathway.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pathway = getPathways().find((item) => item.slug === slug);
  if (!pathway) return {};
  return {
    title: pathway.name,
    description: pathway.summary,
    alternates: { canonical: `/artists/${pathway.slug}` },
  };
}

export default async function PathwayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = getPathways().some((item) => item.slug === slug);
  if (!exists) notFound();
  const pathway = getPathway(slug);

  return (
    <>
      <section className={styles.pathwayHero}>
        <Reveal className={styles.pathwayHeroCopy}>
          <span className={styles.eyebrow}>{pathway.stage}</span>
          <span className={styles.status} data-status={pathway.status}>
            {pathway.status === "coming-soon" ? "Coming soon" : pathway.status}
          </span>
          <h1>{pathway.name}</h1>
          <p className={styles.lead}>{pathway.summary}</p>
          <div className={styles.heroActions}>
            <ButtonLink href={pathway.ctaHref}>{pathway.ctaLabel}</ButtonLink>
            <ButtonLink href="/artists" variant="secondary">
              View all pathways
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className={styles.pathwayHeroVisual} delay={0.12}>
          <EditorialVisual
            variant={pathway.visual}
            label={`${pathway.name} artist pathway`}
          />
        </Reveal>
      </section>
      <section className={`${styles.section} ${styles.editorialColumns}`}>
        <Reveal>
          <span className={styles.eyebrow}>{pathway.eyebrow}</span>
          <h2>What this stage is for.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className={styles.lead}>{pathway.description}</p>
        </Reveal>
      </section>
      <section className={styles.outcomesSection}>
        <Reveal>
          <span className={styles.eyebrow}>What you can gain</span>
          <h2>Practical outcomes, not vague promises.</h2>
        </Reveal>
        <div className={styles.outcomesGrid}>
          {pathway.outcomes.map((outcome, index) => (
            <Reveal key={outcome} delay={index * 0.06}>
              <article>
                <span>0{index + 1}</span>
                <p>{outcome}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Callout
        title={
          pathway.status === "coming-soon"
            ? "Put yourself on our radar."
            : "Take the next step."
        }
        description={
          pathway.status === "coming-soon"
            ? "Register your interest now and we can contact suitable artists when this stage opens."
            : "Tell us about your music, your goals and what would help you move forward."
        }
        primaryLabel={pathway.ctaLabel}
        primaryHref={pathway.ctaHref}
        secondaryLabel="Ask a question"
        secondaryHref="/contact"
      />
    </>
  );
}
