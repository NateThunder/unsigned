import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { ManagedForm } from "@/components/ManagedForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("partnership");
export const metadata: Metadata = pageMetadata(page, "/partnership");

const partnerRoutes = [
  ["Schools and youth settings", "Commission ACCESS delivery or create referral routes for young people who need a credible creative opportunity."],
  ["Venues and festivals", "Offer stages, production support and audience-building opportunities for artists ready for a wider platform."],
  ["Community organisations", "Connect local knowledge, trusted relationships and creative delivery around shared outcomes."],
  ["Funders and sponsors", "Help sustain free artist pathways and high-quality youth programmes with measurable community benefit."],
];

export default function PartnershipPage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="community"
        actions={
          <ButtonLink href="#partnership-enquiry">Start an enquiry</ButtonLink>
        }
      />
      <section className={styles.section}>
        <Reveal className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Ways to work together</span>
          <h2>Bring what you have. Build what is missing.</h2>
          <p>
            Strong partnerships turn rooms, resources and relationships into
            opportunities artists and young people can actually use.
          </p>
        </Reveal>
        <div className={styles.partnerGrid}>
          {partnerRoutes.map(([title, body], index) => (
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
      <section className={styles.darkSection}>
        <Reveal className={styles.editorialColumns}>
          <div>
            <span className={styles.eyebrow}>What matters to us</span>
            <h2>Opportunity has to be credible.</h2>
          </div>
          <div>
            <p className={styles.lead}>
              We prioritise partnerships with a clear benefit for artists or
              young people, realistic delivery expectations and respect for the
              communities involved.
            </p>
            <p>
              We do not use unpaid artist exposure as a substitute for a proper
              opportunity. Budgets, responsibilities, safeguarding, access and
              credit are discussed early.
            </p>
          </div>
        </Reveal>
      </section>
      <section
        id="partnership-enquiry"
        className={`${styles.section} ${styles.formSection}`}
      >
        <Reveal className={styles.formIntro}>
          <span className={styles.eyebrow}>Partnership enquiry</span>
          <h2>What could we build together?</h2>
          <p>
            A short, qualified enquiry helps us understand the organisation,
            opportunity and practical timeframe before arranging a
            conversation.
          </p>
        </Reveal>
        <Reveal className={styles.formPanel} delay={0.08}>
          <ManagedForm kind="partnership-enquiry" />
        </Reveal>
      </section>
    </>
  );
}
