/**
 * Single source of truth for brand and contact placeholders.
 * Replace these values with your real domain, booking link, and contact details before launch.
 */
export const SITE_CONFIG = {
  /** Replace with your final brand name (e.g., "Ram AI" / "AI Flow") */
  brandName: "AI2Business",
  /** Replace with your production domain (no trailing slash) */
  siteUrl: "https://example.com",
  /** Replace with your Calendly / Cal.com / CRM booking URL */
  bookingUrl: "#book-call",
  /** Contact details (rendered with dir="ltr" inside RTL layouts) */
  contactEmail: "ai.implementation.alsh@gmail.com",
  contactPhone: "+9720509547068",
  /** WhatsApp chat link (digits only with country code for wa.me) */
  whatsappUrl: "https://wa.me/972509547068",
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
