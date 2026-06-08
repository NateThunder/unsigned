import styles from "./site.module.css";

export type VisualVariant =
  | "performance"
  | "studio"
  | "crowd"
  | "community"
  | "access";

export function EditorialVisual({
  variant,
  label,
  className = "",
}: {
  variant: VisualVariant;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`${styles.editorialVisual} ${styles[variant]} ${className}`}
      role="img"
      aria-label={label}
    >
      <div className={styles.stageGlow} />
      <div className={styles.paintBlock} />
      <div className={styles.artistFigure}>
        <span className={styles.figureHead} />
        <span className={styles.figureBody} />
        <span className={styles.figureArm} />
      </div>
      <div className={styles.supportingFigures}>
        <span />
        <span />
        <span />
      </div>
      <div className={styles.visualLine} />
      <div className={styles.visualCaption}>
        <span>Our pathways.</span>
        <strong>Their future.</strong>
      </div>
    </div>
  );
}
