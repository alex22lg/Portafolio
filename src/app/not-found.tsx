import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <span className={styles.star} aria-hidden="true">★</span>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>Esta página no existe (o todavía no).</p>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>
    </div>
  );
}
