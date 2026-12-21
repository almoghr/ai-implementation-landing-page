/**
 * Single source of truth for brand and contact placeholders.
 * Replace these values with your real domain, booking link, and contact details before launch.
 */

/** Injected by Vite from vite.config.ts. */
declare const __SITE_URL__: string;

/** The one place the phone number lives. Email, tel: links, and the WhatsApp link all read from here or from SITE_CONFIG. */
const CONTACT_PHONE = "+972509547068";

export const SITE_CONFIG = {
  /** Replace with your final brand name (e.g., "Ram AI" / "AI Flow") */
  brandName: "AI2Business",
  /** Production domain (no trailing slash). Set in vite.config.ts (DEFAULT_SITE_URL, or VITE_SITE_URL at build time). */
  siteUrl: __SITE_URL__,
  /** Replace with your Calendly / Cal.com / CRM booking URL */
  bookingUrl: "#book-call",
  /** Contact details (rendered with dir="ltr" inside RTL layouts) */
  contactEmail: "ai.implementation.alsh@gmail.com",
  contactPhone: CONTACT_PHONE,
  /** WhatsApp link is derived from contactPhone: change the number only in CONTACT_PHONE above. */
  whatsappUrl: `https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`,
  /** Optional POST endpoint for the contact form. Leave empty to open the visitor's email app instead. */
  contactFormEndpoint: "",
  /** Where prestige-page CTAs send visitors: the contact form section. */
  prestigeContactHref: "#contact",
  /** Social profile links (replace or remove before launch) */
  social: {
    linkedin: "https://www.linkedin.com/company/example",
    github: "",
  },
} as const;
