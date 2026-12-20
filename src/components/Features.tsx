import { Check } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "./motion/ScrollReveal";

interface FeaturesProps {
  copy: LandingCopy["features"];
}

export function Features({ copy }: FeaturesProps) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-gray-200 bg-white px-4 py-20 transition-colors duration-200 sm:px-6 lg:py-28 dark:border-gray-800/80 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="rise" className="mx-auto mb-16 max-w-3xl text-center">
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

        <div className="space-y-16 lg:space-y-24">
          {copy.steps.map((step, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={step.stepLabel}
                className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-14 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <ScrollReveal variant="rise" className="w-full text-start lg:w-1/2">
                  <div className="mb-4 inline-flex items-center rounded-full border border-violet-300/70 bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
                    {step.stepLabel}
                  </div>
                  <h3 className="mb-4 text-2xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-gray-900 sm:text-3xl dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-gray-700 sm:text-base dark:text-gray-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>

                <ScrollReveal
                  variant="scale"
                  delayMs={120}
                  className="w-full lg:w-1/2"
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-950 shadow-xl shadow-gray-300/50 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/40">
                    <img
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={800}
                      height={520}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </div>
                </ScrollReveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
