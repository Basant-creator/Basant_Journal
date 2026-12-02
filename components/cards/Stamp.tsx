import styles from "./stamp.module.css";

/**
 * Whether a project can still be visited, as a rubber stamp: LIVE, or
 * SOURCE ONLY when its site is gone and the code is all there is. Drawn in
 * the ink of whatever it is stamped on, so it reads on every field.
 */
export function Stamp({ live }: { live: boolean }) {
  return (
    <span className={styles.stamp} data-live={live ? "" : undefined}>
      {live ? "Live" : "Source only"}
    </span>
  );
}

/** What a source-only project offers instead of a live link. */
export const SOURCE_ONLY_NOTE = "No longer live: the code is the way in.";
