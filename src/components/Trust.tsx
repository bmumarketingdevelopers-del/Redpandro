import { site } from "@/config/site";
import { ShieldCheck } from "./icons";
import styles from "./Trust.module.css";

const promises = [
  ["You choose the chats", `${site.name} only reads the conversations you allow. Change access any time.`],
  ["Encrypted everywhere", `Data is encrypted in transit and at rest with ${site.encryption}.`],
  ["Never trains on your data", "Your messages are never sold or used to train public AI models."],
  ["Asks before it acts", "Nothing goes out in your name without your approval."],
];

export function Trust() {
  return (
    <section id="security" className={styles.section} aria-labelledby="trust-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Trust</p>
            <h2 id="trust-title" className={`heading ${styles.title}`}>
              Secure by design. <em className="lean">Private by</em> <br className="br-lg" />
              <em className="serif">default.</em>
            </h2>
          </div>
          <p className={styles.intro}>
            Your conversations are yours. {site.name} only sees what you allow, and you can take it all back with one message.
          </p>
        </div>

        <ul className={styles.grid}>
          {promises.map(([title, body]) => (
            <li key={title} className={styles.card}>
              <ShieldCheck className={styles.icon} />
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>

        <div className={styles.certs}>
          <h3>Trusted &amp; certified</h3>
          <ul>
            {site.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
