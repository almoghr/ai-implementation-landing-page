import { useState } from "react";
import { Plus } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigeFaqProps {
  copy: LandingCopy["faq"];
  locale: Locale;
  motionMode?: PrestigeMotionMode;
}

export function PrestigeFaq({
  copy,
  locale,
  motionMode = "editorial",
}: PrestigeFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isExciting = motionMode === "exciting";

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
      className="scroll-mt-20 overflow-x-clip border-t border-stone-200 bg-[#F3F1EC] px-5 py-20 transition-colors duration-200 sm:px-8 lg:py-28 dark:border-stone-800/90 dark:bg-[#0C0C0E]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-3xl">
        <ScrollReveal
          variant={isExciting ? "wipe-start" : "editorial"}
          className="mb-14 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.badge}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
          </div>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-4xl dark:text-stone-100">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        {isExciting ? (
          <div className="divide-y divide-stone-300/90 border-y border-stone-300/90 dark:divide-stone-800 dark:border-stone-800">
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
                  <div>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-start font-serif text-lg font-bold text-[#141413] transition-colors hover:text-[#9A7B3E] sm:text-xl dark:text-stone-100 dark:hover:text-[#C8A96E]"
                    >
                      <span>{item.question}</span>
                      <Plus
                        className={`h-5 w-5 shrink-0 text-[#9A7B3E] transition-transform duration-300 ease-out motion-reduce:transition-none dark:text-[#C8A96E] ${
                          isOpen ? "rotate-45" : ""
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
                        <p className="pb-6 pe-8 text-start text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <ScrollReveal
            variant="editorial"
            delayMs={80}
            className="divide-y divide-stone-300/90 border-y border-stone-300/90 dark:divide-stone-800 dark:border-stone-800"
          >
            {copy.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `prestige-faq-panel-${index}`;
              const buttonId = `prestige-faq-button-${index}`;

              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-start font-serif text-lg font-bold text-[#141413] transition-colors hover:text-[#9A7B3E] sm:text-xl dark:text-stone-100 dark:hover:text-[#C8A96E]"
                  >
                    <span>{item.question}</span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#9A7B3E] transition-transform duration-300 ease-out motion-reduce:transition-none dark:text-[#C8A96E] ${
                        isOpen ? "rotate-45" : ""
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
                      <p className="pb-6 pe-8 text-start text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
