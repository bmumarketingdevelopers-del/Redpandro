import Image from "next/image";
import { site } from "@/config/site";
import commitments from "@public/images/feature-commitments.webp";
import followUps from "@public/images/feature-follow-ups.webp";
import waiting from "@public/images/feature-waiting.webp";
import styles from "./Inbox.module.css";

const cards = [
  {
    image: commitments,
    alt: "Task list: send revised quote to Rahul, tomorrow. Site photos to Sunil, Friday. Deck feedback for Meera, overdue.",
    eyebrow: "Commitments",
    title: "Every promise, tracked",
    body: "\"I'll send it by Friday\" becomes a task with a due date, whether you said it or someone said it to you.",
  },
  {
    image: waiting,
    alt: "Waiting on you, ranked: Meera Shah, 3 days. Anil Kumar, 2 days. Sunil K., 1 day.",
    eyebrow: "Who's waiting",
    title: "Unanswered, ranked",
    body: "A morning list of everyone waiting on you, sorted by how much it matters, with the reason they wrote.",
  },
  {
    image: followUps,
    alt: "Lead gone quiet for 4 days, with a drafted follow-up to Mr Kapoor and buttons to send, edit or switch to Hindi.",
    eyebrow: "Follow-ups",
    title: "Gone quiet? Nudged.",
    body: `When a lead, vendor or client stops replying, ${site.name} drafts the follow-up in their language for one-tap send.`,
  },
];

export function Inbox() {
  return (
    <section className={styles.section} aria-labelledby="inbox-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Nothing slips through</p>
            <h2 id="inbox-title" className={`heading ${styles.title}`}>
              Your real inbox is WhatsApp. <br className="br-lg" />
              <em className="lean">{site.name} makes sure</em> <br className="br-lg" />
              <em className="serif">nothing in it gets lost.</em>
            </h2>
          </div>
          <p className={styles.intro}>
            {site.name} quietly watches the chats you choose and surfaces commitments, missed mentions and people waiting on
            you, before they become problems.
          </p>
        </div>

        <ul className={styles.grid}>
          {cards.map((card) => (
            <li key={card.title} className={styles.card}>
              <Image
                src={card.image}
                alt={card.alt}
                className={styles.image}
                unoptimized
              />
              <div>
                <p className="eyebrow">{card.eyebrow}</p>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardBody}>{card.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
