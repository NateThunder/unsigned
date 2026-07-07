import Link from "next/link";
import type { Pathway } from "@/lib/types";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./site.module.css";

export function PathwayCard({
  pathway,
  index,
}: {
  pathway: Pathway;
  index: number;
}) {
  return (
    <article className={styles.pathwayCard}>
      <div className={styles.pathwayNumber}>0{index + 1}</div>
      <span className={styles.status} data-status={pathway.status}>
        {pathway.status === "coming-soon" ? "Coming soon" : pathway.status}
      </span>
      <div className={styles.pathwayCardCopy}>
        <h3>{pathway.name}</h3>
        <span className={styles.pathwayStage}>{pathway.stage}</span>
        <p>{pathway.summary}</p>
        <Link href={`/artists/${pathway.slug}`}>
          Explore pathway <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
