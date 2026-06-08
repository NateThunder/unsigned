import type { Metadata } from "next";
import { Callout } from "@/components/Callout";
import { Reveal } from "@/components/Reveal";
import styles from "@/components/site.module.css";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about eligibility, cost, pathways, applications, ACCESS and partnerships.",
  alternates: { canonical: "/faq" },
};

const questions = [
  ["Who can apply as an artist?", "Solo artists, duos, bands, groups, DJs, producers and collectives aged 16+ may apply. Every group member participating in an opportunity must be at least 16."],
  ["Do you only support certain genres?", "No. Unsigned Pathway is open to every genre and creative direction. Use your own words to describe your sound."],
  ["Is it free?", "Yes. There is no fee to apply for or participate in the artist pathways described on this website."],
  ["Do I need professional recordings?", "No. Share the strongest useful link you currently have. A live clip, demo, rehearsal recording or released track can all provide context."],
  ["Can I apply directly to UP: Hub, Festival or Mentoring?", "You can register your interest through the artist application. UP: Sessions is the open entry point; later stages are selected according to readiness, fit and available opportunities."],
  ["Does an application guarantee a place?", "No. Applications help us understand your work and goals. We contact artists when a suitable opportunity or next step is available."],
  ["Is Unsigned Pathway Scotland-only?", "Delivery is Scotland-first, while artist applications are welcomed from across the UK. Location and practical travel requirements are considered for each opportunity."],
  ["What is the ACCESS Programme?", "ACCESS is a structured music and creativity workshop series for young people aged 11-18, commissioned through schools and organisations and designed to finish with a live or recorded sharing opportunity."],
  ["How can an organisation partner with you?", "Use the partnership enquiry to outline your organisation, location, timeframe and how you would like to support delivery, stages, referrals, funding or artist opportunities."],
  ["How long will you keep form information?", "Artist applications and enquiries are retained for up to 12 months unless there is a legal or active operational reason to keep them longer. Newsletter records are kept until unsubscribe or removal."],
];

export default function FaqPage() {
  return (
    <>
      <section className={styles.simpleHero}>
        <Reveal>
          <span className={styles.eyebrow}>FAQ</span>
          <h1>Clear answers. No hidden rules.</h1>
          <p>
            The most common questions about applying, progression, ACCESS and
            partnership.
          </p>
        </Reveal>
      </section>
      <section className={`${styles.section} ${styles.faqList}`}>
        {questions.map(([question, answer], index) => (
          <Reveal key={question} delay={(index % 3) * 0.03}>
            <details>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {question}
              </summary>
              <p>{answer}</p>
            </details>
          </Reveal>
        ))}
      </section>
      <Callout
        title="Still need an answer?"
        description="Send a direct question and we will route it to the right part of the team."
        primaryLabel="Contact us"
        primaryHref="/contact"
        secondaryLabel="Apply as an Artist"
        secondaryHref="/apply"
      />
    </>
  );
}
