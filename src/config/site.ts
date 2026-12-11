/**
 * Everything you are likely to change lives here.
 * Values in [BRACKETS] are placeholders carried over from the design.
 */
const name = "RedPandro";

export const site = {
  name,
  title: `${name}: fully automated AI WhatsApp chatbot`,
  description:
    "A fully automated AI chatbot that works as your assistant inside WhatsApp. It tracks every commitment, chases follow-ups, runs your calendar and inbox, and answers customers 24/7.",
  lede: `${name} has the full context of your conversations. It tracks every commitment, knows who is waiting on you, runs your calendar and inbox, and suggests the next step before anything slips. Not just intelligence, but judgement.`,

  trialLength: "[TRIAL LENGTH]",
  price: "[PRICE]",
  city: "[CITY]",
  company: "[COMPANY NAME]",
  encryption: "[ENCRYPTION STANDARD]",
  certifications: ["[ISO/IEC 27001]", "[SOC 2]", "GDPR ready", "DPDP Act ready"],
} as const;

/** "#" means the destination does not exist yet. */
export const links = {
  signup: "#",
  login: "#",
  demoVideo: "#",
  businessDemo: "#",
  googlePlay: "#",
  mcp: "#",
  features: "#features",
  business: "#business",
  security: "#security",
  pricing: "#pricing",
  docs: "#",
  whatsNew: "#",
  about: "#",
  blog: "#",
  partners: "#",
  legal: "#",
} as const;

export const nav = [
  { label: "Features", href: links.features },
  { label: "Business", href: links.business },
  { label: "Security", href: links.security },
  { label: "Pricing", href: links.pricing },
  { label: "Docs", href: links.docs },
] as const;
