import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./site.module.css";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
}) {
  return (
    <Link className={`${styles.button} ${styles[variant]}`} href={href}>
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}
