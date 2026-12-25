import { destinations } from "@/lib/fleet";
import styles from "./Departures.module.css";

export function Departures() {
  return (
    <section className={styles.section}>
      <h2>Now boarding</h2>
      <ol className={styles.board}>
        {destinations.map((place) => (
          <li key={place.name}>
            <span className={styles.minutes}>{place.minutes}</span>
            <span className={styles.name}>{place.name}</span>
            <span className={styles.note}>{place.note}</span>
          </li>
        ))}
      </ol>
      <p>Those are the usual flight times in minutes. Turn the dial for anything from 5 minutes to 3 hours.</p>
    </section>
  );
}
