import Image from "next/image";
import { links, site } from "@/config/site";
import brief from "@public/images/hero-morning-brief.webp";
import commitment from "@public/images/hero-commitment.webp";
import phone from "@public/images/hero-phone.webp";
import { Arrow, Check, Play } from "./icons";
import styles from "./Hero.module.css";

const assurances = [`${site.trialLength} days free`, "No card needed", "English, Hindi, Hinglish"];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.pill}>
            <span className={styles.badge}>New</span>
            AI WhatsApp chatbot. Your full assistant.
          </p>

          <h1 className={styles.title}>
            Meet {site.name}. <br />
            <em className={`lean ${styles.brand}`}>Fully automated</em> <br />
            <em className={`serif ${styles.brand}`}>AI chatbot,</em> <em className="serif">inside</em> <br />
            WhatsApp.
          </h1>

          <p className={styles.sub}>
            It handles your <em className="serif">follow-ups.</em>
          </p>

          <p className={styles.lede}>{site.lede}</p>

          <div className={styles.buttons}>
            <a href={links.signup} className={`btn btn-brand ${styles.primary}`}>
              Start for free <Arrow />
            </a>
            <a href={links.demoVideo} className={`btn ${styles.secondary}`}>
              <Play /> Watch 2-min demo
            </a>
          </div>

          <ul className={styles.assurances}>
            {assurances.map((text) => (
              <li key={text}>
                <Check /> {text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual}>
          <Image
            src={brief}
            alt="Morning brief, 7:30 AM. Good morning, 4 things matter today: board call at 11:00, quote due to Rahul, Meera waiting 2 days, GST filing Friday."
            className={styles.brief}
            unoptimized
            loading="eager"
          />
          <Image
            src={phone}
            alt={`A WhatsApp chat with ${site.name}. Asked to send Rahul a quote and find time with Priya, it sets a reminder, proposes Thursday, sends the invite and lists three people waiting for a reply.`}
            className={styles.phone}
            unoptimized
            preload
          />
          <Image
            src={commitment}
            alt="Commitment captured: “I'll share the site photos by Friday”. From chat with Sunil K., due Friday 6 PM."
            className={styles.commitment}
            unoptimized
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
