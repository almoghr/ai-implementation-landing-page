import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { ScrollReveal } from "./motion/ScrollReveal";

interface FaqProps {
  copy: LandingCopy["faq"];
  locale: Locale;
}

export function Faq({ copy, locale }: FaqProps) {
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
      className="scroll-mt-20 border-t border-gray-200 bg-white px-4 py-20 transition-colors duration-200 sm:px-6 lg:py-28 dark:border-gray-800/80 dark:bg-gray-950"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-3xl">
        <ScrollReveal variant="rise" className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold text-violet-600 dark:text-violet-400">
            {copy.badge}
          </p>
          <h2 className="mb-4 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-gray-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal variant="rise" delayMs={80} className="space-y-3">
          {copy.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border transition-[border-color,background-color,box-shadow] duration-300 ease-out ${
                  isOpen
                    ? "border-violet-300 bg-white shadow-sm dark:border-violet-500/40 dark:bg-gray-900"
                    : "border-gray-200 bg-gray-50/70 hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900/70 dark:hover:border-gray-700"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold text-gray-900 sm:px-6 dark:text-white"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-violet-600 transition-transform duration-300 ease-out motion-reduce:transition-none dark:text-violet-400 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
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
                    <div className="border-t border-gray-200/80 px-5 py-4 text-start text-sm leading-relaxed text-gray-600 sm:px-6 sm:text-base dark:border-gray-800/80 dark:text-gray-300">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
