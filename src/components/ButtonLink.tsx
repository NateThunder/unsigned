import Link from "next/link";
import Image from "next/image";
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
      {(variant === "light" || variant === "secondary") && (
        <Image
          className={styles.buttonFrame}
          src={
            variant === "light"
              ? "/backgrounds/rag box.png"
              : "/backgrounds/black rag.png"
          }
          alt=""
          width={variant === "light" ? 1774 : 1565}
          height={variant === "light" ? 887 : 537}
        />
      )}
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}
