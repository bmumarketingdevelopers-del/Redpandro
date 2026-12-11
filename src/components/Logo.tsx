import { site } from "@/config/site";
import styles from "./Logo.module.css";

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className={styles.logo}>
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="13" stroke="var(--brand)" strokeWidth="2" />
        <circle cx="14" cy="14" r="5" fill="var(--brand)" />
        <circle cx="24" cy="8" r="2.6" fill="var(--ink)" />
      </svg>
      {site.name}
    </span>
  );
}
