import { links, site } from "@/config/site";
import { Arrow } from "./icons";
import styles from "./AnnouncementBar.module.css";

export function AnnouncementBar() {
  return (
    <p className={styles.bar}>
      <span>
        New: {site.name} for Business answers your customers on WhatsApp, 24/7{" "}
        <a href={links.business} className={styles.link}>
          Learn more <Arrow className={styles.arrow} />
        </a>
      </span>
    </p>
  );
}
