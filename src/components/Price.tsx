import { site } from "@/lib/site";
import styles from "./Price.module.css";

export function Price() {
  return (
    <section id="price" className={styles.section}>
      <div className={styles.pass}>
        <div className={styles.main}>
          <h2>Seven days free. Then {site.price}, once.</h2>
          <p>
            Everything works during the free week and you&rsquo;re not charged when it ends. Pay once if you want to keep
            flying. There&rsquo;s no subscription.
          </p>
          <p>
            Coin packs are optional and only buy ships, which you can also earn by finishing sessions. Prices are in US
            dollars and vary by country.
          </p>
        </div>
        <div className={styles.stub}>
          {site.appStoreUrl ? (
            <a className="key" href={site.appStoreUrl}>
              Download on the App Store
            </a>
          ) : (
            <p className={styles.soon}>Coming soon to the App Store</p>
          )}
          <p>iPhone with iOS 17 or later. Apple Watch with watchOS 10 or later.</p>
          <span className={styles.bars} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
