import { site } from "@/config/site";
import styles from "./Capabilities.module.css";

const items = [
  ["Tasks & commitments", "Captures promises from chat and tracks them to done, with owners and due dates."],
  ["Reminders & scheduled messages", "Write now, send at the right moment: birthdays, renewals, payment nudges."],
  ["Scheduled automations", "Recurring jobs on autopilot, like weekly team updates or daily sales summaries."],
  ["Long-running missions", "Multi-day work like collecting quotes or chasing documents, with progress reports."],
  ["Calendar management", "Finds slots, sends invites with meeting links and reschedules when plans change."],
  ["Gmail & Outlook triage", "Summarises your inbox, flags what is urgent and drafts replies in your tone."],
  ["Voice notes to action", "Speak in any language and get clean tasks, notes and next steps back."],
  ["Relationship memory", "Remembers who is who, what you discussed and what you owe each person."],
  ["Personal memory", "Learns your preferences, routines and priorities, and gets sharper every week."],
];

export function Capabilities() {
  return (
    <section id="features" className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <div className={styles.head}>
          <p className="eyebrow">What {site.name} can do</p>
          <h2 id="features-title" className={`heading ${styles.title}`}>
            Everything a great EA does. <em className="lean">Around the</em> <br className="br-lg" />
            <em className="serif">clock.</em>
          </h2>
        </div>

        <ul className={styles.grid}>
          {items.map(([title, body], index) => (
            <li key={title} className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
              </div>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
