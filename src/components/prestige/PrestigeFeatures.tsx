import type { LandingCopy } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigeFeaturesProps {
  copy: LandingCopy["features"];
  motionMode?: PrestigeMotionMode;
}

export function PrestigeFeatures({
  copy,
  motionMode = "editorial",
}: PrestigeFeaturesProps) {
  const isExciting = motionMode === "exciting";

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 overflow-x-clip border-t border-stone-200 bg-[#F3F1EC] px-5 py-20 transition-colors duration-200 sm:px-8 lg:py-28 dark:border-stone-800/90 dark:bg-[#0C0C0E]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal
          variant={isExciting ? "wipe-start" : "editorial"}
          className="mb-16 max-w-3xl text-start"
        >
          <div className="mb-4 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.badge}
            </span>
          </div>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-4xl dark:text-stone-100">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <div className="divide-y divide-stone-300/80 border-y border-stone-300/80 dark:divide-stone-800 dark:border-stone-800">
          {copy.steps.map((step, index) => {
            const leadVariant =
              index % 2 === 0 ? "slide-start" : "slide-end";
            const trailVariant =
              index % 2 === 0 ? "slide-end" : "slide-start";

            const rowContent = (
              <article
                id={`step-${index + 1}`}
                className="grid scroll-mt-28 gap-8 py-12 text-start lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16"
              >
                {isExciting ? (
                  <>
                    <ScrollReveal
                      variant={leadVariant}
                      className="grid gap-6 lg:col-span-7 lg:grid-cols-7 lg:gap-8"
                    >
                      <div className="lg:col-span-2">
                        <span
                          dir="ltr"
                          className="block font-serif text-5xl font-normal leading-none text-[#9A7B3E]/90 lg:text-6xl dark:text-[#C8A96E]/90"
                        >
                          {`0${index + 1}`}
                        </span>
                        <p className="mt-3 text-xs font-medium text-stone-500 dark:text-stone-400">
                          {step.stepLabel}
                        </p>
                      </div>

                      <div className="lg:col-span-5">
                        <h3 className="mb-4 font-serif text-2xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-3xl dark:text-stone-100">
                          {step.title}
                        </h3>
                        <p className="text-base leading-relaxed text-stone-600 dark:text-stone-400">
                          {step.description}
                        </p>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal
                      variant={trailVariant}
                      delayMs={120}
                      className="lg:col-span-5 lg:pt-2"
                    >
                      <ul className="space-y-4">
                        {step.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-4 shrink-0 bg-[#9A7B3E] dark:bg-[#C8A96E]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollReveal>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-2">
                      <span
                        dir="ltr"
                        className="block font-serif text-5xl font-normal leading-none text-[#9A7B3E]/90 lg:text-6xl dark:text-[#C8A96E]/90"
                      >
                        {`0${index + 1}`}
                      </span>
                      <p className="mt-3 text-xs font-medium text-stone-500 dark:text-stone-400">
                        {step.stepLabel}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <h3 className="mb-4 font-serif text-2xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-3xl dark:text-stone-100">
                        {step.title}
                      </h3>
                      <p className="text-base leading-relaxed text-stone-600 dark:text-stone-400">
                        {step.description}
                      </p>
                    </div>

                    <ul className="space-y-4 lg:col-span-5 lg:pt-2">
                      {step.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-4 shrink-0 bg-[#9A7B3E] dark:bg-[#C8A96E]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            );

            if (isExciting) {
              return <div key={step.stepLabel}>{rowContent}</div>;
            }

            return (
              <ScrollReveal
                key={step.stepLabel}
                variant="editorial"
                delayMs={index * 80}
              >
                {rowContent}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
