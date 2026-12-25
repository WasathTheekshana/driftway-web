import styles from "./Phone.module.css";

export function Phone({ children }: { children: React.ReactNode }) {
  return <div className={styles.phone}>{children}</div>;
}
