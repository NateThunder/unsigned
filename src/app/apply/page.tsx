import type { Metadata } from "next";
import { ManagedForm } from "@/components/ManagedForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import {
  applicationStatusLabel,
  canSubmitApplication,
} from "@/lib/application";
import { getPage, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/site.module.css";

const page = getPage("apply");
const pathwayOptions = new Set([
  "sessions",
  "hub",
  "festival",
  "mentoring",
  "not-sure",
]);

export const metadata: Metadata = pageMetadata(page, "/apply");

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ pathway?: string }>;
}) {
  const settings = getSiteSettings();
  const { pathway = "" } = await searchParams;
  const defaultPathway = pathwayOptions.has(pathway) ? pathway : "";
  const isOpen = canSubmitApplication(settings.applicationStatus);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        visual="performance"
      />
      <section className={`${styles.section} ${styles.applicationIntro}`}>
        <Reveal>
          <span
            className={styles.applicationBadge}
            data-status={settings.applicationStatus}
          >
            {applicationStatusLabel(settings.applicationStatus)}
          </span>
          <h2>Before you begin.</h2>
        </Reveal>
        <div className={styles.applicationFacts}>
          {[
            "You must be aged 16 or over. Every member taking part in a group opportunity must also be 16+.",
            "Applications are welcome from solo artists, groups, DJs and producers across every genre.",
            "Opportunities are Scotland-first, but artists based elsewhere in the UK may apply.",
            "There is no fee to apply or participate in an artist pathway.",
            "Music and performance samples are shared as links. We do not accept file uploads.",
          ].map((fact) => (
            <Reveal key={fact}>
              <p>{fact}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className={`${styles.section} ${styles.formSection}`}>
        <Reveal className={styles.formIntro}>
          <span className={styles.eyebrow}>Five-minute application</span>
          <h2>Tell us where you are now.</h2>
          <p>{settings.applicationStatusMessage}</p>
          <p className={styles.smallPrint}>
            Submitting does not guarantee a place. We will contact artists when
            there is a suitable opportunity or useful next step.
          </p>
        </Reveal>
        <Reveal className={styles.formPanel} delay={0.08}>
          {isOpen ? (
            <ManagedForm
              kind="artist-application"
              defaultPathway={defaultPathway}
            />
          ) : (
            <div className={styles.closedPanel}>
              <span>{applicationStatusLabel(settings.applicationStatus)}</span>
              <h2>Applications are not being accepted right now.</h2>
              <p>{settings.applicationStatusMessage}</p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </div>
          )}
        </Reveal>
      </section>
    </>
  );
}
