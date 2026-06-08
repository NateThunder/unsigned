import { ButtonLink } from "@/components/ButtonLink";
import styles from "@/components/site.module.css";

export default function NotFound() {
  return (
    <section className={styles.notFound}>
      <span>404</span>
      <h1>This pathway does not exist.</h1>
      <p>The page may have moved, or the link may be incomplete.</p>
      <ButtonLink href="/">Return home</ButtonLink>
    </section>
  );
}
