import type { ReactNode } from "react";
import type { VisualVariant } from "./EditorialVisual";
import { EditorialVisual } from "./EditorialVisual";
import { Reveal } from "./Reveal";
import styles from "./site.module.css";

export function PageHero({
  eyebrow,
  title,
  description,
  visual = "performance",
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  visual?: VisualVariant;
  actions?: ReactNode;
}) {
  return (
    <section className={styles.pageHero}>
      <Reveal className={styles.pageHeroCopy}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {actions && <div className={styles.heroActions}>{actions}</div>}
      </Reveal>
      <Reveal className={styles.pageHeroVisual} delay={0.12}>
        <EditorialVisual
          variant={visual}
          label={`${title} — editorial music and community artwork`}
        />
      </Reveal>
    </section>
  );
}
