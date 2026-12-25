import Image from "next/image";
import Link from "next/link";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Image className={styles.ship} src="/ships/puffin.svg" alt="" width={120} height={120} unoptimized />
      <div className={styles.ground}>
        <p>
          Driftway is made by <a href="https://wasath.site">Wasath</a>.
        </p>
        <nav aria-label="Footer">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
