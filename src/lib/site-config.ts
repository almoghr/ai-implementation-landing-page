/**
 * Single source of truth for brand and contact placeholders.
 * Replace these values with your real domain, booking link, and contact details before launch.
 */
export const SITE_CONFIG = {
  /** Replace with your final brand name (e.g., "Ram AI" / "AI Flow") */
  brandName: "Ram AI",
  /** Replace with your production domain (no trailing slash) */
  siteUrl: "https://example.com",
  /** Replace with your Calendly / Cal.com / CRM booking URL */
  bookingUrl: "#book-call",
  /** Contact placeholders (rendered with dir="ltr" inside RTL layouts) */
  contactEmail: "hello@example.com",
  contactPhone: "+972-50-000-0000",
  /** Social profile links (replace or remove before launch) */
  social: {
    linkedin: "https://www.linkedin.com/company/example",
    github: "",
  },
} as const;
