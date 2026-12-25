import styles from "./Document.module.css";

/** A plain page of reading: privacy, terms, support. */
export function Document({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <article className={styles.page}>
      <header>
        <h1>{title}</h1>
        {updated && <p>Last updated {updated}</p>}
      </header>
      <div className={styles.body}>{children}</div>
    </article>
  );
}
