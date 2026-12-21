import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeFaqProps {
  copy: LandingCopy["faq"];
  locale: Locale;
}

export function PrestigeFaq({ copy, locale }: PrestigeFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 overflow-x-clip bg-stone-50 px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0B0B0E]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-3xl">
        <ScrollReveal variant="wipe-start" className="mb-10 text-center">
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:bg-lux-gold/10 dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <div className="space-y-3">
          {copy.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `prestige-faq-panel-${index}`;
            const buttonId = `prestige-faq-button-${index}`;

            return (
              <ScrollReveal
                key={item.question}
                variant={index % 2 === 0 ? "slide-start" : "slide-end"}
                delayMs={index * 70}
              >
                <div
                  className={`rounded-2xl border px-6 transition-colors duration-300 ${
                    isOpen
                      ? "border-lux-gold/40 bg-white shadow-lg shadow-black/5 dark:border-lux-gold/30 dark:bg-white/[0.05]"
                      : "border-stone-200 bg-white hover:border-stone-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-start text-base font-semibold text-stone-900 sm:text-lg dark:text-white"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ease-out motion-reduce:transition-none ${
                        isOpen
                          ? "bg-lux-ink text-white dark:bg-lux-gold dark:text-lux-ink"
                          : "bg-stone-100 text-stone-600 dark:bg-white/10 dark:text-stone-300"
                      }`}
                    >
                      <Plus
                        className={`h-4 w-4 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen
                            ? "rotate-90 scale-75 opacity-0"
                            : "rotate-0 scale-100 opacity-100"
                        }`}
                        aria-hidden="true"
                      />
                      <Minus
                        className={`absolute h-4 w-4 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen
                            ? "rotate-0 scale-100 opacity-100"
                            : "-rotate-90 scale-75 opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pe-10 text-start text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
