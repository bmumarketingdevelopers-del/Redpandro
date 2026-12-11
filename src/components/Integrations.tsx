import { links } from "@/config/site";
import { Arrow } from "./icons";
import styles from "./Integrations.module.css";

const tools = [
  "Gmail",
  "Outlook",
  "Google Calendar",
  "Google Drive",
  "Notion",
  "Slack",
  "Zoho CRM",
  "HubSpot",
  "Google Sheets",
  "Razorpay",
  "Claude (MCP)",
  "Webhooks",
];

function Row({ items, reverse = false, hidden = false }: { items: string[]; reverse?: boolean; hidden?: boolean }) {
  return (
    <div className={`${styles.row} ${reverse ? styles.reverse : ""}`} aria-hidden={hidden || undefined}>
      {/* Four copies, sliding by two: no visible seam, even on ultra-wide screens. */}
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0 || undefined}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Integrations() {
  return (
    <div className={styles.wrap}>
      <div className={`container ${styles.head}`}>
        <h3>Connected to everything that matters</h3>
        <a href={links.mcp}>
          Plus Claude and other AI tools over MCP <Arrow />
        </a>
      </div>
      <div className={styles.marquee}>
        <Row items={tools} />
        <Row items={[...tools].reverse()} reverse hidden />
      </div>
    </div>
  );
}
