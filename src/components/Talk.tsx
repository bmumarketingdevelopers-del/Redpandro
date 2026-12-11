import { site } from "@/config/site";
import { Integrations } from "./Integrations";
import styles from "./Talk.module.css";

const steps = ["Scan a QR code to connect", `Choose which chats ${site.name} can see`, "Link your calendar and email"];

const examples = [
  {
    you: "Remind me to call Anita when I reach office",
    reply: "Location-aware reminder set. You'll get a nudge when you arrive.",
  },
  {
    you: "Every Monday 9 AM, send the team the weekly targets",
    reply: "Scheduled automation created. First message goes out on Monday.",
  },
  {
    you: "Move my 3pm to tomorrow and tell everyone",
    reply: "Meeting moved to 3:00 PM tomorrow. 4 attendees notified on WhatsApp.",
  },
  {
    you: "Get me 3 quotes for office chairs by Friday",
    reply: `Mission started. ${site.name} contacted 3 vendors and will report back.`,
  },
];

export function Talk() {
  return (
    <section className={styles.section} aria-labelledby="talk-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">Tell it once. It handles it.</p>
          <h2 id="talk-title" className={`heading ${styles.title}`}>
            Talk to it like <br className="br-lg" />a person. <em className="lean">It</em> <br className="br-lg" />
            <em className="serif">gets the work done.</em>
          </h2>
          <p className={styles.intro}>
            Type or send a voice note in English, Hindi or a mix. {site.name} acts across WhatsApp, your calendar and email,
            reports back, and asks for a thumbs-up before anything goes out in your name.
          </p>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <ul className={styles.examples}>
          {examples.map((example) => (
            <li key={example.you} className={styles.example}>
              <p className={styles.you}>
                <span>You</span>&quot;{example.you}&quot;
              </p>
              <p className={styles.reply}>
                <span>{site.name}</span>
                {example.reply}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <Integrations />
    </section>
  );
}
