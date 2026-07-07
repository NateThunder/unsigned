import Image from "next/image";
import { ButtonLink } from "./ButtonLink";
import styles from "./site.module.css";

export function Callout({
  eyebrow = "Ready to take the next step?",
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className={styles.callout}>
      <Image
        className={styles.calloutFrame}
        src="/backgrounds/blue strip.png"
        alt=""
        width={2094}
        height={353}
      />
      <div className={styles.calloutMark}>✦</div>
      <div className={styles.calloutCopy}>
        <span>{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className={styles.calloutActions}>
        <ButtonLink href={primaryHref} variant="light">
          {primaryLabel}
        </ButtonLink>
        {secondaryLabel && secondaryHref && (
          <ButtonLink href={secondaryHref} variant="secondary">
            {secondaryLabel}
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
