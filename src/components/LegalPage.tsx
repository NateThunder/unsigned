import { Reveal } from "./Reveal";
import styles from "./site.module.css";

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Array<[string, string]>;
}) {
  return (
    <>
      <section className={styles.simpleHero}>
        <Reveal>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </Reveal>
      </section>
      <article className={styles.legalContent}>
        {sections.map(([heading, body]) => (
          <Reveal key={heading}>
            <section>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          </Reveal>
        ))}
        <p className={styles.legalDate}>Drafted 8 June 2026.</p>
      </article>
    </>
  );
}
