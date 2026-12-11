import { links, site } from "@/config/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Product",
    items: [
      ["Features", links.features],
      ["Pricing", links.pricing],
      ["What's new", links.whatsNew],
    ],
  },
  {
    title: "Company",
    items: [
      ["About", links.about],
      ["Blog", links.blog],
      ["Partner with us", links.partners],
    ],
  },
  {
    title: "Resources",
    items: [
      ["Docs", links.docs],
      ["Security", links.security],
      ["Privacy & Terms", links.legal],
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <Logo size={26} />
            <p className={styles.tagline}>
              The fully automated AI chatbot that lives in your WhatsApp. Made in {site.city}, India.
            </p>
          </div>
          <nav className={styles.columns} aria-label="Footer">
            {columns.map((column) => (
              <div key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.items.map(([label, href]) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 {site.company}. All rights reserved.</p>
          <p>WhatsApp is a trademark of Meta. {site.name} is not affiliated with WhatsApp or Meta.</p>
        </div>
      </div>
    </footer>
  );
}
