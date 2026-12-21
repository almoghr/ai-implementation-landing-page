import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { getCopy, type Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

export type LegalKind = "terms" | "privacy";

const CONTACT_LINK_CLASS =
  "font-medium text-lux-gold-deep underline underline-offset-4 hover:text-lux-gold dark:text-lux-gold dark:hover:text-lux-gold-light";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Turns the contact email and phone in a legal paragraph into mailto / tel links.
function linkifyContacts(text: string) {
  const { contactEmail, contactPhone } = SITE_CONFIG;
  const pattern = new RegExp(`(${escapeRegExp(contactEmail)}|${escapeRegExp(contactPhone)})`, "g");
  return text.split(pattern).map((part, index) => {
    if (part === contactEmail) {
      return (
        <a key={index} href={`mailto:${contactEmail}`} dir="ltr" className={CONTACT_LINK_CLASS}>
          {part}
        </a>
      );
    }
    if (part === contactPhone) {
      return (
        <a key={index} href={`tel:${contactPhone}`} dir="ltr" className={CONTACT_LINK_CLASS}>
          {part}
        </a>
      );
    }
    return part;
  });
}

interface PrestigeLegalDialogProps {
  kind: LegalKind;
  locale: Locale;
  onClose: () => void;
}

export function PrestigeLegalDialog({ kind, locale, onClose }: PrestigeLegalDialogProps) {
  const legal = getCopy(locale).ui.legal;
  const doc = legal[kind];
  const titleId = `legal-dialog-title-${kind}`;
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keep the latest onClose without re-running the focus/scroll effect.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const returnFocusTo = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      returnFocusTo?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-stone-950/60 backdrop-blur-sm motion-safe:animate-[legal-fade_220ms_ease-out] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-[#FBFAF7] shadow-2xl ring-1 ring-stone-900/5 motion-safe:animate-[legal-rise_340ms_cubic-bezier(0.16,1,0.3,1)] sm:max-h-[85vh] sm:rounded-[28px] dark:bg-[#111115] dark:ring-white/10 dark:shadow-black/60"
      >
        {/* Brand accent */}
        <div aria-hidden="true" className="h-1 w-full shrink-0 bg-gradient-to-r from-lux-gold-deep via-lux-gold to-lux-gold-light" />

        {/* Mobile drag handle */}
        <div aria-hidden="true" className="flex justify-center pt-2 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-stone-300 dark:bg-white/20" />
        </div>

        <header className="flex shrink-0 items-start justify-between gap-4 px-6 pt-5 pb-4 sm:px-8">
          <div className="min-w-0 text-start">
            <h2 id={titleId} className="text-2xl font-extrabold leading-tight tracking-tight text-stone-900 dark:text-white">
              {doc.title}
            </h2>
            <p className="mt-2 inline-flex rounded-full bg-stone-900/5 px-3 py-1 text-xs font-medium text-stone-600 dark:bg-white/10 dark:text-stone-400">
              {legal.updated}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label={legal.close}
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-colors hover:border-lux-gold hover:text-lux-gold-deep dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:text-lux-gold"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-2 text-start sm:px-8 [scrollbar-width:thin] [scrollbar-color:theme(colors.stone.300)_transparent] dark:[scrollbar-color:theme(colors.white/20%)_transparent]">
          {doc.sections.map((section, index) => (
            <section
              key={section.heading}
              className={`mb-7 last:mb-4 ${index > 0 ? "border-t border-stone-200/80 pt-7 dark:border-white/10" : ""}`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  dir="ltr"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lux-gold/15 text-xs font-bold text-lux-gold-deep dark:text-lux-gold"
                >
                  {index + 1}
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-white">{section.heading}</h3>
              </div>
              <div className="space-y-3 ps-10">
                {section.body.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                    {linkifyContacts(paragraph)}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="flex shrink-0 justify-end border-t border-stone-200/80 bg-white/60 px-6 py-4 backdrop-blur sm:px-8 dark:border-white/10 dark:bg-white/[0.02]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-lux-ink px-6 text-sm font-semibold text-white shadow-md shadow-black/10 transition-colors hover:bg-lux-gold-deep dark:bg-lux-gold dark:text-lux-ink dark:hover:bg-lux-gold-light"
          >
            {legal.close}
          </button>
        </footer>
      </div>
    </div>
  );
}
