import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";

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
      className="scroll-mt-20 border-t border-gray-800/80 bg-gray-950 px-4 py-20 sm:px-6 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold text-violet-400">
            {copy.badge}
          </p>
          <h2 className="mb-4 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            {copy.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {copy.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900/70 transition-colors hover:border-gray-700"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold text-white sm:px-6"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-violet-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-gray-800/80 px-5 py-4 text-start text-sm leading-relaxed text-gray-300 sm:px-6 sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
