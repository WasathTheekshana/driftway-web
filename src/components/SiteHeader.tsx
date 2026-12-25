import Link from "next/link";
import { site } from "@/lib/site";
import { RouteMark } from "./RouteMark";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <RouteMark className={styles.mark} />
        Driftway
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/#fleet">Fleet</Link>
        <Link href="/#crew">Crew</Link>
        <Link href="/#price">Price</Link>
        <Link href="/support">Support</Link>
      </nav>
      {site.appStoreUrl ? (
        <a className={styles.status} href={site.appStoreUrl}>
          Get the app
        </a>
      ) : (
        <span className={styles.status}>Coming soon</span>
      )}
      <span className={styles.progress} aria-hidden="true" />
    </header>
  );
}
