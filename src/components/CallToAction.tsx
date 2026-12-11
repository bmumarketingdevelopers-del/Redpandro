import { links, site } from "@/config/site";
import { Arrow } from "./icons";
import styles from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section id="pricing" className={styles.section} aria-labelledby="cta-title">
      <div className={`container ${styles.panel}`}>
        <h2 id="cta-title" className={styles.title}>
          Put {site.name} to work <br />
          <em className="serif">while you sleep.</em>
        </h2>
        <p className={styles.terms}>
          {site.trialLength} days free, then {site.price}/month. No card needed. Cancel anytime.
        </p>
        <div className={styles.buttons}>
          <a href={links.signup} className={`btn btn-dark ${styles.primary}`}>
            Start for free <Arrow />
          </a>
          <a href={links.googlePlay} className={`btn ${styles.secondary}`}>
            Get it on Google Play
          </a>
        </div>
      </div>
    </section>
  );
}
