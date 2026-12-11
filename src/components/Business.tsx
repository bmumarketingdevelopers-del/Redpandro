import { links, site } from "@/config/site";
import { Arrow } from "./icons";
import styles from "./Business.module.css";

const steps = [
  ["Instant reply", "Answers from your catalogue and FAQs in seconds"],
  ["Qualify the lead", "Asks budget, timeline and needs, then scores the lead"],
  ["Book the meeting", "Offers live slots from your team calendar"],
  ["Hand over warm", "Passes to a human with the full conversation summary"],
];

export function Business() {
  return (
    <section id="business" className={styles.section} aria-labelledby="business-title">
      <div className={`container ${styles.panel}`}>
        <div>
          <p className={styles.badge}>{site.name} for Business</p>
          <h2 id="business-title" className={`heading ${styles.title}`}>
            Your customers <br className="br-lg" />
            message you. <br className="br-lg" />
            <em className="lean">{site.name}</em> <em className="serif">answers, 24/7.</em>
          </h2>
          <p className={styles.intro}>
            Connect your WhatsApp Business number and {site.name} becomes an agent trained on your catalogue, prices and
            policies. It replies instantly in the customer&apos;s language, qualifies leads, books appointments and
            hands over to your team with full context.
          </p>
          <a href={links.businessDemo} className={`btn btn-brand ${styles.cta}`}>
            Book a business demo <Arrow />
          </a>
        </div>

        <div>
          <p className={styles.label}>Every enquiry, handled</p>
          <ol className={styles.steps}>
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
